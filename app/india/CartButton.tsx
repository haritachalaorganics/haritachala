'use client';

import { FaShoppingCart } from 'react-icons/fa';
import { countCart } from './cartLogic';
import { useCart } from './cartStore';

/** Nav bar cart button: the cart icon, with a count badge once something is in the cart. */
export default function CartButton({ onClick }: { onClick: () => void }) {
  const count = countCart(useCart().items);

  return (
    <button
      type="button"
      onClick={onClick}
      className="relative inline-flex items-center justify-center w-11 h-11 rounded-full hover:opacity-70"
      style={{ color: 'var(--hi-primary)' }}
      aria-label={`Open cart, ${count} item${count === 1 ? '' : 's'}`}
    >
      <FaShoppingCart className="w-6 h-6" aria-hidden="true" />
      {count > 0 && (
        <span
          className="absolute top-0.5 right-0.5 min-w-5 h-5 px-1 rounded-full rubik-regular text-[11px] leading-5 text-center"
          style={{ backgroundColor: 'var(--hi-secondary)', color: 'var(--hi-on-secondary)' }}
        >
          {count}
        </span>
      )}
    </button>
  );
}
