'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaShoppingCart, FaTimes } from 'react-icons/fa';
import {
  buildWhatsAppLink,
  countCart,
  getProductCategories,
  getProductId,
  totalCart,
  variantKey,
  type OrganicProduct,
} from './cartLogic';
import { cartActions, useCart, useOrderDetails } from './cartStore';
import CartNotices from './CartNotices';
import styles from './india-theme.module.css';

export const PLACEHOLDER_IMAGE = '/images/pages/india/general_images/product_placeholder.png';

interface CartDrawerProps {
  products: OrganicProduct[];
  onClose: () => void;
  /** Set on pages other than the shop: "Continue shopping" then links there instead of only closing. */
  shopHref?: string;
}

/** Cart and WhatsApp checkout: full screen on phones, a side panel on larger screens. */
export default function CartDrawer({ products, onClose, shopHref }: CartDrawerProps) {
  const { items } = useCart();
  const { customerName, wantsShipping, shippingAddress, shippingAcknowledged } = useOrderDetails();
  const closeRef = useRef<HTMLButtonElement>(null);

  const count = countCart(items);
  const total = totalCart(items);
  const isReady =
    !!customerName.trim() && (!wantsShipping || (!!shippingAddress.trim() && shippingAcknowledged));

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
      opener?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleBuyNow = () => {
    if (!isReady) return;
    window.open(
      buildWhatsAppLink(items, { customerName, wantsShipping, shippingAddress }),
      '_blank',
      'noopener,noreferrer'
    );
    // Order has been handed off to WhatsApp — reset the cart and form
    cartActions.reset();
    onClose();
  };

  const imageFor = (itemId: string) =>
    products.find((p) => getProductId(p) === itemId)?.images?.[0] || PLACEHOLDER_IMAGE;

  // Read from the catalog, not the saved cart, so renamed categories show their current name
  const categoriesFor = (itemId: string) => {
    const product = products.find((p) => getProductId(p) === itemId);
    return product ? getProductCategories(product).join(', ') : '';
  };

  const pillButton = `inline-flex items-center justify-center rubik-regular uppercase tracking-widest text-sm px-8 py-3 rounded-full ${styles.btnPrimary}`;

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Your cart">
      <button
        type="button"
        tabIndex={-1}
        className={`absolute inset-0 cursor-default ${styles.overlayLight}`}
        aria-label="Close cart"
        onClick={onClose}
      />

      <div
        className="absolute inset-y-0 right-0 w-full md:w-[440px] flex flex-col"
        style={{ backgroundColor: 'var(--hi-bg)' }}
      >
        <div
          className="flex-shrink-0 flex items-center justify-between px-5 py-3"
          style={{ backgroundColor: 'var(--hi-surface)', borderBottom: '1px solid var(--hi-border)' }}
        >
          <h2 className={`afacad-regular text-3xl uppercase inline-flex items-center gap-2 ${styles.heading}`}>
            <FaShoppingCart size={22} aria-hidden="true" />
            Your Cart
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className={`inline-flex items-center justify-center w-11 h-11 rounded-full ${styles.btnQuiet}`}
            aria-label="Close cart"
          >
            <FaTimes aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4 space-y-4">
          <CartNotices />

          <p className="rubik-regular text-sm" style={{ color: 'var(--hi-body)' }}>
            Orders can be picked up at Haritachala in Tiruvannamalai, or shipped to your address.
          </p>

          {items.length === 0 ? (
            <div className="text-center py-8">
              <p className="rubik-regular text-base mb-6" style={{ color: 'var(--hi-body)' }}>
                Your cart is empty.
              </p>
              {shopHref ? (
                <Link href={shopHref} onClick={onClose} className={pillButton}>
                  Continue shopping
                </Link>
              ) : (
                <button type="button" onClick={onClose} className={pillButton}>
                  Keep shopping
                </button>
              )}
            </div>
          ) : (
            <>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.id} className={`rounded-xl p-3 ${styles.card}`}>
                    <div className="flex items-center gap-3">
                      <Image
                        src={imageFor(item.id)}
                        alt=""
                        width={56}
                        height={56}
                        className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="rubik-regular text-base" style={{ color: 'var(--hi-heading)' }}>
                          {item.name}
                        </h3>
                        {categoriesFor(item.id) && (
                          <p className="rubik-light text-xs" style={{ color: 'var(--hi-body)' }}>
                            {categoriesFor(item.id)}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => cartActions.remove(item.id)}
                        className={`rubik-regular text-xs uppercase px-3 py-2 rounded ${styles.btnQuiet}`}
                        aria-label={`Remove ${item.name}`}
                      >
                        Remove
                      </button>
                    </div>

                    <div className="mt-3 space-y-2">
                      {item.selectedVariants.map((variant) => {
                        const key = variantKey(variant);
                        return (
                          <div key={key} className="flex items-center justify-between gap-3">
                            <span className="rubik-regular text-sm" style={{ color: 'var(--hi-body)' }}>
                              {variant.weight} • ₹{variant.price}
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => cartActions.setQuantity(item.id, key, variant.quantity - 1)}
                                className={`rubik-regular w-9 h-9 rounded-full text-base ${styles.btnQuiet}`}
                                aria-label={`Decrease ${variant.weight} quantity for ${item.name}`}
                              >
                                −
                              </button>
                              <span className="rubik-regular text-sm min-w-6 text-center" style={{ color: 'var(--hi-body)' }}>
                                {variant.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => cartActions.setQuantity(item.id, key, variant.quantity + 1)}
                                className={`rubik-regular w-9 h-9 rounded-full text-base ${styles.btnQuiet}`}
                                aria-label={`Increase ${variant.weight} quantity for ${item.name}`}
                              >
                                +
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </li>
                ))}
              </ul>

              <div>
                <p className="rubik-regular text-base" style={{ color: 'var(--hi-heading)' }}>
                  Total Items: {count}
                </p>
                <p className="rubik-regular text-base" style={{ color: 'var(--hi-heading)' }}>
                  Product Total: ₹{total}
                </p>
              </div>

              <div className={`rounded-xl p-4 space-y-4 ${styles.cardAlt}`}>
                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={wantsShipping}
                    onChange={(e) =>
                      cartActions.setDetails(
                        e.target.checked
                          ? { wantsShipping: true }
                          : { wantsShipping: false, shippingAddress: '', shippingAcknowledged: false }
                      )
                    }
                    className={`w-4 h-4 cursor-pointer ${styles.checkbox}`}
                  />
                  <span className="rubik-regular text-sm" style={{ color: 'var(--hi-body)' }}>
                    Ship to me
                  </span>
                </label>

                {wantsShipping && (
                  <div className="space-y-3">
                    <div>
                      <label
                        htmlFor="shipping-address"
                        className="rubik-regular text-sm mb-1 block"
                        style={{ color: 'var(--hi-body)' }}
                      >
                        Shipping Address (required)
                      </label>
                      <textarea
                        id="shipping-address"
                        rows={3}
                        value={shippingAddress}
                        onChange={(e) => cartActions.setDetails({ shippingAddress: e.target.value })}
                        className={`w-full rounded-lg px-3 py-2 rubik-regular text-base resize-none ${styles.field}`}
                        placeholder="Street, city, state, PIN code"
                      />
                    </div>

                    <label className="flex items-start gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={shippingAcknowledged}
                        onChange={(e) => cartActions.setDetails({ shippingAcknowledged: e.target.checked })}
                        className={`mt-0.5 w-4 h-4 cursor-pointer flex-shrink-0 ${styles.checkbox}`}
                      />
                      <span className="rubik-light text-xs leading-relaxed" style={{ color: 'var(--hi-body)' }}>
                        I understand that shipping costs vary by destination and will be confirmed separately before
                        fulfillment. The shipping charge will be added to my product total.
                      </span>
                    </label>
                  </div>
                )}
              </div>

              <div className="pb-2">
                <label
                  htmlFor="customer-name"
                  className="rubik-regular text-sm mb-2 block"
                  style={{ color: 'var(--hi-body)' }}
                >
                  Your Name (required)
                </label>
                <input
                  id="customer-name"
                  type="text"
                  autoComplete="name"
                  value={customerName}
                  onChange={(e) => cartActions.setDetails({ customerName: e.target.value })}
                  className={`w-full rounded-lg px-3 py-2 rubik-regular text-base ${styles.field}`}
                  placeholder="Enter your full name"
                />
                <button
                  type="button"
                  onClick={handleBuyNow}
                  disabled={!isReady}
                  className={`mt-3 w-full inline-flex items-center justify-center gap-2 rubik-regular uppercase tracking-wide text-base px-5 py-3 rounded-full disabled:opacity-50 disabled:cursor-not-allowed ${styles.btnPrimary}`}
                >
                  <FaShoppingCart aria-hidden="true" />
                  Buy Now
                </button>
                {shopHref && (
                  <Link
                    href={shopHref}
                    onClick={onClose}
                    className={`mt-3 w-full inline-flex items-center justify-center rubik-regular uppercase tracking-widest text-sm px-5 py-3 rounded-full ${styles.btnOutline}`}
                  >
                    Continue shopping
                  </Link>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
