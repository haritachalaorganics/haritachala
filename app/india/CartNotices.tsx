'use client';

import { FaTimes } from 'react-icons/fa';
import { cartActions, useCart } from './cartStore';
import styles from './india-theme.module.css';

/** Tells the customer when a saved cart no longer matches the catalog. */
export default function CartNotices() {
  const { notices } = useCart();
  if (notices.length === 0) return null;

  return (
    <div
      role="status"
      className={`rounded-xl p-3 flex items-start justify-between gap-3 ${styles.card}`}
      style={{ borderLeft: '3px solid var(--hi-accent)' }}
    >
      <div className="rubik-regular text-sm space-y-1" style={{ color: 'var(--hi-body)' }}>
        <p className="rubik-regular">Your saved cart was updated</p>
        {notices.map((notice) => (
          <p key={notice}>{notice}</p>
        ))}
      </div>
      <button
        type="button"
        onClick={cartActions.dismissNotices}
        className={`flex-shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full ${styles.btnQuiet}`}
        aria-label="Dismiss cart update"
      >
        <FaTimes size={10} aria-hidden="true" />
      </button>
    </div>
  );
}
