import styles from './page.module.css';
import { HeroBanner } from '@/app/components/home/HeroBanner';
import { FeaturedProducts } from '@/app/components/home/FeaturedProducts';
import { CategoryShowcase } from '@/app/components/home/CategoryShowcase';
import { Testimonials } from '@/app/components/home/Testimonials';
import { BlogPreview } from '@/app/components/home/BlogPreview';
import { TrustIndicators } from '@/app/components/home/TrustIndicators';
import { Newsletter } from '@/app/components/layout/Footer/Newsletter';

export default function Home() {
  return (
    <main className={styles.container}>
      <HeroBanner />
      
      <section id="featured">
        <FeaturedProducts />
      </section>

      <CategoryShowcase />

      <Testimonials />

      <BlogPreview />

      <TrustIndicators />

      <section className={styles.newsletterSection}>
        <Newsletter />
      </section>
    </main>
  );
}
