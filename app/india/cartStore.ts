'use client';

// The India cart lives outside any page, so it survives moving between /india and
// /india/shop, and is saved in the browser so it survives reloads and return visits.
import { useSyncExternalStore } from 'react';
import {
  addVariant,
  parseStoredCart,
  reconcileCart,
  setVariantQuantity,
  type CartItem,
  type OrderDetails,
  type OrganicProduct,
  type ProductVariant,
} from './cartLogic';

const STORAGE_KEY = 'ho-india-cart';

interface CartState {
  items: CartItem[];
  savedAt: number;
  /** Things that changed in a saved cart, to tell the customer about. */
  notices: string[];
}

const EMPTY_CART: CartState = { items: [], savedAt: 0, notices: [] };

// Name and address are kept in memory only: they are never written to the browser.
const EMPTY_DETAILS: OrderDetails & { shippingAcknowledged: boolean } = {
  customerName: '',
  wantsShipping: false,
  shippingAddress: '',
  shippingAcknowledged: false,
};

let cart: CartState | null = null;
let details = EMPTY_DETAILS;
let isListeningToOtherTabs = false;
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((listener) => listener());

function read(): CartState {
  try {
    const saved = parseStoredCart(window.localStorage.getItem(STORAGE_KEY), Date.now());
    return saved ? { ...saved, notices: [] } : EMPTY_CART;
  } catch {
    return EMPTY_CART; // storage blocked: the cart still works until the tab closes
  }
}

function write(items: CartItem[], savedAt: number) {
  try {
    if (items.length === 0) window.localStorage.removeItem(STORAGE_KEY);
    else window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, savedAt, items }));
  } catch {
    // storage full or blocked
  }
}

const getCart = () => (cart ??= read());

function setItems(items: CartItem[]) {
  const savedAt = Date.now();
  cart = { ...getCart(), items, savedAt };
  write(items, savedAt);
  emit();
}

function onStorage(event: StorageEvent) {
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  cart = { ...read(), notices: getCart().notices };
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!isListeningToOtherTabs) {
    window.addEventListener('storage', onStorage);
    isListeningToOtherTabs = true;
  }
  return () => {
    listeners.delete(listener);
  };
}

export const cartActions = {
  add(product: OrganicProduct, variant: ProductVariant, quantity: number) {
    setItems(addVariant(getCart().items, product, variant, quantity));
  },
  setQuantity(itemId: string, key: string, quantity: number) {
    setItems(setVariantQuantity(getCart().items, itemId, key, quantity));
  },
  remove(itemId: string) {
    setItems(getCart().items.filter((item) => item.id !== itemId));
  },
  /** Call with the current catalog when a shop page opens. */
  reconcile(products: OrganicProduct[]) {
    const current = getCart();
    const { items, notices } = reconcileCart(current.items, products);
    if (notices.length === 0) return;
    cart = { ...current, items, notices };
    write(items, current.savedAt);
    emit();
  },
  dismissNotices() {
    cart = { ...getCart(), notices: [] };
    emit();
  },
  /** After the order has been handed to WhatsApp. */
  reset() {
    details = EMPTY_DETAILS;
    cart = EMPTY_CART;
    write([], 0);
    emit();
  },
  setDetails(patch: Partial<typeof EMPTY_DETAILS>) {
    details = { ...details, ...patch };
    emit();
  },
};

export function useCart() {
  return useSyncExternalStore(subscribe, getCart, () => EMPTY_CART);
}

export function useOrderDetails() {
  return useSyncExternalStore(subscribe, () => details, () => EMPTY_DETAILS);
}
