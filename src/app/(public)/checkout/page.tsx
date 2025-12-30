'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function Checkout() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'cod',
  });

  const [orderPlaced, setOrderPlaced] = useState(false);

  // Mock cart items
  const cartItems = [
    { id: '1', name: 'Organic Fertilizer NPK 15-15-15', qty: 2, price: 1250 },
    { id: '2', name: 'Pesticide Spray 500ml', qty: 1, price: 850 },
  ];

  const subtotal = cartItems.reduce((s, it) => s + it.qty * it.price, 0);
  const shipping = subtotal > 3000 ? 0 : 150;
  const tax = Math.round(subtotal * 0.17);
  const total = subtotal + shipping + tax;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate form
    if (!formData.firstName || !formData.email || !formData.address || !formData.city) {
      alert('Please fill all required fields');
      return;
    }
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-green-50 border-2 border-green-500 rounded-lg p-12 text-center">
            <div className="text-6xl text-green-600 mb-4">✓</div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
            <p className="text-gray-600 mb-6">Thank you for your purchase. Your order has been successfully placed.</p>

            <div className="bg-white rounded-lg p-6 mb-6 border">
              <div className="text-left space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Order ID:</span>
                  <span className="font-semibold">ORD-{Date.now().toString().slice(-6)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Email:</span>
                  <span className="font-semibold">{formData.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Amount:</span>
                  <span className="font-semibold text-green-600">Rs. {total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className="font-semibold text-blue-600">Confirmed</span>
                </div>
              </div>
            </div>

            <p className="text-gray-600 mb-8">
              A confirmation email has been sent to <strong>{formData.email}</strong>. We'll notify you when your order ships.
            </p>

            <div className="flex gap-4 justify-center">
              <Link href="/">
                <button className="bg-blue-600 text-white px-8 py-3 rounded hover:bg-blue-700 font-semibold">
                  Continue Shopping
                </button>
              </Link>
              <Link href="/user/orders">
                <button className="border border-blue-600 text-blue-600 px-8 py-3 rounded hover:bg-blue-50 font-semibold">
                  View Orders
                </button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="md:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Shipping Information */}
            <section className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold mb-6">Shipping Address</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full border rounded px-4 py-2 focus:outline-none focus:border-blue-600"
                    placeholder="Enter first name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full border rounded px-4 py-2 focus:outline-none focus:border-blue-600"
                    placeholder="Enter last name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full border rounded px-4 py-2 focus:outline-none focus:border-blue-600"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full border rounded px-4 py-2 focus:outline-none focus:border-blue-600"
                    placeholder="03001234567"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold mb-2">Street Address *</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    className="w-full border rounded px-4 py-2 focus:outline-none focus:border-blue-600"
                    placeholder="Street address"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="w-full border rounded px-4 py-2 focus:outline-none focus:border-blue-600"
                    placeholder="City"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Postal Code</label>
                  <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    className="w-full border rounded px-4 py-2 focus:outline-none focus:border-blue-600"
                    placeholder="Postal code"
                  />
                </div>
              </div>
            </section>

            {/* Payment Method */}
            <section className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold mb-6">Payment Method</h2>
              <div className="space-y-4">
                <label className="flex items-center p-4 border rounded cursor-pointer hover:bg-gray-50" style={{borderColor: formData.paymentMethod === 'cod' ? '#2563eb' : '#ddd', backgroundColor: formData.paymentMethod === 'cod' ? '#eff6ff' : ''}}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleChange}
                    className="mr-3"
                  />
                  <div>
                    <p className="font-semibold">Cash on Delivery (COD)</p>
                    <p className="text-sm text-gray-600">Pay when you receive your order</p>
                  </div>
                </label>
                <label className="flex items-center p-4 border rounded cursor-pointer hover:bg-gray-50" style={{borderColor: formData.paymentMethod === 'card' ? '#2563eb' : '#ddd', backgroundColor: formData.paymentMethod === 'card' ? '#eff6ff' : ''}}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === 'card'}
                    onChange={handleChange}
                    className="mr-3"
                  />
                  <div>
                    <p className="font-semibold">Credit/Debit Card</p>
                    <p className="text-sm text-gray-600">Secure payment with Stripe</p>
                  </div>
                </label>
              </div>
            </section>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-bold text-lg"
            >
              Place Order
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div>
          <div className="bg-gray-50 rounded-lg p-6 sticky top-4">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>

            <div className="space-y-4 mb-6 pb-6 border-b">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>
                    {item.name} <span className="text-gray-600">x{item.qty}</span>
                  </span>
                  <span className="font-semibold">Rs. {(item.qty * item.price).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="space-y-3 mb-6 pb-6 border-b">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span>Rs. {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Shipping</span>
                <span className={shipping === 0 ? 'text-green-600 font-semibold' : ''}>
                  {shipping === 0 ? 'FREE' : `Rs. ${shipping.toLocaleString()}`}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tax (17%)</span>
                <span>Rs. {tax.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex justify-between text-lg font-bold mb-6">
              <span>Total</span>
              <span className="text-green-600">Rs. {total.toLocaleString()}</span>
            </div>

            <Link href="/cart">
              <button className="w-full border border-blue-600 text-blue-600 py-2 rounded hover:bg-blue-50 font-semibold text-sm">
                Back to Cart
              </button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
