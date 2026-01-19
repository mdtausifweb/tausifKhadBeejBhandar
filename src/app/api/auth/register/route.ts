import { NextRequest, NextResponse } from 'next/server';
import { UserRole } from '@/types/user';
import { generateMockToken } from '@/app/lib/demoData';

// In-memory store for new users during session (demo only)
const newUsers: Record<string, any> = {};

export async function POST(request: NextRequest) {
  try {
    const { email, password, name, phone, role = UserRole.CUSTOMER } = await request.json();

    // Validation
    if (!email || !password || !name) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Validate password strength
    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters' },
        { status: 400 }
      );
    }

    // Check if user already exists
    if (newUsers[email]) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 409 }
      );
    }

    // Create new user
    const userId = `user-${Date.now()}`;
    const newUser = {
      id: userId,
      email,
      name,
      phone,
      role: role as UserRole,
      createdAt: new Date().toISOString(),
    };

    newUsers[email] = {
      ...newUser,
      password, // Store password only for demo (never in production)
    };

    return NextResponse.json(
      {
        success: true,
        message: 'User registered successfully',
        user: {
          id: newUser.id,
          email: newUser.email,
          name: newUser.name,
          phone: newUser.phone,
          role: newUser.role,
          createdAt: newUser.createdAt,
        },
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