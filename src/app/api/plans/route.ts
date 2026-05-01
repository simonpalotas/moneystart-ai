import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get('email');

  if (!email) {
    return NextResponse.json({ error: 'Email is required' }, { status: 400 });
  }

  try {
    const plans = query(`SELECT id, title, method, status, created_at as date FROM plans WHERE user_email = '${email}' ORDER BY created_at DESC`);
    const users = query(`SELECT is_premium FROM users WHERE email = '${email}'`);
    const isPremium = users.length > 0 && users[0].is_premium === 1;
    
    return NextResponse.json({ plans, isPremium });
  } catch (error) {
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}
