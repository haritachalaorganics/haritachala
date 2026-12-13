'use client';

import { useEffect, useRef } from 'react';
import Stagger from '@/components/animations/Stagger';
import StaggerItem from '@/components/animations/StaggerItem';
import styles from './india-theme.module.css';
import SectionWave from './SectionWave';

export default function IndiaHeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Mobile browsers can ignore the autoPlay attribute, so also start playback from JS.
  // If that is refused (e.g. iOS Low Power Mode), retry on the visitor's first tap.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const events = ['touchend', 'click'] as const;
    const play = () => {
      video.play().catch(() => {});
    };
    const stopRetrying = () => {
      events.forEach((e) => document.removeEventListener(e, play));
    };

    video.muted = true;
    events.forEach((e) => document.addEventListener(e, play));
    video.addEventListener('playing', stopRetrying, { once: true });
    if (video.paused) play();
    else stopRetrying();

    return () => {
      stopRetrying();
      video.removeEventListener('playing', stopRetrying);
    };
  }, []);

  return (
    <section id="india-home" className="relative w-full h-[100svh] md:h-screen overflow-hidden bg-[var(--hi-media-bg)]">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/images/pages/india/general_images/products_1_poster.jpg"
        className="absolute inset-0 w-full h-full object-cover object-top"
      >
        <source src="/images/pages/india/hero_section_india_slideshow.mp4" type="video/mp4" />
      </video>

      {/* warm cacao gradient so text is legible */}
      <div className={`absolute inset-0 ${styles.heroOverlay}`} />
      <div className={`absolute inset-x-0 bottom-0 h-40 ${styles.heroOverlayBottom}`} />


      {/* Mobile — heading and buttons centered at the bottom */}
      <div className="relative z-20 h-full pt-24 pb-16 px-4 md:hidden">
        <Stagger className="flex flex-col justify-end h-full">
          <StaggerItem>
            <h1 className={`alegreya-regular text-4xl ${styles.heroText} mb-2 text-center`}>
              cultivating <span className="alegreya-italic">connection,</span>
            </h1>
          </StaggerItem>
          <StaggerItem>
            <h2 className={`alegreya-regular text-4xl ${styles.heroText} mb-6 text-center`}>
              <span className="alegreya-italic">one offering</span> at a time
            </h2>
          </StaggerItem>
          <StaggerItem>
            <div className="flex justify-center gap-3">
              <a
                href="#products-india"
                className={`rubik-regular w-[8.5rem] py-2.5 whitespace-nowrap ${styles.btnPrimary} uppercase text-base transition-all text-center rounded-full`}
              >
                Order Now
              </a>
              <a
                href="#we-are-haritachala"
                className={`rubik-regular w-[8.5rem] py-2.5 whitespace-nowrap ${styles.btnSecondary} uppercase text-base transition-all text-center rounded-full`}
              >
                About Us
              </a>
            </div>
          </StaggerItem>
        </Stagger>
      </div>

      {/* Desktop — bottom-left */}
      <div className="hidden md:flex relative z-20 h-full items-end pb-20 md:pb-24 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <Stagger className="max-w-2xl">
            <StaggerItem>
              <h1 className={`alegreya-regular text-3xl md:text-4xl lg:text-5xl ${styles.heroText} mb-2 text-center lg:text-left`}>
                cultivating <span className="alegreya-italic">connections,</span>
              </h1>
            </StaggerItem>
            <StaggerItem>
              <h2 className={`alegreya-regular text-3xl md:text-4xl lg:text-5xl ${styles.heroText} mb-6 md:mb-8 text-center lg:text-left`}>
                <span className="alegreya-italic">one offering</span> at a time
              </h2>
            </StaggerItem>
            <StaggerItem>
              <div className="flex gap-4 md:gap-6 justify-center lg:justify-start">
                <a
                  href="#products-india"
                  className={`rubik-regular w-44 md:w-52 px-6 md:px-8 py-2.5 md:py-3 ${styles.btnPrimary} uppercase text-base md:text-lg transition-all inline-block text-center rounded-full `}
                >
                  Order Now
                </a>
                <a
                  href="#we-are-haritachala"
                  className={`rubik-regular w-44 md:w-52 px-6 md:px-8 py-2.5 md:py-3 ${styles.btnSecondary} uppercase text-base md:text-lg transition-all inline-block text-center rounded-full `}
                >
                  About Us
                </a>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </div>

      <SectionWave color="var(--hi-bg)" />
    </section>
  );
}
