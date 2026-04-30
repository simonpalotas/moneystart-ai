import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({ 
    checkoutUrl: 'https://buy.stripe.com/mock_premium_upgrade' 
  });
}
