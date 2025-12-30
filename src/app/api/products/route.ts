import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Get products
  return NextResponse.json({ data: [] });
}

export async function POST(request: NextRequest) {
  // Create product
  return NextResponse.json({ message: 'Product created' }, { status: 201 });
}
