"use client";

import IndiaOrnament from './IndiaOrnament';
import styles from './india-theme.module.css';

export default function WelcomeSection() {
  return (
    <section
      id="we-are-haritachala"
      className={`w-full py-14 md:py-24 lg:py-28 -mt-1 relative z-10 ${styles.section} ${styles.grain}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div>
            <h2
              className={`afacad-regular text-3xl md:text-4xl lg:text-5xl uppercase text-center lg:text-left mb-3 ${styles.heading}`}
            >
              We are <span className="whitespace-nowrap">Haritachala Organics</span>
            </h2>
            <p
              className={`rubik-regular font-bold text-[10px] uppercase mb-5 text-center lg:text-left ${styles.eyebrow}`}
            >
              Farm to Table · Tiruvannamalai
            </p>
            <IndiaOrnament className="mb-7 lg:justify-start" />

            <p
              className="rubik-light text-base md:text-lg text-center lg:text-left"
              style={{ color: 'var(--hi-body)' }}
            >
              Haritachala Organics was born from a shared vision - to come together to nurture both
              people and nature as a sincere offering of love, devotion, and gratitude to our Gurus,
              Sri Shirdi Sai Baba and Sri Sainathuni Sarath Babuji.
            </p>

            <p
              className="rubik-light text-base md:text-lg text-center lg:text-left mt-4"
              style={{ color: 'var(--hi-body)' }}
            >
              We belong to Saipatham (the path of Sai), as shown by our beloved Guruji, Sri Babuji.
              Located on Girivalam Road at the sacred foothills of Arunachala in Tiruvannamalai,
              India, Haritachala is more than just a farm - it&apos;s a living expression of
              spirituality, community living, sustainability and empowerment.
            </p>

            <p
              className="rubik-light text-base md:text-lg text-center lg:text-left mt-4"
              style={{ color: 'var(--hi-body)' }}
            >
              100% of proceeds directly support Haritachala, our Sai Baba temple, spiritual retreats,
              our biodiverse organic farm, and the livelihoods of rural women.
            </p>

            <p
              className="rubik-light text-base md:text-lg text-center lg:text-left mt-4"
              style={{ color: 'var(--hi-body)' }}
            >
              This page lists Haritachala Organics products currently available in Tiruvannamalai for
              pickup at Haritachala and for national shipping in India. 
            </p>

            <p
              className="alegreya-italic text-base md:text-lg text-center lg:text-left mt-4"
              style={{ color: 'var(--hi-body)' }}
            >
              For purchase inquiries, please contact us on WhatsApp at{' '}
              <a
                href="https://wa.me/916369728545"
                className={`underline underline-offset-4 transition-colors ${styles.link}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                +91 63697 28545
              </a>
              . We also welcome you to visit us at Sri Sainathuni Dhyana Mandiram, Tamil Nadu, India.
            </p>
          </div>

          <div
            className="relative w-full rounded-2xl overflow-hidden max-h-[300px] md:max-h-none p-1.5 md:p-2"
            style={{ backgroundColor: 'var(--hi-surface-alt)', border: '1px solid var(--hi-border)', boxShadow: 'var(--hi-shadow-lg)' }}
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="none"
              poster="/images/pages/india/general_images/products_1_poster.jpg"
              className="block w-full h-auto rounded-xl"
            >
              <source src="/images/pages/india/HaritachalaOrganicsIntro.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
