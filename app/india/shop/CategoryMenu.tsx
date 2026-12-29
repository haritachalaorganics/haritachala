'use client';

import { useEffect, useRef, useState } from 'react';
import { FaCheck, FaChevronDown } from 'react-icons/fa';
import { ALL, type ShopTab } from './shopCatalog';
import styles from '../india-theme.module.css';

interface CategoryMenuProps {
  tabs: ShopTab[];
  activeTab: ShopTab;
  onPick: (id: string) => void;
}

/** One button showing the current category; opens a list of all of them. */
export default function CategoryMenu({ tabs, activeTab, onPick }: CategoryMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // If the list runs off the screen, scroll up by up to the point where the bar sticks
  useEffect(() => {
    const bar = rootRef.current?.parentElement;
    const panel = panelRef.current;
    if (!isOpen || !bar || !panel) return;
    const overflow = panel.getBoundingClientRect().bottom - window.innerHeight;
    const room = bar.getBoundingClientRect().top - (parseFloat(window.getComputedStyle(bar).top) || 0);
    const distance = Math.min(overflow, room);
    if (distance > 0) window.scrollBy({ top: distance, behavior: 'smooth' });
  }, [isOpen]);

  // Close on a tap outside the menu, or on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const pick = (id: string) => {
    setIsOpen(false);
    toggleRef.current?.focus({ preventScroll: true });
    onPick(id);
  };

  return (
    <div ref={rootRef} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <p id="shop-category-label" className={`rubik-regular text-base md:text-lg mb-2 ${styles.heading}`}>
        Select a Category
      </p>
      <button
        id="shop-category-toggle"
        aria-labelledby="shop-category-label shop-category-toggle"
        ref={toggleRef}
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-expanded={isOpen}
        aria-controls="shop-category-menu"
        className={`w-full md:w-96 h-12 pl-5 pr-4 rounded-xl flex items-center justify-between gap-3 rubik-regular text-base ${styles.field}`}
      >
        <span className="truncate">{activeTab.id === ALL ? 'All categories' : activeTab.label}</span>
        <FaChevronDown
          size={14}
          aria-hidden="true"
          className={`flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Floats over the products, so opening it doesn't shift the page */}
      <div ref={panelRef} id="shop-category-menu" hidden={!isOpen} className="absolute left-4 right-4 sm:left-6 sm:right-6 md:right-auto md:w-96 lg:left-8 top-full -mt-1">
        <ul
          aria-label="Shop categories"
          className={`flex flex-col gap-1 p-2 rounded-xl overflow-y-auto overscroll-contain max-h-[calc(100dvh-12rem)] ${styles.card}`}
        >
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab.id;
            return (
              <li key={tab.id}>
                <button
                  type="button"
                  onClick={() => pick(tab.id)}
                  aria-pressed={isActive}
                  className={`w-full min-h-11 px-4 py-2 rounded-lg flex items-center gap-3 text-left rubik-regular text-base ${
                    isActive ? styles.btnPrimary : styles.menuOption
                  }`}
                >
                  <span className="flex-1">{tab.id === ALL ? 'All categories' : tab.label}</span>
                  {isActive && <FaCheck size={12} aria-hidden="true" />}
                  <span className="text-sm opacity-75">{tab.count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
