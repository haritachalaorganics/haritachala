'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { FaTimes } from 'react-icons/fa';
import IndiaOrnament from './IndiaOrnament';
import { getProductCategories, type OrganicProduct } from './cartLogic';
import styles from './india-theme.module.css';

const photos = [
  { src: '/images/pages/india/pournami_1.jpeg',         alt: 'Pournami night at Haritachala' },
  { src: '/images/pages/india/pournami_2.jpeg',         alt: 'Full moon stall at Haritachala' },
];

export default function PournamiSales({ products }: { products: OrganicProduct[] }) {
  // Sold only at the full moon stall, so these are listed even though the shop marks them out of stock
  const teas = products.filter((p) =>
    getProductCategories(p).some((c) => c.trim().toLowerCase() === 'pournami special')
  );
  const [visible, setVisible] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.unobserve(el); } },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const vid = modalVideoRef.current;
    if (!vid) return;
    if (videoOpen) { vid.currentTime = 0; vid.play().catch(() => {}); }
    else vid.pause();
  }, [videoOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setVideoOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!videoOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [videoOpen]);

  return (
    <section id="pournami-sales" className={`relative ${styles.sectionAlt} ${styles.grain}`}>
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-24 lg:py-28">

        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <p
            className={`${styles.eyebrowType} mb-3 ${styles.eyebrow}`}
            style={{
              opacity: visible ? 1 : 0,
              transition: 'opacity 0.6s ease-out',
            }}
          >
            MONTHLY FULL MOON EVENT
          </p>
          <h2
            className="afacad-regular text-4xl md:text-5xl lg:text-6xl uppercase mb-4"
            style={{
              color: 'var(--hi-heading)',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(22px)',
              transition: 'opacity 0.7s ease-out 0.1s, transform 0.7s ease-out 0.1s',
            }}
          >
            Pournami Sales
          </h2>
          <IndiaOrnament className="mb-4" />
          <p
            className={styles.tagline}
            style={{
              color: 'var(--hi-body)',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(22px)',
              transition: 'opacity 0.7s ease-out 0.2s, transform 0.7s ease-out 0.2s',
            }}
          >
            Open All Night, Under the Full Moon
          </p>
        </div>

        {/* Two photos side by side on top, longer text card below */}
        <div className="flex flex-col items-center gap-5 md:gap-6">

          {/* Photos row */}
          <div className="w-full grid grid-cols-2 gap-4 md:gap-5">
            {photos.map((photo, i) => (
              <div
                key={photo.src}
                className={`relative overflow-hidden rounded-2xl ${styles.media} ${styles.mediaHover}`}
                style={{
                  aspectRatio: '4 / 3',
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0) scale(1)' : 'translateY(24px) scale(0.97)',
                  transition: `opacity 0.75s ease-out ${0.1 + i * 0.12}s, transform 0.75s ease-out ${0.1 + i * 0.12}s`,
                }}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 40rem"
                />
              </div>
            ))}
          </div>

          {/* Teas served at the stall */}
          {teas.length > 0 && (
            <div
              className={`w-full rounded-3xl p-5 md:p-10 ${styles.card}`}
              style={{ borderTop: '3px solid var(--hi-accent)' }}
            >
              <div className="text-center mb-6 md:mb-8">
                <p className={`${styles.eyebrowType} mb-2 ${styles.eyebrow}`}>Pournami Special</p>
                <h3 className={`afacad-regular text-2xl md:text-4xl uppercase mb-3 ${styles.heading}`}>
                  Teas at the Full Moon Stall
                </h3>
                <p className={styles.bodyText}>
                  Freshly brewed and served at Haritachala during Pournami Sales.
                </p>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {teas.map((tea) => (
                  <li key={tea.name} className="text-center">
                    {tea.images?.[0] && (
                      <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl mb-4 ${styles.media}`}>
                        <Image
                          src={tea.images[0]}
                          alt={tea.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 26rem"
                        />
                      </div>
                    )}
                    <h4 className={`afacad-regular text-2xl leading-tight mb-1 ${styles.heading}`}>{tea.name}</h4>
                    {tea.variants?.map((v) => (
                      <p key={v.weight} className="rubik-regular text-sm mb-2" style={{ color: 'var(--hi-eyebrow)' }}>
                        ₹{v.price} · {v.weight}
                      </p>
                    ))}
                    {tea.description && <p className={styles.bodyText}>{tea.description}</p>}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Text card */}
          <div
            className="w-full"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(24px)',
              transition: 'opacity 0.75s ease-out 0.35s, transform 0.75s ease-out 0.35s',
            }}
          >
            <div
              className={`w-full rounded-3xl overflow-hidden relative p-8 md:p-12 lg:p-16 text-center ${styles.card}`}
              style={{ borderTop: '3px solid var(--hi-accent)' }}
            >
              <p
                className={`${styles.bodyText} mb-4`}
                style={{ color: 'var(--hi-body)' }}
              >
                Each month on the night of Pournami, Full Moon Night, the mandir remains open all
                night as devotees walk the Giripradhakshina. Our Haritachala Organics stall and
                plant nursery remain open through the night as well, supported by our staff and
                volunteers, offering freshly brewed herbal teas, refreshing drinks, wholesome
                snacks, and herbal botanicals and powders to nourish you along the way.
              </p>
              <p
                className={`${styles.bodyText} mb-6`}
                style={{ color: 'var(--hi-body)' }}
              >
                100% of proceeds from our Full Moon Sales directly support Haritachala, our Sai
                Baba temple, spiritual retreats, our biodiverse organic farm, and the livelihoods
                of rural women.
              </p>
              <p
                className={`${styles.bodyText} mb-6`}
                style={{ color: 'var(--hi-body)' }}
              >
                Watch clips from our Full Moon nights by clicking the button below.
              </p>
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className={`inline-flex items-center gap-3 px-7 py-3 rounded-full rubik-regular uppercase tracking-widest text-sm transition-all duration-300 hover:scale-105 active:scale-95 ${styles.btnSecondary}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 flex-shrink-0">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Watch Here
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Video modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Pournami video"
        >
          <button
            type="button"
            className={`absolute inset-0 ${styles.overlayStrong}`}
            aria-label="Close video"
            onClick={() => setVideoOpen(false)}
          />
          <div className="relative z-10 w-full max-w-sm">
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              className={`absolute -top-10 right-0 inline-flex items-center gap-2 ${styles.overlayText} transition-colors rubik-regular text-sm uppercase tracking-widest`}
              aria-label="Close video"
            >
              <FaTimes size={12} /> Close
            </button>
            <video
              ref={modalVideoRef}
              controls
              muted
              playsInline
              className="block w-full h-auto rounded-2xl "
            >
              <source src="/images/pages/india/pournami_video.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      )}
    </section>
  );
}
