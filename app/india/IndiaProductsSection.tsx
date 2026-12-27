'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { FaShoppingCart } from 'react-icons/fa';
import WelcomeSection from './WelcomeSection';
import OurProductsSection from './OurProductsSection';
import ReasonsToLoveUs from './ReasonsToLoveUs';
import TeaCollection from './TeaCollection';
import PranaElixir from './PranaElixir';
import PournamiSales from './PournamiSales';
import IndiaOrnament from './IndiaOrnament';
import CartDrawer from './CartDrawer';
import { countCart, isTeaCollection, type OrganicProduct } from './cartLogic';
import { cartActions, useCart } from './cartStore';
import styles from './india-theme.module.css';
import SectionWave from './SectionWave';

interface IndiaProductsSectionProps {
  products: OrganicProduct[];
}

// Plays a montage video while it is on screen and pauses it when it is not.
// Phones can refuse play() (iOS Low Power Mode, Data Saver, no data yet), so a refused
// play is retried on the visitor's next touch/scroll/click; the poster stays visible meanwhile.
function useScrollPlayback(
  ref: React.RefObject<HTMLVideoElement | null>,
  startAt = 0
) {
  useEffect(() => {
    const vid = ref.current;
    if (!vid) return;

    let visible = false;
    const retryEvents = ['touchend', 'click', 'scroll'] as const;

    const clearRetry = () =>
      retryEvents.forEach((e) => window.removeEventListener(e, tryPlay));

    function tryPlay() {
      if (!visible) return;
      vid!.play().then(clearRetry).catch(() => {
        retryEvents.forEach((e) => window.addEventListener(e, tryPlay, { passive: true }));
      });
    }

    // Seeking before metadata has loaded is ignored on some phones, so wait for it.
    const seekToStart = () => {
      if (startAt > 0 && vid!.currentTime < startAt) vid!.currentTime = startAt;
    };
    if (vid.readyState >= 1) seekToStart();
    else vid.addEventListener('loadedmetadata', seekToStart, { once: true });

    vid.muted = true; // autoplay on phones requires muted to be set on the element itself
    const obs = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) {
          tryPlay();
        } else {
          clearRetry();
          vid.pause();
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(vid);
    return () => {
      obs.disconnect();
      clearRetry();
      vid.removeEventListener('loadedmetadata', seekToStart);
      vid.pause();
    };
  }, [ref, startAt]);
}

