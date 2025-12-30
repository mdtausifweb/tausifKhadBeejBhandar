import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Get orders
  return NextResponse.json({ data: [] });
}

export async function POST(request: NextRequest) {
  // Create order
  return NextResponse.json({ message: 'Order created' }, { status: 201 });
}
