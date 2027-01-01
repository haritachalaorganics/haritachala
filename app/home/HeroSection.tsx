'use client';

import Image from 'next/image';
import Link from 'next/link';
import FadeIn from '@/components/animations/FadeIn';
import SlideUp from '@/components/animations/SlideUp';
import Stagger from '@/components/animations/Stagger';
import StaggerItem from '@/components/animations/StaggerItem';

// Keeps the #about-us link working without JavaScript, and glides there with it
function scrollToAbout(event: React.MouseEvent) {
  event.preventDefault();
  document.getElementById('about-us')?.scrollIntoView({ behavior: 'smooth' });
}

export default function HeroSection() {
  return (
    <section className="relative w-full h-[calc(100svh-4rem)] min-h-[22rem] md:h-auto md:min-h-0 md:aspect-video overflow-hidden bg-white">
      {/* Desktop/Large Tablet Hero Video */}
      <div className="hidden md:block absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          poster="/images/pages/home/haritachala_herosection.png"
          className="w-full h-full object-cover object-center"
        >
          <source src="/images/pages/home/hero_section_video.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Mobile/Small Tablet Hero Image */}
      <div className="block md:hidden absolute inset-0">
        <Image
          src="/images/pages/home/homepage.herosection.img.png"
          alt="Haritachala Hero"
          fill
          className="object-cover object-bottom"
          priority
        />
      </div>


      {/* Hero Text Content - Only visible on small screens */}
      <div className="relative z-20 h-full flex items-start pt-16 [@media(max-height:500px)]:pt-4 justify-center px-4 md:hidden">
        <Stagger className="text-center max-w-4xl">
          <StaggerItem>
            <h1 className="alegreya-regular text-4xl [@media(max-height:500px)]:text-2xl text-white mb-4 [@media(max-height:500px)]:mb-1 text-center sm:text-center md:text-center">
              cultivating <span className="alegreya-italic">connection</span>
            </h1>
          </StaggerItem>
          <StaggerItem>
            <h2 className="alegreya-regular text-4xl [@media(max-height:500px)]:text-2xl text-white mb-8 [@media(max-height:500px)]:mb-4 text-center sm:text-center md:text-center">
              one <span className="alegreya-italic">offering</span> at a time
            </h2>
          </StaggerItem>
          
          {/* Buttons */}
          <StaggerItem>
            <div className="flex flex-col [@media(max-height:500px)]:flex-row [@media(max-height:500px)]:justify-center gap-4 items-center sm:items-center md:items-center">
              <a href="#about-us" onClick={scrollToAbout} className="rubik-regular w-72 [@media(max-height:500px)]:w-auto py-2.5 px-4 rounded-full bg-[#FFDCDC] hover:bg-white text-[#C4735A] hover:text-[#C4735A] uppercase text-base whitespace-nowrap text-center inline-block transition-all">
                Haritachala Organics US
              </a>
              <Link href="/india" className="rubik-regular w-72 [@media(max-height:500px)]:w-auto py-2.5 px-4 rounded-full bg-[#B3B0D1] hover:bg-white text-white hover:text-[#645DAB] uppercase text-base whitespace-nowrap text-center inline-block transition-all">
                Haritachala Organics India
              </Link>
            </div>
          </StaggerItem>
        </Stagger>
      </div>

      {/* Hero Text and Buttons - Only visible on large screens */}
      <div className="hidden md:flex absolute inset-x-0 top-0 h-[min(100%,calc(100svh-5rem))] z-20 items-end [@media(max-height:500px)]:items-start pb-16 md:pb-20 lg:pb-20 [@media(max-height:500px)]:pt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <Stagger className="max-w-2xl">
            <StaggerItem>
              <h1 className="alegreya-regular text-3xl md:text-4xl lg:text-5xl text-white mb-2 text-center sm:text-center md:text-center lg:text-left">
                cultivating <span className="alegreya-italic">connections</span>
              </h1>
            </StaggerItem>
            <StaggerItem>
              <h2 className="alegreya-regular text-3xl md:text-4xl lg:text-5xl text-white mb-6 md:mb-8 text-center sm:text-center md:text-center lg:text-left">
                one <span className="alegreya-italic">offering</span> at a time
              </h2>
            </StaggerItem>
            
            {/* Buttons */}
            <StaggerItem>
              <div className="flex flex-wrap gap-4 md:gap-6 justify-center sm:justify-center md:justify-center lg:justify-start">
                <a href="#about-us" onClick={scrollToAbout} className="rubik-regular px-6 md:px-8 py-2.5 md:py-3 rounded-full bg-[#FFDCDC] hover:bg-white text-[#C4735A] hover:text-[#C4735A] uppercase text-base whitespace-nowrap text-center inline-block transition-all">
                  Haritachala Organics US
                </a>
                <Link href="/india" className="rubik-regular px-6 md:px-8 py-2.5 md:py-3 rounded-full bg-[#B3B0D1] hover:bg-white text-white hover:text-[#645DAB] uppercase text-base whitespace-nowrap text-center inline-block transition-all">
                  Haritachala Organics India
                </Link>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </div>
    </section>
  );
}
