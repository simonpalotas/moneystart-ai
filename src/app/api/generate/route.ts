import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import OpenAI from 'openai';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const { incomeGoal, timeAvailable, skills, interests, email } = await request.json();

    if (email) {
      // Check premium status
      const users = query(`SELECT is_premium FROM users WHERE email = '${email}'`);
      const isPremium = users.length > 0 && users[0].is_premium === 1;

      if (!isPremium) {
        const recentPlans = query(`SELECT COUNT(*) as count FROM plans WHERE user_email = '${email}' AND created_at > datetime('now', '-30 days')`);
        if (recentPlans[0].count >= 1) {
          return NextResponse.json({ 
            error: 'Free tier limit reached', 
            message: 'Free users can only generate 1 plan per month. Upgrade to Premium for unlimited plans!' 
          }, { status: 403 });
        }
      }
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const prompt = `Generate a personalized money-making plan for someone with:
    - Monthly income goal: $${incomeGoal}
    - Time available: ${timeAvailable} per day
    - Skills: ${skills}
    - Interests: ${interests}
    
    Return a JSON object with:
    {
      "method": "short catchy name",
      "description": "1-2 sentence description",
      "dailySteps": [
        { "day": "Day 1", "task": "Task name", "detail": "Short description" },
        ... (generate for 7-14 days)
      ],
      "topActions": ["Action 1", "Action 2", "Action 3"]
    }`;

    const completion = await openai.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
    });

    const planData = JSON.parse(completion.choices[0].message.content || '{}');
    const id = Math.random().toString(36).substring(2, 15);

    const sql = `INSERT INTO plans (id, user_email, title, method, status, description, daily_steps, top_actions) 
      VALUES ('${id}', '${email || 'anonymous'}', '${planData.method.replace(/'/g, "''")}', '${planData.method.replace(/'/g, "''")}', 'In Progress', '${planData.description.replace(/'/g, "''")}', '${JSON.stringify(planData.dailySteps).replace(/'/g, "''")}', '${JSON.stringify(planData.topActions).replace(/'/g, "''")}')`;
    
    query(sql);

    return NextResponse.json({ id, ...planData });
  } catch (error: any) {
    console.error('Error generating plan:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
