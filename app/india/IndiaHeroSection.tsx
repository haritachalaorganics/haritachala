'use client';

import Stagger from '@/components/animations/Stagger';
import StaggerItem from '@/components/animations/StaggerItem';
import styles from './india-theme.module.css';
import SectionWave from './SectionWave';

export default function IndiaHeroSection() {
  return (
    <section id="india-home" className="relative w-full h-screen overflow-hidden bg-[var(--hi-media-bg)]">
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="none"
        poster="/images/pages/india/general_images/products_1.JPG"
        className="absolute inset-0 w-full h-full object-cover object-center"
      >
        <source src="/images/pages/india/hero_section_india_slideshow.mp4" type="video/mp4" />
      </video>

      {/* warm cacao gradient so text is legible */}
      <div className={`absolute inset-0 ${styles.heroOverlay}`} />
      <div className={`absolute inset-x-0 bottom-0 h-40 ${styles.heroOverlayBottom}`} />


      {/* Mobile — centered, near top */}
      <div className="relative z-20 h-full flex items-start pt-36 justify-center px-4 md:hidden">
        <Stagger className="text-center max-w-4xl">
          <StaggerItem>
            <h1 className={`alegreya-regular text-4xl ${styles.heroText} mb-2 text-center`}>
              cultivating <span className="alegreya-italic">connection,</span>
            </h1>
          </StaggerItem>
          <StaggerItem>
            <h2 className={`alegreya-regular text-4xl ${styles.heroText} mb-8 text-center`}>
              <span className="alegreya-italic">one offering</span> at a time
            </h2>
          </StaggerItem>
          <StaggerItem>
            <div className="flex flex-col gap-4 items-center">
              <a
                href="#products-india"
                className={`rubik-regular w-44 px-6 py-2.5 ${styles.btnPrimary} uppercase text-base transition-all inline-block text-center rounded-full `}
              >
                Order Now
              </a>
              <a
                href="#we-are-haritachala"
                className={`rubik-regular w-44 px-6 py-2.5 ${styles.btnSecondary} uppercase text-base transition-all inline-block text-center rounded-full `}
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
