'use client';

import { FaShoppingCart } from 'react-icons/fa';
import { countCart } from './cartLogic';
import { useCart } from './cartStore';
import styles from './india-theme.module.css';

/** Nav bar cart button: icon with a badge on phones, "Cart (n)" on wider screens. */
export default function CartButton({ onClick }: { onClick: () => void }) {
  const count = countCart(useCart().items);

  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative inline-flex items-center gap-2 h-11 min-w-11 justify-center sm:px-4 rounded-full rubik-regular uppercase tracking-widest text-sm ${styles.btnOutline}`}
      aria-label={`Open cart, ${count} item${count === 1 ? '' : 's'}`}
    >
      <FaShoppingCart aria-hidden="true" />
      <span className="hidden sm:inline">Cart ({count})</span>
      {count > 0 && (
        <span
          className="sm:hidden absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full rubik-medium text-[11px] leading-5 text-center"
          style={{ backgroundColor: 'var(--hi-secondary)', color: 'var(--hi-on-secondary)' }}
        >
          {count}
        </span>
      )}
    </button>
  );
}
