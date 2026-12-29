import type { Metadata } from 'next';
import { getProducts } from '@/lib/products';
import ShopView from './ShopView';
import IndiaContactUs from '../IndiaContactUs';
import styles from '../india-theme.module.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Shop India Organic Products',
  description:
    'Shop Haritachala Organics in India: herbal powders, fruits, vegetables, greens and prepared products. Pick up in Tiruvannamalai or ship across India.',
  alternates: {
    canonical: '/india/shop',
  },
};

export default async function IndiaShopPage() {
  const raw = await getProducts();
  // Normalise null → undefined so downstream components stay simple
  const products = raw.map((p) => ({
    ...p,
    tamil: p.tamil ?? undefined,
    telugu: p.telugu ?? undefined,
  }));

  return (
    <div className={`relative min-h-screen overflow-x-clip ${styles.theme}`}>
      <ShopView products={products} />
      <IndiaContactUs />
    </div>
  );
}
