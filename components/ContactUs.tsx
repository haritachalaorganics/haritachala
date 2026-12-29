'use client';

import Image from 'next/image';
import { FaInstagram, FaYoutube, FaWhatsapp, FaTiktok, FaFacebookF } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import SlideUp from './animations/SlideUp';
import FadeIn from './animations/FadeIn';
import { whatsappLink } from '@/lib/whatsapp';

interface ContactUsProps {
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

export default function ContactUs({
  bottomImage,
  imageSize = 'medium',
  locationTitle = 'United States',
  address = 'Dallas, Texas, United States',
  phoneNumber = '+1 945 289 0980',
  phoneSubtext = 'Call or Message us on WhatsApp'
}: ContactUsProps) {
  const whatsappHref = whatsappLink(phoneNumber);
  const socialLinks: SocialLink[] = [
    {
      icon: FaInstagram,
      href: 'https://www.instagram.com/haritachalaorganics/',
      label: 'Instagram'
    },
    {
      icon: MdEmail,
      href: 'mailto:haritachalaorganics@saimail.com',
      label: 'Email'
    },
    {
      icon: FaYoutube,
      href: 'https://www.youtube.com/@HaritachalaOrganics',
      label: 'YouTube'
    },
    {
      icon: FaTiktok,
      href: 'http://www.tiktok.com/@haritachalaorganics',
      label: 'TikTok'
    },
    {
      icon: FaFacebookF,
      href: 'https://www.facebook.com/haritachalaorganicsusa',
      label: 'Facebook'
    },
    {
      icon: FaWhatsapp,
      href: whatsappHref,
      label: 'WhatsApp'
    }
  ];

  return (
    <section className="w-full bg-[#D5E7F2] py-10 md:py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <SlideUp>
          <h2 className="afacad-regular text-2xl md:text-3xl text-[#0D4F78] text-center mb-6">
            CONTACT US AND STAY IN TOUCH
          </h2>
        </SlideUp>

        {/* Social Media Icons */}
        <FadeIn delay={0.2}>
          <div className="flex justify-center items-center gap-5 md:gap-6 mb-6 md:mb-8">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="text-[#0D4F78] hover:opacity-70 hover:scale-110 transition-all"
                  aria-label={link.label}
                >
                  <Icon size={24} className="md:w-7 md:h-7" />
                </a>
              );
            })}
          </div>
        </FadeIn>

        {/* Contact Card Container */}
        <FadeIn delay={0.4}>
          <div className="flex justify-center mb-6 md:mb-8">
            {/* United States Card */}
            <div className="bg-white rounded-lg shadow-md p-6 md:p-10 lg:p-12 w-full max-w-md md:max-w-lg lg:max-w-xl mx-auto flex flex-col">
              <h3 className="rubik-regular text-lg md:text-xl lg:text-2xl text-[#0D4F78] text-center mb-4">
                {locationTitle}
              </h3>
              
              {/* Location Icon */}
              <div className="flex justify-center mb-3">
                <Image
                  src="/images/icons/contactUsLocation.png"
                  alt="Location"
                  width={20}
                  height={20}
                  className="w-5 h-5"
                />
              </div>
              
              {/* Address */}
              <p className="rubik-light text-base md:text-lg text-[#0D4F78] text-center mb-4 leading-relaxed">
                {address}
              </p>
              
              {/* WhatsApp Icon */}
              <div className="flex justify-center mb-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0D4F78] hover:opacity-70"
                  aria-label="Chat on WhatsApp"
                >
                  <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
                </a>
              </div>

              {/* Phone Number */}
              <p className="rubik-light text-sm md:text-base text-[#0D4F78] text-center mb-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap hover:opacity-70"
                >
                  {phoneNumber}
                </a>
              </p>
              <p className="rubik-light text-base md:text-lg text-[#0D4F78] text-center">
                {phoneSubtext}
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Bottom Image */}
        {bottomImage && (
          <FadeIn delay={0.6}>
            <div className="flex justify-center">
              <div className={
                imageSize === 'xlarge' ? 'relative w-72 h-56 md:w-96 md:h-72' :
                imageSize === 'small' ? 'relative w-32 h-32 md:w-40 md:h-40' :
                imageSize === 'large' ? 'relative w-48 h-48 md:w-60 md:h-60' :
                'relative w-36 h-36 md:w-44 md:h-44'
              }>
                <Image
                  src={bottomImage}
                  alt="Decorative element"
                  fill
                  sizes={
                    imageSize === 'xlarge' ? '(max-width: 768px) 288px, 384px' :
                    imageSize === 'small' ? '(max-width: 768px) 128px, 160px' :
                    imageSize === 'large' ? '(max-width: 768px) 192px, 240px' :
                    '(max-width: 768px) 144px, 176px'
                  }
                  className="object-contain"
                />
              </div>
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  );
}