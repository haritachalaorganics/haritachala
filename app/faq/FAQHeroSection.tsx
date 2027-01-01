'use client';

import Image from 'next/image';

export default function FAQHeroSection() {
  return (
    <section className="relative w-full h-[70vh] md:h-[80vh] lg:h-[85vh] overflow-hidden">
      {/* Hero Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/pages/faq/faq.heroSection.jpg"
          alt="FAQ Hero"
          fill
          className="object-cover object-top"
          priority
          sizes="100vw"
        />
      </div>

      {/* Hero Text Content */}
      
    </section>
  );
}
