'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  canBuy,
  getProductCategories,
  variantKey,
  type CartItem,
  type OrganicProduct,
} from '../cartLogic';
import { cartActions } from '../cartStore';
import { PLACEHOLDER_IMAGE } from '../CartDrawer';
import { toTitleCase } from './shopCatalog';
import styles from '../india-theme.module.css';

interface ShopCardProps {
  product: OrganicProduct;
  cartItem?: CartItem;
  onAdded: (label: string) => void;
}

export default function ShopCard({ product, cartItem, onAdded }: ShopCardProps) {
  const variants = product.variants || [];
  // Start on the smallest price, so the first tap is the small pack
  const [selected, setSelected] = useState(() =>
    variants.reduce((best, v, i) => (v.price < variants[best].price ? i : best), 0)
  );
  const [quantity, setQuantity] = useState(1);
  const [hasImageError, setHasImageError] = useState(false);

  const variant = variants[selected] ?? variants[0];
  const isUnavailable = !canBuy(product) || !variants.length;
  const quantityOf = (key: string) =>
    cartItem?.selectedVariants.find((v) => variantKey(v) === key)?.quantity ?? 0;
  const inCart = variant ? quantityOf(variantKey(variant)) : 0;

  const image = (!hasImageError && product.images?.[0]) || PLACEHOLDER_IMAGE;
  const ingredients = Array.isArray(product.ingredients)
    ? product.ingredients.join(', ')
    : product.ingredients;
  // Very long one-word names (e.g. Hanumanthaphalam) need smaller type to stay whole on phones
  const hasLongWord = product.name.split(/\s+/).some((word) => word.length > 14);
  const nameSize = hasLongWord ? 'text-[15px] min-[390px]:text-base md:text-xl' : 'text-lg md:text-2xl';
  const label = variant ? `${product.name} (${variant.weight})` : product.name;

  const selectSize = (index: number) => {
    setSelected(index);
    setQuantity(1); // a count chosen for one pack size should not carry over to another
  };

  const add = () => {
    if (!variant) return;
    cartActions.add(product, variant, quantity);
    onAdded(`${quantity} × ${label}`);
    setQuantity(1);
  };

  const fieldLabel = 'rubik-regular text-[11px] md:text-xs uppercase tracking-wide';
  const stepButton = 'rubik-regular w-10 md:w-12 h-full text-xl disabled:opacity-30 disabled:cursor-not-allowed';

  return (
    <article className={`flex flex-col rounded-xl overflow-hidden ${styles.card}`}>
      <div className="relative w-full aspect-square bg-[var(--hi-image-placeholder)]">
        <Image
          src={image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 300px"
          onError={() => setHasImageError(true)}
        />
        {product.bestSeller && (
          <span
            className="absolute top-2 left-2 rubik-regular text-[10px] md:text-xs uppercase tracking-wide px-2 py-0.5 rounded-full"
            style={{ backgroundColor: 'var(--hi-badge-in-bg)', color: 'var(--hi-badge-in-text)' }}
          >
            Best seller
          </span>
        )}
      </div>

      <div className="flex flex-col gap-4 px-3 py-4 sm:p-4 md:p-5 flex-1">
        <div>
          <h2 className={`afacad-regular ${nameSize} leading-tight break-words ${styles.heading}`}>
            {product.name}
          </h2>
          <p className="rubik-light text-xs mt-1.5" style={{ color: 'var(--hi-body)' }}>
            {getProductCategories(product).map(toTitleCase).join(', ')}
          </p>
        </div>

        {ingredients && (
          <p className="rubik-light text-xs break-words" style={{ color: 'var(--hi-body)' }}>
            <span className="rubik-regular">Ingredients: </span>
            {ingredients}
          </p>
        )}

        {/* Sits at the bottom of the card, and is the same height below the price on every card,
            so prices line up across a row whatever the name or ingredients above */}
        <div className="mt-auto flex flex-col gap-3">
          {variants.length > 0 && (
            <div>
              <p className={`${fieldLabel} mb-2`} style={{ color: 'var(--hi-body)' }}>
                Pack size
              </p>
              <div className="flex flex-wrap gap-2" role="group" aria-label={`Pack size for ${product.name}`}>
                {variants.map((v, i) => {
                  const isSelected = i === selected;
                  const sizeInCart = quantityOf(variantKey(v));
                  return (
                    <button
                      key={`${variantKey(v)}-${i}`}
                      type="button"
                      onClick={() => selectSize(i)}
                      aria-pressed={isSelected}
                      className="rubik-regular text-xs md:text-sm h-8 px-2.5 rounded-lg border"
                      style={{
                        borderColor: isSelected ? 'var(--hi-primary)' : 'var(--hi-border-strong)',
                        backgroundColor: isSelected ? 'var(--hi-badge-in-bg)' : 'var(--hi-surface)',
                        color: isSelected ? 'var(--hi-primary)' : 'var(--hi-body)',
                      }}
                    >
                      {v.weight}
                      {!isSelected && sizeInCart > 0 && <span className="rubik-regular"> · {sizeInCart}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {variant && (
            <p className="rubik-regular text-base" style={{ color: 'var(--hi-heading)' }}>
              ₹{variant.price}
              <span className="rubik-light text-xs" style={{ color: 'var(--hi-body)' }}>
                {' '}
                · {variant.weight}
              </span>
            </p>
          )}

          {/* An unavailable product keeps the same height: its pill lies over the hidden controls */}
          <div className="grid">
            <div className={`col-start-1 row-start-1 flex flex-col gap-3 ${isUnavailable ? 'invisible' : ''}`}>
              <div>
                <p className={`${fieldLabel} mb-2`} style={{ color: 'var(--hi-body)' }}>
                  Quantity
                </p>
                <div
                  role="group"
                  aria-label={`Quantity of ${label}`}
                  className="flex items-center justify-between h-11 rounded-lg border"
                  style={{ borderColor: 'var(--hi-border-strong)', backgroundColor: 'var(--hi-surface)', color: 'var(--hi-heading)' }}
                >
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity === 1}
                    className={stepButton}
                    style={{ borderRight: '1px solid var(--hi-border)' }}
                    aria-label={`Decrease quantity of ${label}`}
                  >
                    −
                  </button>
                  <span className="rubik-regular text-base" aria-live="polite">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                    disabled={quantity === 99}
                    className={stepButton}
                    style={{ borderLeft: '1px solid var(--hi-border)' }}
                    aria-label={`Increase quantity of ${label}`}
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={add}
                className={`w-full h-11 rubik-regular uppercase tracking-wide text-xs md:text-sm rounded-full ${styles.btnPrimary}`}
                aria-label={`Add ${label} to cart`}
              >
                Add to cart
              </button>

              {/* Always takes its line, so the buttons don't jump when something is added */}
              <p className="rubik-regular text-xs text-center h-4" style={{ color: 'var(--hi-primary)' }}>
                {inCart > 0 && `✓ ${inCart} in your cart`}
              </p>
            </div>
            {isUnavailable && (
              <span
                className={`col-start-1 row-start-1 self-end flex w-full min-h-11 items-center justify-center text-center rubik-regular uppercase tracking-wide text-[11px] md:text-sm px-2 rounded-full ${styles.btnDisabled}`}
              >
                {product.stock === false ? 'Out of Stock' : 'Not Available in Cart'}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
