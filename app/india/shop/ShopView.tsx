'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { FaShoppingCart, FaTimes } from 'react-icons/fa';
import { IoSearch } from 'react-icons/io5';
import IndiaNavBar from '@/components/IndiaNavBar';
import { countCart, getProductId, isTeaCollection, totalCart, type OrganicProduct } from '../cartLogic';
import { cartActions, useCart } from '../cartStore';
import CartDrawer from '../CartDrawer';
import CartNotices from '../CartNotices';
import ShopCard from './ShopCard';
import { ALL, buildTabs, isInTab, matchesSearch, sortByCategory } from './shopCatalog';
import styles from '../india-theme.module.css';

export default function ShopView({ products }: { products: OrganicProduct[] }) {
  const requestedTab = useSearchParams().get('cat') ?? ALL;
  const [search, setSearch] = useState('');
  const [inStockOnly, setInStockOnly] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showHowToOrder, setShowHowToOrder] = useState(true);
  const [added, setAdded] = useState('');
  const { items } = useCart();

  const resultsStartRef = useRef<HTMLDivElement>(null);
  const tabBarRef = useRef<HTMLDivElement>(null);
  const tabRowRef = useRef<HTMLDivElement>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  useEffect(() => cartActions.reconcile(products), [products]);
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const entries = useMemo(
    () =>
      products
        .map((product, i) => ({ product, key: `${getProductId(product)}-${i}` }))
        .filter(({ product }) => !isTeaCollection(product) && (!inStockOnly || product.stock !== false)),
    [products, inStockOnly]
  );
  const tabs = useMemo(() => buildTabs(entries), [entries]);
  const activeTab = tabs.find((t) => t.id === requestedTab) ?? tabs[0];
  const visible = useMemo(
    () =>
      sortByCategory(entries, tabs).filter(
        ({ product }) => isInTab(product, activeTab.id) && matchesSearch(product, search)
      ),
    [entries, tabs, activeTab.id, search]
  );

  // On phones the tabs scroll sideways: keep the chosen one in view
  useEffect(() => {
    const row = tabRowRef.current;
    const tab = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!row || !tab) return;
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2 });
  }, [activeTab.id]);

  const pickTab = (id: string) => {
    // pushState keeps the filter in the address bar (shareable, back button works)
    window.history.pushState(null, '', id === ALL ? '/india/shop' : `/india/shop?cat=${id}`);
    const start = resultsStartRef.current;
    const bar = tabBarRef.current;
    if (!start || !bar) return;
    const offset = parseFloat(window.getComputedStyle(bar).top) || 0;
    const distance = start.getBoundingClientRect().top - offset;
    if (distance < 0) window.scrollBy({ top: distance });
  };

  const handleAdded = useCallback((label: string) => {
    setAdded(label);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setAdded(''), 1800);
  }, []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const count = countCart(items);
  const itemsById = useMemo(() => new Map(items.map((item) => [item.id, item])), [items]);

  return (
    <>
      <IndiaNavBar
        keepVisible
        action={
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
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
        }
      />

      <main className="pt-16 md:pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 md:pt-8 pb-4">
          <Link href="/india" className={`rubik-regular text-sm inline-block py-2 underline ${styles.link}`}>
            ← Back to India page
          </Link>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mt-2">
            <div>
              <p className={`${styles.eyebrowType} mb-2 ${styles.eyebrow}`}>Shop the Harvest</p>
              <h1 className={`afacad-regular text-3xl md:text-5xl uppercase leading-none ${styles.heading}`}>
                Products Available in India
              </h1>
            </div>
            <div className="relative w-full md:w-96 flex-shrink-0">
              <IoSearch
                className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5"
                style={{ color: 'var(--hi-primary)' }}
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products, e.g. amla, mango"
                aria-label="Search products"
                className={`w-full h-12 pl-11 pr-4 rounded-full rubik-regular text-base ${styles.field}`}
              />
            </div>
          </div>

          {showHowToOrder && (
            <div
              className={`mt-4 rounded-xl p-3 flex items-start justify-between gap-3 ${styles.card}`}
              style={{ borderLeft: '3px solid var(--hi-accent)' }}
            >
              <p className="rubik-light text-sm leading-relaxed" style={{ color: 'var(--hi-body)' }}>
                <strong className="rubik-medium">How to Order:</strong> Add any products you want, then open your{' '}
                <strong className="rubik-medium">Cart</strong> to review your order and send it via WhatsApp. We ship
                across India, or you can pick up at Haritachala.
              </p>
              <button
                type="button"
                onClick={() => setShowHowToOrder(false)}
                className={`flex-shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full ${styles.btnQuiet}`}
                aria-label="Dismiss how to order tip"
              >
                <FaTimes size={10} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <div ref={resultsStartRef} />

        <div
          ref={tabBarRef}
          className="sticky top-16 md:top-20 z-20"
          style={{ backgroundColor: 'var(--hi-bg)', borderBottom: '1px solid var(--hi-border)' }}
        >
          <div
            ref={tabRowRef}
            role="group"
            aria-label="Filter by category"
            className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex gap-2 overflow-x-auto md:flex-wrap"
            style={{ scrollbarWidth: 'none' }}
          >
            {tabs.map((tab) => {
              const isActive = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => pickTab(tab.id)}
                  aria-pressed={isActive}
                  className={`flex-shrink-0 h-10 px-4 rounded-full rubik-regular text-sm whitespace-nowrap ${
                    isActive ? styles.btnPrimary : styles.btnQuiet
                  }`}
                  style={isActive ? undefined : { backgroundColor: 'var(--hi-surface)' }}
                >
                  {tab.label} <span className="text-xs opacity-75">{tab.count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-28 md:pb-16">
          <div className="flex items-center justify-between gap-3 mb-3">
            <p className="rubik-regular text-sm" style={{ color: 'var(--hi-body)' }} aria-live="polite">
              {visible.length} {visible.length === 1 ? 'product' : 'products'} ·{' '}
              {activeTab.id === ALL ? 'All categories' : activeTab.label}
            </p>
            <button
              type="button"
              onClick={() => setInStockOnly((previous) => !previous)}
              aria-pressed={inStockOnly}
              className="inline-flex flex-shrink-0 items-center gap-1.5 h-9 px-3 rounded-full rubik-regular text-xs border"
              style={{
                borderColor: inStockOnly ? 'var(--hi-primary)' : 'var(--hi-border-strong)',
                backgroundColor: inStockOnly ? 'var(--hi-primary)' : 'transparent',
                color: inStockOnly ? 'var(--hi-on-primary)' : 'var(--hi-body)',
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: inStockOnly ? 'var(--hi-toggle-dot-on)' : 'var(--hi-toggle-dot-off)' }}
              />
              In Stock Only
            </button>
          </div>

          <div className="mb-3 empty:hidden">
            <CartNotices />
          </div>

          {visible.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
              {visible.map(({ product, key }) => (
                <ShopCard
                  key={key}
                  product={product}
                  cartItem={itemsById.get(getProductId(product))}
                  onAdded={handleAdded}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="rubik-regular text-base mb-4" style={{ color: 'var(--hi-body)' }}>
                No products found{search.trim() ? ` for “${search.trim()}”` : ''}
                {activeTab.id !== ALL ? ` in ${activeTab.label}` : ''}.
              </p>
              {activeTab.id !== ALL && (
                <button
                  type="button"
                  onClick={() => pickTab(ALL)}
                  className={`rubik-regular uppercase tracking-widest text-sm px-6 py-3 rounded-full ${styles.btnOutline}`}
                >
                  Look in all categories
                </button>
              )}
            </div>
          )}
        </div>
      </main>

      {added && (
        <div
          role="status"
          className="fixed z-[55] left-1/2 -translate-x-1/2 bottom-24 md:bottom-8 max-w-[90vw] truncate rubik-regular text-sm px-4 py-2.5 rounded-full"
          style={{ backgroundColor: 'var(--hi-heading)', color: 'var(--hi-on-primary)' }}
        >
          Added: {added}
        </div>
      )}

      {count > 0 && (
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className={`md:hidden fixed z-40 left-4 right-4 bottom-4 h-14 px-5 rounded-full flex items-center justify-between rubik-bold uppercase tracking-wide text-sm ${styles.btnPrimary}`}
        >
          <span className="inline-flex items-center gap-2">
            <FaShoppingCart aria-hidden="true" />
            View cart · {count} {count === 1 ? 'item' : 'items'}
          </span>
          <span>₹{totalCart(items)}</span>
        </button>
      )}

      {isCartOpen && <CartDrawer products={products} onClose={closeCart} />}
    </>
  );
}
