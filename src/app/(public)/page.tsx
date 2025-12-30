import styles from './page.module.css';

export default function Home() {
  const featuredProducts = [
    { id: 1, name: 'Organic Fertilizer NPK 15-15-15', price: 'Rs. 1,250' },
    { id: 2, name: 'Pesticide Spray 500ml', price: 'Rs. 850' },
    { id: 3, name: 'Hand Sprayer Pump', price: 'Rs. 1,450' },
  ];

  const categories = ['Fertilizers', 'Pesticides', 'Tools', 'Seeds'];

  return (
    <main className={styles.container}>
      <section className={styles.hero}>
        <div>
          <h1 className={styles.title}>KHAD — Quality Farm Inputs</h1>
          <p className={styles.subtitle}>
            Shop smart for fertilizers, pesticides, and farming tools — fast
            delivery across Pakistan.
          </p>
          <div className={styles.searchRow}>
            <input
              aria-label="Search products"
              placeholder="Search products, e.g. fertilizer, spray..."
              className={styles.search}
            />
            <button className={styles.cta}>Search</button>
          </div>
        </div>
        <div className={styles.heroGraphic} aria-hidden>
          {/* Decorative graphic placeholder */}
          <div className={styles.badge}>Trusted by farmers</div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Featured Products</h2>
        <div className={styles.grid}>
          {featuredProducts.map((p) => (
            <article key={p.id} className={styles.card}>
              <div className={styles.productImage} />
              <h3 className={styles.productName}>{p.name}</h3>
              <p className={styles.price}>{p.price}</p>
              <button className={styles.addButton}>Add to cart</button>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Shop by Category</h2>
        <div className={styles.categories}>
          {categories.map((c) => (
            <button key={c} className={styles.categoryButton}>
              {c}
            </button>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} KHAD — Sustainable farming, delivered.</p>
      </footer>
    </main>
  );
}
