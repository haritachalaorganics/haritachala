'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HiMenuAlt3 } from 'react-icons/hi';
import { IoClose } from 'react-icons/io5';
import NavMountainLine from './NavMountainLine';
import FadeIn from './animations/FadeIn';
import Stagger from './animations/Stagger';
import StaggerItem from './animations/StaggerItem';
import styles from '@/app/india/india-theme.module.css';

const sectionLinks = [
  { name: 'About Us', href: '#we-are-haritachala' },
  { name: 'Shop', href: '/india/shop' },
  { name: 'Pournami Sales', href: '#pournami-sales' },
  { name: 'Prana Elixir', href: '#prana-elixir' },
  { name: 'Reasons to Love Us', href: '#reasons-to-love-us' },
];

const usaLink = { name: 'Haritachala Organics USA', href: '/' };

interface IndiaNavBarProps {
  /** Keep the bar on screen while scrolling (the shop pins its filters below it). */
  keepVisible?: boolean;
  /** Extra control shown in the bar at every screen size, e.g. the cart button. */
  action?: React.ReactNode;
}

export default function IndiaNavBar({ keepVisible = false, action }: IndiaNavBarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  // Hide the bar while scrolling down; bring it back as soon as the user scrolls up
  const [isHiddenOnScroll, setIsHiddenOnScroll] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const SHOW_NEAR_TOP = 80; // always visible near the top of the page
    const THRESHOLD = 6;      // ignore tiny scroll jitters
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const delta = y - lastScrollY.current;
      if (y < SHOW_NEAR_TOP) {
        setIsHiddenOnScroll(false);
      } else if (delta > THRESHOLD) {
        setIsHiddenOnScroll(true);
      } else if (delta < -THRESHOLD) {
        setIsHiddenOnScroll(false);
      }
      if (Math.abs(delta) > THRESHOLD || y < SHOW_NEAR_TOP) lastScrollY.current = y;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    lastScrollY.current = window.scrollY;
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isShown = isVisible && (keepVisible || !isHiddenOnScroll || isMenuOpen);

  const pathname = usePathname();
  // "#section" links only work on /india itself; elsewhere they have to go there first
  const linkTo = (href: string) => (href.startsWith('#') && pathname !== '/india' ? `/india${href}` : href);
  const current = (href: string) => (pathname === href ? ('page' as const) : undefined);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      {/* Main Navigation Bar */}
      <nav
        className={`w-full fixed top-0 inset-x-0 z-50 ${styles.nav}`}
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isShown ? 'translateY(0)' : 'translateY(-110%)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          transition: 'opacity 0.6s ease-out, transform 0.35s ease-out',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex justify-between items-center h-16 md:h-20 ${action ? "gap-1 min-[360px]:gap-4" : "gap-4"}`}>
            {/* Logo */}
            <Link
              href={linkTo('#india-home')}
              className={`afacad-italic text-xl sm:text-2xl md:text-2xl lg:text-3xl xl:text-3xl whitespace-nowrap inline-flex items-center gap-2 ${styles.navText}`}
            >
              Haritachala Organics
            </Link>

            {/* One continuous line: logo text ~~~ mountain ~~~ menu */}
            <NavMountainLine />

            {/* Desktop Navigation Links */}
            <div className="hidden xl:flex flex-wrap items-center justify-start gap-x-5 gap-y-2 min-w-0">
              {sectionLinks.map((link) => (
                <Link
                  key={link.name}
                  href={linkTo(link.href)}
                  aria-current={current(link.href)}
                  className={`afacad-bold text-base lg:text-lg whitespace-nowrap pb-0.5 ${styles.navText} ${styles.navLink}`}
                >
                  {link.name}
                </Link>
              ))}

              <Link
                href={usaLink.href}
                className={`afacad-bold text-base lg:text-lg px-4 py-1.5 rounded-full transition-all whitespace-nowrap ${styles.btnPrimary}`}
              >
                {usaLink.name}
              </Link>
            </div>

            <div className="flex items-center gap-1 sm:gap-2">
              {action}

              {/* Mobile/Tablet Menu Button */}
              <button
                onClick={toggleMenu}
                className={`xl:hidden p-2 ${styles.navText}`}
                aria-label="Toggle menu"
              >
                <HiMenuAlt3 className="w-8 h-8" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile/Tablet Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
          {/* Background Overlay */}
          <div
            className={`absolute inset-0 overflow-y-auto ${styles.menu}`}
            onClick={toggleMenu}
          />

          {/* Menu Content */}
          <div className="relative w-full h-full flex flex-col items-center justify-center overflow-y-auto py-12">
            {/* Close Button */}
            <FadeIn delay={0.1}>
              <button
                onClick={toggleMenu}
                className={`absolute top-8 right-8 ${styles.navText}`}
                aria-label="Close menu"
              >
                <IoClose size={40} />
              </button>
            </FadeIn>

            {/* Arunachala Line Art */}
            <FadeIn delay={0.2}>
              <div className="mb-10 md:mb-12">
                {/* Line art recoloured from the theme: the PNG is used as a mask */}
                <div
                  role="img"
                  aria-label="Arunachala"
                  className={`w-56 md:w-72 aspect-[2/1] ${styles.lineArt}`}
                  style={{
                    backgroundColor: 'var(--hi-menu-art)',
                    WebkitMaskImage: 'url(/images/pages/menu/arunachala_lineart.png)',
                    maskImage: 'url(/images/pages/menu/arunachala_lineart.png)',
                  }}
                />
              </div>
            </FadeIn>

            {/* Menu Links */}
            <Stagger>
              <nav className="flex flex-col items-center gap-5 md:gap-6">
                {sectionLinks.map((link) => (
                  <StaggerItem key={link.name}>
                    <Link
                      href={linkTo(link.href)}
                      onClick={toggleMenu}
                      aria-current={current(link.href)}
                      className={`afacad-bold text-xl md:text-2xl ${styles.navText}`}
                    >
                      {link.name}
                    </Link>
                  </StaggerItem>
                ))}
                <StaggerItem>
                  <Link
                    href={usaLink.href}
                    onClick={toggleMenu}
                    className={`afacad-bold text-xl md:text-2xl px-6 py-2 rounded-full transition-all ${styles.btnPrimary}`}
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
