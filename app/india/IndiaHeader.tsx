'use client';

import { useCallback, useEffect, useState } from 'react';
import { FaShoppingCart } from 'react-icons/fa';
import IndiaNavBar from '@/components/IndiaNavBar';
import CartButton from './CartButton';
import CartDrawer from './CartDrawer';
import { countCart, type OrganicProduct } from './cartLogic';
import { cartActions, useCart } from './cartStore';
import styles from './india-theme.module.css';

/** The /india nav bar and everything that opens the cart on that page. */
export default function IndiaHeader({ products }: { products: OrganicProduct[] }) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const totalCartItems = countCart(useCart().items);

  useEffect(() => cartActions.reconcile(products), [products]);

  // The floating cart button stays hidden while the hero is on screen
  const [isPastHero, setIsPastHero] = useState(false);
  useEffect(() => {
    const hero = document.getElementById('india-home');
    if (!hero) return;
    const obs = new IntersectionObserver(
      ([e]) => setIsPastHero(!e.isIntersecting),
      { rootMargin: '-80px 0px 0px 0px' } // the fixed nav bar covers the top 80px
    );
    obs.observe(hero);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <div className="absolute top-0 left-0 right-0 z-30">
        <IndiaNavBar action={<CartButton onClick={openCart} />} />
      </div>

      {/* Floating cart button: the nav bar hides while scrolling down */}
      <button
        type="button"
        onClick={openCart}
        className={`fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-5 py-3 rounded-full rubik-bold uppercase tracking-wide text-sm md:text-base transition-all duration-300 hover:scale-105 active:scale-95 ${styles.btnPrimary} ${isPastHero ? '' : 'invisible opacity-0'}`}
        aria-label="Open cart"
      >
        <FaShoppingCart aria-hidden="true" />
        Cart ({totalCartItems})
      </button>

      {isCartOpen && <CartDrawer products={products} onClose={closeCart} shopHref="/india/shop" />}
    </>
  );
}
