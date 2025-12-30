import { NextRequest, NextResponse } from 'next/server';

// Mock user database (in production, use real database)
const users: Record<string, { email: string; password: string; name: string; phone?: string; id: string }> = {
  'test@example.com': {
    id: '1',
    email: 'test@example.com',
    password: 'password123',
    name: 'Test User',
    phone: '+923001234567',
  },
};

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    // Validation
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Find user
    const user = users[email];
    if (!user) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Verify password (in production, use bcrypt)
    if (user.password !== password) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Create response with token and user data
    const { password: _, ...userWithoutPassword } = user;

    const response = NextResponse.json(
      {
        success: true,
        message: 'Login successful',
        user: userWithoutPassword,
        token: 'mock-jwt-token-' + Date.now(), // In production, use real JWT
      },
      { status: 200 }
    );

    // Set auth cookie
    response.cookies.set('authToken', 'mock-jwt-token-' + Date.now(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Login failed' },
      { status: 500 }
    );
  }
}