export default function IndiaProductsSection({ products }: IndiaProductsSectionProps) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const totalCartItems = countCart(useCart().items);

  useEffect(() => cartActions.reconcile(products), [products]);

  // The floating cart button stays hidden while the hero is on screen
  const [isPastHero, setIsPastHero] = useState(false);
  useEffect(() => {
    const hero = document.getElementById('india-home');
    if (!hero) return;
    const obs = new IntersectionObserver(
      ([e]) => setIsPastHero(!e.isIntersecting),
      { rootMargin: '-80px 0px 0px 0px' } // the fixed nav bar covers the top 80px
    );
    obs.observe(hero);
    return () => obs.disconnect();
  }, []);

  // Position 2 (after We are Haritachala): products_intro.mp4
  const firstVideoRef = useRef<HTMLVideoElement>(null);
  // Position 5 (after Our Products): hero_section_india_slideshow.mp4
  const secondVideoRef = useRef<HTMLVideoElement>(null);

  // First video (products_intro.mp4)
  useScrollPlayback(firstVideoRef);
  // Second video (hero_section_india_slideshow.mp4) — starts past its slow intro
  useScrollPlayback(secondVideoRef, 6);

  const totalProductCount = products.filter((p) => !isTeaCollection(p)).length;

  return (
    <>
      {/* 1. We are Haritachala Organics */}
      <WelcomeSection />

      {/* 2. First Video — products_intro.mp4 */}
      <section className="w-full" style={{ backgroundColor: 'var(--hi-media-bg)' }}>
        <video
          ref={firstVideoRef}
          muted
          loop
          playsInline
          className="block w-full h-[45vh] md:h-[70vh] object-cover"
          preload="metadata"
          poster="/images/pages/india/products_intro_poster.jpg"
        >
          <source src="/images/pages/india/products_intro.mp4" type="video/mp4" />
        </video>
      </section>

      {/* 3. Products Available — teaser that links to the shop page */}
      <section
        id="products-india"
        className={`relative w-full -mt-px pt-14 md:pt-20 lg:pt-24 pb-20 md:pb-28 ${styles.feature} ${styles.featureGrain}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-10">
            <p className={`${styles.eyebrowType} mb-3 ${styles.featureMuted}`}>
              Shop the Harvest
            </p>
            <h2
              className={`afacad-regular text-4xl md:text-5xl lg:text-6xl uppercase mb-4 ${styles.featureText}`}
            >
              Products Available in India
            </h2>
            <IndiaOrnament tone="feature" className="mb-4" />
            <p
              className={`${styles.tagline} ${styles.featureText}`}
            >
              Organically Grown, Sun-dried, and Handpicked with Love
            </p>
          </div>

          {/* Teaser card */}
          <div
            className={`max-w-3xl mx-auto rounded-2xl p-7 md:p-10 text-center ${styles.card} ${styles.featureCard}`}
            style={{ borderTop: '3px solid var(--hi-accent)' }}
          >
            <p
              className="afacad-regular text-5xl md:text-6xl leading-none mb-2"
              style={{ color: 'var(--hi-primary)' }}
            >
              {totalProductCount}
            </p>
            <p
              className="rubik-regular text-xs uppercase tracking-[0.25em] mb-5"
              style={{ color: 'var(--hi-eyebrow)' }}
            >
              products available
            </p>
            <p
              className={`${styles.bodyText} mb-4 max-w-xl mx-auto`}
              style={{ color: 'var(--hi-body)' }}
            >
              From herbal powders and dried flowers to seasonal fruits and prepared wellness
              products, everything is organically grown and picked by hand.
            </p>
            <p
              className={`${styles.bodyText} mb-6 max-w-xl mx-auto`}
              style={{ color: 'var(--hi-body)' }}
            >
              We ship across India, straight from our farm to your door.
            </p>
            <Link
              href="/india/shop"
              className={`inline-flex items-center gap-3 px-10 py-4 rounded-full rubik-regular uppercase tracking-widest text-sm md:text-base transition-all duration-300 hover:scale-105 active:scale-95 ${styles.btnPrimary}`}
            >
              Shop Now
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="w-4 h-4"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
        <SectionWave color="var(--hi-bg)" flip />
      </section>

      {/* 4. Our Products Section */}
      <div id="our-products-section">
        <OurProductsSection />
      </div>

      {/* 5. Pournami Sales */}
      <PournamiSales />

      {/* 6. Tea Collection */}
      <TeaCollection products={products} />

      {/* 7. Prana Elixir */}
      <PranaElixir />

      {/* 8. Second Video — hero_section_india_slideshow.mp4 */}
      <section className="w-full" style={{ backgroundColor: 'var(--hi-media-bg)' }}>
        <video
          ref={secondVideoRef}
          muted
          loop
          playsInline
          className="block w-full h-[45vh] md:h-[70vh] object-cover"
          preload="metadata"
          poster="/images/pages/india/slideshow_poster.jpg"
        >
          <source src="/images/pages/india/hero_section_india_slideshow.mp4" type="video/mp4" />
        </video>
      </section>

      {/* 9. Reasons to Love Us — each panel has a Shop Now link */}
      <ReasonsToLoveUs />

      {/* ── Floating cart button ── */}
      <button
        type="button"
        onClick={() => setIsCartOpen(true)}
        className={`fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-5 py-3 rounded-full rubik-bold uppercase tracking-wide text-sm md:text-base transition-all duration-300 hover:scale-105 active:scale-95 ${styles.btnPrimary} ${isPastHero ? '' : 'invisible opacity-0'}`}
        aria-label="Open cart"
      >
        <FaShoppingCart aria-hidden="true" />
        Cart ({totalCartItems})
      </button>

      {isCartOpen && <CartDrawer products={products} onClose={closeCart} shopHref="/india/shop" />}
    </>
  );
}
