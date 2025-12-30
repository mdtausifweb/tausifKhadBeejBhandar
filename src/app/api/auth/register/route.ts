import { NextRequest, NextResponse } from 'next/server';

// Mock user database (replace with real database)
const users: Record<string, { email: string; password: string; name: string; phone?: string }> = {};

export async function POST(request: NextRequest) {
  try {
    const { email, password, name, phone } = await request.json();

    // Validation
    if (!email || !password || !name) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if user exists
    if (users[email]) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 409 }
      );
    }

    // Create user (in production, hash password with bcrypt)
    users[email] = {
      email,
      password,
      name,
      phone,
    };

    // Create response with user data (exclude password)
    const { password: _, ...userWithoutPassword } = users[email];

    return NextResponse.json(
      {
        success: true,
        message: 'User registered successfully',
        user: userWithoutPassword,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Registration failed' },
      { status: 500 }
    );
  }
}
