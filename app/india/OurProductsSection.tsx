"use client";

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import IndiaOrnament from './IndiaOrnament';
import styles from './india-theme.module.css';
import SectionWave from './SectionWave';

const productImagesTop = [
  { src: '/images/pages/india/general_images/products_1.JPG', alt: 'Haritachala organic products' },
  { src: '/images/pages/india/general_images/products_2.JPG', alt: 'Haritachala herbal products' },
  { src: '/images/pages/india/general_images/products_3.JPG', alt: 'Haritachala fresh produce' },
  { src: '/images/pages/india/general_images/products_7.JPG', alt: 'Haritachala organic harvest' },
];

const productImagesBottom = [
  { src: '/images/pages/india/general_images/products_4.JPG', alt: 'Haritachala farm products' },
  { src: '/images/pages/india/general_images/products_5.JPG', alt: 'Haritachala wild greens' },
  { src: '/images/pages/india/general_images/products_6.JPG', alt: 'Haritachala seasonal harvest' },
  { src: '/images/pages/india/general_images/products_8.JPG', alt: 'Haritachala farm offerings' },
];

function SectionHeader() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); observer.unobserve(el); }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`w-full pt-14 md:pt-24 pb-4 md:pb-6 text-center ${styles.section} ${styles.grain}`}
    >
      <p
        className={`${styles.eyebrowType} mb-3 ${styles.eyebrow}`}
        style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.6s ease-out' }}
      >
        WHAT WE OFFER
      </p>
      <h2
        className="afacad-regular text-4xl md:text-5xl lg:text-6xl uppercase mb-5"
        style={{
          color: 'var(--hi-heading)',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(22px)',
          transition: 'opacity 0.7s ease-out 0.1s, transform 0.7s ease-out 0.1s',
        }}
      >
        Our Products
      </h2>
      <IndiaOrnament />
      <p
        className={`${styles.subText} mt-5 max-w-xl mx-auto px-4`}
        style={{
          color: 'var(--hi-body)',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(22px)',
          transition: 'opacity 0.7s ease-out 0.22s, transform 0.7s ease-out 0.22s',
        }}
      >
        From our farm and forest to your hands. Grown, foraged, and made with care.
      </p>
    </div>
  );
}

export default function OurProductsSection() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); observer.unobserve(el); }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <SectionHeader />

      <section
        ref={sectionRef}
        className={`relative w-full pt-8 pb-20 md:pt-12 md:pb-28 lg:pb-32 ${styles.section} ${styles.grain}`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Top image strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6 md:mb-12">
            {productImagesTop.map((img, i) => (
              <div
                key={img.src}
                className={`relative overflow-hidden rounded-xl h-[150px] md:h-[200px] ${styles.media}`}
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.97)',
                  transition: `opacity 0.75s ease-out ${i * 0.15}s, transform 0.75s ease-out ${i * 0.15}s`,
                }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>

          {/* White card */}
          <div
            className={`rounded-2xl px-5 py-6 md:px-10 md:py-10 mb-6 md:mb-12 ${styles.cardAlt}`}
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(24px)',
              transition: 'opacity 0.75s ease-out 0.35s, transform 0.75s ease-out 0.35s',
            }}
          >
            <p
              className={`${styles.bodyText} text-center md:text-left`}
              style={{ color: 'var(--hi-body)' }}
            >
              Haritachala Organics offers prepared{' '}
              <strong className="rubik-medium" style={{ color: 'var(--hi-heading)' }}>wellness products</strong>,{' '}
              <strong className="rubik-medium" style={{ color: 'var(--hi-heading)' }}>herbal powders</strong>,{' '}
              <strong className="rubik-medium" style={{ color: 'var(--hi-heading)' }}>seasonal fruits and vegetables</strong>,{' '}
              <strong className="rubik-medium" style={{ color: 'var(--hi-heading)' }}>wild foraged greens</strong>,{' '}
              <strong className="rubik-medium" style={{ color: 'var(--hi-heading)' }}>fresh herbs</strong>, and{' '}
              <strong className="rubik-medium" style={{ color: 'var(--hi-heading)' }}>herbal teas</strong>. Our products are grown, harvested,
              and prepared with care using organic and regenerative practices, with an emphasis on
              preserving natural potency and working in harmony with the land. From small-batch Amla
              Candy and Prana Elixir to sun-dried herbal powders, fresh-cut herbs, and seasonal
              harvests, each offering reflects our commitment to sustainability, traditional wisdom,
              and wholesome nourishment.
            </p>
          </div>

          {/* Bottom image strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {productImagesBottom.map((img, i) => (
              <div
                key={img.src}
                className={`relative overflow-hidden rounded-xl h-[150px] md:h-[200px] ${styles.media}`}
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.97)',
                  transition: `opacity 0.75s ease-out ${0.5 + i * 0.15}s, transform 0.75s ease-out ${0.5 + i * 0.15}s`,
                }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>

        </div>
        <SectionWave color="var(--hi-bg-alt)" />
      </section>
    </>
  );
}
