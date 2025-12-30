"use client";

import React, { useState } from 'react';
import styles from './page.module.css';

type CartItem = {
  id: string;
  name: string;
  qty: number;
  price: number; // in PKR
};

export default function Cart() {
  const [items, setItems] = useState<CartItem[]>([
    { id: 'p1', name: 'Organic Fertilizer NPK 15-15-15', qty: 2, price: 1250 },
    { id: 'p2', name: 'Pesticide Spray 500ml', qty: 1, price: 850 },
  ]);

  const updateQty = (id: string, qty: number) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, qty: Math.max(1, qty) } : it)));
  };

  const removeItem = (id: string) => setItems((prev) => prev.filter((it) => it.id !== id));

  const subtotal = items.reduce((s, it) => s + it.qty * it.price, 0);
  const shipping = subtotal > 3000 || subtotal === 0 ? 0 : 150;
  const total = subtotal + shipping;

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Your Cart</h1>

      {items.length === 0 ? (
        <p className={styles.empty}>Your cart is empty. Browse products to add items.</p>
      ) : (
        <div className={styles.grid}>
          <div className={styles.items}>
            {items.map((it) => (
              <div key={it.id} className={styles.item}>
                <div className={styles.itemMeta}>
                  <div className={styles.itemImage} aria-hidden />
                  <div>
                    <div className={styles.itemName}>{it.name}</div>
                    <div className={styles.itemPrice}>Rs. {it.price.toLocaleString()}</div>
                  </div>
                </div>

                <div className={styles.itemActions}>
                  <input
                    type="number"
                    min={1}
                    value={it.qty}
                    onChange={(e) => updateQty(it.id, Number(e.target.value))}
                    className={styles.qty}
                  />
                  <button className={styles.remove} onClick={() => removeItem(it.id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className={styles.summary}>
            <h2>Order Summary</h2>
            <div className={styles.row}>
              <span>Subtotal</span>
              <strong>Rs. {subtotal.toLocaleString()}</strong>
            </div>
            <div className={styles.row}>
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : `Rs. ${shipping}`}</span>
            </div>
            <div className={styles.rowTotal}>
              <span>Total</span>
              <strong>Rs. {total.toLocaleString()}</strong>
            </div>
            <button className={styles.checkout} disabled={items.length === 0}>
              Proceed to Checkout
            </button>
          </aside>
        </div>
      )}
    </main>
  );
}
