'use client';

/**
 * India-only variant of components/ContactUs.
 * Same content and links, styled as the page footer (Deep Moss with ivory text).
 * Used at the bottom of /india and /india/shop: the India details are the defaults below,
 * so change them here and both pages follow.
 */

import { FaInstagram, FaYoutube, FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import { MdEmail, MdLocationOn } from 'react-icons/md';
import SlideUp from '@/components/animations/SlideUp';
import FadeIn from '@/components/animations/FadeIn';
import { whatsappLink } from '@/lib/whatsapp';
import IndiaOrnament from './IndiaOrnament';
import styles from './india-theme.module.css';

interface IndiaContactUsProps {
  bottomImage?: string;
  imageSize?: 'small' | 'medium' | 'large' | 'xlarge';
  locationTitle?: string;
  address?: string;
  phoneNumber?: string;
  phoneSubtext?: string;
}

interface SocialLink {
  icon: React.ComponentType<{ size: number; className?: string }>;
  href: string;
  label: string;
}

export default function IndiaContactUs({
  bottomImage = '/images/pages/faq/faq.contactUs.namaste.png',
  imageSize = 'xlarge',
  locationTitle = 'India',
  address = 'Sri Sainathuni Dhyana Mandiram, Haritachala, Girivalam Rd, Tiruvannamalai, Tamil Nadu',
  phoneNumber = '+91 63697 28545',
  phoneSubtext = 'Call or Message us on WhatsApp',
}: IndiaContactUsProps) {
  const whatsappHref = whatsappLink(phoneNumber);
  const socialLinks: SocialLink[] = [
    { icon: FaInstagram, href: 'https://www.instagram.com/haritachalaorganics/', label: 'Instagram' },
    { icon: MdEmail, href: 'mailto:haritachalaorganics@saimail.com', label: 'Email' },
    { icon: FaYoutube, href: 'https://www.youtube.com/@HaritachalaOrganics', label: 'YouTube' },
    { icon: FaFacebookF, href: 'https://www.facebook.com/haritachalaorganicsusa', label: 'Facebook' },
    { icon: FaWhatsapp, href: whatsappHref, label: 'WhatsApp' },
  ];

  return (
    <footer className={`w-full py-14 md:py-20 ${styles.footer}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SlideUp>
          <p
            className={`${styles.eyebrowType} text-center mb-3 ${styles.footerMuted}`}
            style={{ letterSpacing: '0.3em' }}
          >
            Come Visit Us
          </p>
          <h2 className={`afacad-regular text-2xl md:text-3xl text-center mb-4 ${styles.footerText}`}>
            CONTACT US AND STAY IN TOUCH
          </h2>
          <IndiaOrnament tone="light" className="mb-8" />
        </SlideUp>

        <FadeIn delay={0.2}>
          <div className="flex justify-center items-center gap-3 md:gap-4 mb-10">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center hover:-translate-y-0.5 transition-all ${styles.footerIcon}`}
                  aria-label={link.label}
                >
                  <Icon size={18} className="md:w-5 md:h-5" />
                </a>
              );
            })}
          </div>
        </FadeIn>

        <FadeIn delay={0.4}>
          <div className="flex justify-center mb-10">
            <div
              className={`${styles.card} rounded-2xl p-7 md:p-10 lg:p-12 w-full max-w-md md:max-w-lg lg:max-w-xl mx-auto flex flex-col`}
            >
              <h3 className={`rubik-regular text-lg md:text-xl lg:text-2xl text-center mb-5 ${styles.heading}`}>
                {locationTitle}
              </h3>

              <div className="flex justify-center mb-2">
                <MdLocationOn className="w-6 h-6" style={{ color: 'var(--hi-icon)' }} aria-hidden="true" />
              </div>
              <p
                className={`${styles.bodyText} text-center mb-5`}
              >
                {address}
              </p>

              <div className="mx-auto mb-5 h-px w-16" style={{ backgroundColor: 'var(--hi-border)' }} />

              <div className="flex justify-center mb-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-70"
                  style={{ color: 'var(--hi-icon)' }}
                  aria-label="Chat on WhatsApp"
                >
                  <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
                </a>
              </div>
              <p className="rubik-regular text-sm md:text-base text-center mb-1" style={{ color: 'var(--hi-body)' }}>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap hover:opacity-70"
                >
                  {phoneNumber}
                </a>
              </p>
              <p className={`${styles.bodyText} text-center`}>
                {phoneSubtext}
              </p>
            </div>
          </div>
        </FadeIn>

        {bottomImage && (
          <FadeIn delay={0.6}>
            <div className="flex justify-center">
              <div
                className={
                  imageSize === 'xlarge'
                    ? 'relative w-72 h-56 md:w-96 md:h-72'
                    : imageSize === 'small'
                    ? 'relative w-32 h-32 md:w-40 md:h-40'
                    : imageSize === 'large'
                    ? 'relative w-48 h-48 md:w-60 md:h-60'
                    : 'relative w-36 h-36 md:w-44 md:h-44'
                }
              >
                {/* Line art recoloured from the theme: the PNG is used as a mask */}
                <div
                  role="img"
                  aria-label="Decorative element"
                  className={`absolute inset-0 ${styles.lineArt}`}
                  style={{
                    backgroundColor: 'var(--hi-footer-text)',
                    opacity: 0.85,
                    WebkitMaskImage: `url(${bottomImage})`,
                    maskImage: `url(${bottomImage})`,
                  }}
                />
              </div>
            </div>
          </FadeIn>
        )}
      </div>
    </footer>
  );
}
