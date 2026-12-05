'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { HiMenuAlt3 } from 'react-icons/hi';
import { IoClose } from 'react-icons/io5';
import FadeIn from './animations/FadeIn';
import Stagger from './animations/Stagger';
import StaggerItem from './animations/StaggerItem';

const sectionLinks = [
  { name: 'About Us', href: '#we-are-haritachala' },
  { name: 'Shop', href: '#products-india' },
  { name: 'Pournami Sales', href: '#pournami-sales' },
  { name: 'Tea Collection', href: '#tea-collection' },
  { name: 'Prana Elixir', href: '#prana-elixir' },
];

const usaLink = { name: 'Haritachala Organics USA', href: '/' };

export default function IndiaNavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      {/* Main Navigation Bar */}
      <nav
        className="w-full sticky top-0 z-50"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(-100%)',
          backgroundColor: 'rgba(255, 255, 255, 0.10)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20 gap-4">
            {/* Logo */}
            <a
              href="#india-home"
              className="afacad-italic text-xl sm:text-2xl md:text-2xl lg:text-3xl xl:text-3xl text-white whitespace-nowrap"
            >
              Haritachala Organics
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex flex-wrap items-center justify-end gap-x-5 gap-y-2 flex-1">
              {sectionLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="afacad-bold text-base lg:text-lg text-white hover:opacity-70 transition-opacity whitespace-nowrap"
                >
                  {link.name}
                </a>
              ))}

              <Link
                href={usaLink.href}
                className="afacad-bold text-base lg:text-lg text-white border-2 border-white px-4 py-1.5 rounded hover:bg-white hover:text-[#C4735A] transition-all whitespace-nowrap"
              >
                {usaLink.name}
              </Link>
            </div>

            {/* Mobile/Tablet Menu Button */}
            <button
              onClick={toggleMenu}
              className="lg:hidden text-white p-2 hover:opacity-70 transition-opacity"
              aria-label="Toggle menu"
            >
              <HiMenuAlt3 className="w-8 h-8" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile/Tablet Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Background Overlay */}
          <div
            className="absolute inset-0 bg-[#B3B0D1] overflow-y-auto"
            onClick={toggleMenu}
          />

          {/* Menu Content */}
          <div className="relative w-full h-full flex flex-col items-center justify-center overflow-y-auto py-12">
            {/* Close Button */}
            <FadeIn delay={0.1}>
              <button
                onClick={toggleMenu}
                className="absolute top-8 right-8 text-white hover:opacity-70 transition-opacity"
                aria-label="Close menu"
              >
                <IoClose size={40} />
              </button>
            </FadeIn>

            {/* Arunachala Line Art */}
            <FadeIn delay={0.2}>
              <div className="mb-10 md:mb-12">
                <Image
                  src="/images/pages/menu/arunachala_lineart.png"
                  alt="Arunachala"
                  width={300}
                  height={100}
                  className="w-56 md:w-72 h-auto"
                />
              </div>
            </FadeIn>

            {/* Menu Links */}
            <Stagger>
              <nav className="flex flex-col items-center gap-5 md:gap-6">
                {sectionLinks.map((link) => (
                  <StaggerItem key={link.name}>
                    <a
                      href={link.href}
                      onClick={toggleMenu}
                      className="afacad-bold text-xl md:text-2xl text-white hover:opacity-70 transition-opacity"
                    >
                      {link.name}
                    </a>
                  </StaggerItem>
                ))}
                <StaggerItem>
                  <Link
                    href={usaLink.href}
                    onClick={toggleMenu}
                    className="afacad-bold text-xl md:text-2xl text-white border-2 border-white px-6 py-2 rounded hover:bg-white hover:text-[#B3B0D1] transition-all"
                  >
                    {usaLink.name}
                  </Link>
                </StaggerItem>
              </nav>
            </Stagger>
          </div>
        </div>
      )}
    </>
  );
}
