import React from 'react';
import { Header } from './components/layout/Header/Header';
import { Footer } from './components/layout/Footer/Footer';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

export const metadata = {
  title: 'KHAD - Quality Farm Inputs',
  description: 'Shop premium agricultural products including fertilizers, pesticides, and farming tools. Fast delivery across Pakistan.',
  keywords: 'farm inputs, fertilizers, pesticides, farming tools, agriculture, Pakistan',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <AuthProvider>
          <CartProvider>
            <Header />
            {children}
            <Footer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
