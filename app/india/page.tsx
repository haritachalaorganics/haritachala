import type { Metadata } from 'next';
import IndiaHeader from './IndiaHeader';
import IndiaHeroSection from './IndiaHeroSection';
import IndiaProductsSection from './IndiaProductsSection';
import IndiaContactUs from './IndiaContactUs';
import styles from './india-theme.module.css';
import { getProducts } from '@/lib/products';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'India Organic Products',
  description:
    'Browse Haritachala Organics products available in India, including dried flowers and natural offerings crafted with care.',
  keywords: [
    'Haritachala Organics India',
    'organic products India',
    'Tiruvannamalai organic products',
    'dried flowers India',
    'organic hibiscus',
    'organic butterfly pea',
  ],
  openGraph: {
    title: 'Haritachala Organics India',
    description:
      'Explore products available in India from Haritachala Organics and connect with us in Tiruvannamalai.',
    type: 'website',
    url: '/india',
    images: [
      {
        url: '/images/pages/india/general_images/products_1_poster.jpg',
        width: 1280,
        height: 960,
        alt: 'Haritachala Organics India Products',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Haritachala Organics India',
    description:
      'Explore products available in India from Haritachala Organics and connect with us in Tiruvannamalai.',
    images: ['/images/pages/india/general_images/products_1_poster.jpg'],
  },
  alternates: {
    canonical: '/india',
  },
};

export default async function IndiaPage() {
  const raw = await getProducts();
  // Normalise null → undefined so downstream components stay simple
  const products = raw.map((p) => ({
    ...p,
    tamil: p.tamil ?? undefined,
    telugu: p.telugu ?? undefined,
  }));

  return (
    <div className={`relative overflow-x-clip ${styles.theme}`}>
      <IndiaHeader products={products} />

      <IndiaHeroSection />
      <IndiaProductsSection products={products} />
      <div id="contact-india">
        <IndiaContactUs />
      </div>
    </div>
  );
}