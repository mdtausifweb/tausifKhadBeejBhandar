import { NextRequest, NextResponse } from 'next/server';

// Mock orders database
const orders: any[] = [];

export async function POST(request: NextRequest) {
  try {
    const { userId, items, total, shippingAddress, paymentMethod } = await request.json();

    // Validation
    if (!userId || !items || items.length === 0) {
      return NextResponse.json(
        { error: 'Invalid order data' },
        { status: 400 }
      );
    }

    // Create order
    const order = {
      id: 'ORD-' + Date.now(),
      userId,
      items,
      total,
      shippingAddress,
      paymentMethod,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    orders.push(order);

    return NextResponse.json(
      {
        success: true,
        message: 'Order created successfully',
        order,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Order creation error:', error);
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    // Get orders for user
    const userId = request.nextUrl.searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    const userOrders = orders.filter((order) => order.userId === userId);

    return NextResponse.json(
      {
        success: true,
        orders: userOrders,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Order retrieval error:', error);
    return NextResponse.json(
      { error: 'Failed to retrieve orders' },
      { status: 500 }
    );
  }
}
