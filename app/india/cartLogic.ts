// Pure cart and catalog rules for the India shop (no React, no browser APIs).
import type { OrganicProduct as CatalogProduct, ProductVariant } from '@/lib/products';

export type { ProductVariant };

export type OrganicProduct = Omit<CatalogProduct, 'ingredients'> & {
  ingredients?: string | string[];
};

export interface SelectedVariant extends ProductVariant {
  quantity: number;
}

export interface CartItem {
  id: string;
  name: string;
  category?: string;
  selectedVariants: SelectedVariant[];
}

/** Saved carts are forgotten this long after the last change. */
export const CART_LIFETIME_MS = 30 * 24 * 60 * 60 * 1000;

export function getProductCategories(p: OrganicProduct): string[] {
  if (p.categories && p.categories.length > 0) return p.categories;
  if (p.category) return [p.category];
  return [];
}

const hasCategory = (p: OrganicProduct, test: (category: string) => boolean) =>
  getProductCategories(p).some((c) => test(c.trim().toLowerCase()));

/** Teas have their own section on /india and are not sold through the shop. */
export const isTeaCollection = (p: OrganicProduct) => hasCategory(p, (c) => c === 'tea collection');

export const canBuy = (p: OrganicProduct) =>
  p.stock !== false && !hasCategory(p, (c) => c.includes('pournami'));

export const getProductId = (p: OrganicProduct) => `${p.name}__${p.category || ''}`;

export const variantKey = (v: ProductVariant) => `${v.weight}-${v.price}`;

export const countCart = (items: CartItem[]) =>
  items.reduce((t, item) => t + item.selectedVariants.reduce((s, v) => s + v.quantity, 0), 0);

export const totalCart = (items: CartItem[]) =>
  items.reduce((t, item) => t + item.selectedVariants.reduce((s, v) => s + v.quantity * v.price, 0), 0);

export function addVariant(
  items: CartItem[],
  product: OrganicProduct,
  variant: ProductVariant,
  quantity = 1
): CartItem[] {
  if (!canBuy(product)) return items;

  const id = getProductId(product);
  const key = variantKey(variant);
  const line = { weight: variant.weight, price: variant.price, quantity };
  const existing = items.find((item) => item.id === id);

  if (!existing) {
    return [...items, { id, name: product.name, category: product.category, selectedVariants: [line] }];
  }

  const selectedVariants = existing.selectedVariants.some((v) => variantKey(v) === key)
    ? existing.selectedVariants.map((v) =>
        variantKey(v) === key ? { ...v, quantity: v.quantity + quantity } : v
      )
    : [...existing.selectedVariants, line];

  return items.map((item) => (item.id === id ? { ...item, selectedVariants } : item));
}

export function setVariantQuantity(
  items: CartItem[],
  itemId: string,
  key: string,
  quantity: number
): CartItem[] {
  return items
    .map((item) => {
      if (item.id !== itemId) return item;
      const selectedVariants = item.selectedVariants
        .map((v) => (variantKey(v) === key ? { ...v, quantity } : v))
        .filter((v) => v.quantity > 0);
      return { ...item, selectedVariants };
    })
    .filter((item) => item.selectedVariants.length > 0);
}

/**
 * Checks a saved cart against today's catalog: products that are gone or can no
 * longer be bought are dropped, and changed prices are updated.
 */
export function reconcileCart(
  items: CartItem[],
  products: OrganicProduct[]
): { items: CartItem[]; notices: string[] } {
  const notices: string[] = [];
  const next: CartItem[] = [];

  for (const item of items) {
    // More than one catalog entry can share a name and category.
    const variants = products
      .filter((p) => getProductId(p) === item.id && canBuy(p) && !isTeaCollection(p))
      .flatMap((p) => p.variants || []);

    const kept = new Map<string, SelectedVariant>();
    for (const line of item.selectedVariants) {
      const current =
        variants.find((v) => variantKey(v) === variantKey(line)) ??
        variants.find((v) => v.weight === line.weight);

      if (!current) {
        notices.push(`${item.name} (${line.weight}) is no longer available and was removed.`);
        continue;
      }
      if (current.price !== line.price) {
        notices.push(
          `The price of ${item.name} (${line.weight}) changed from ₹${line.price} to ₹${current.price}.`
        );
      }
      const key = variantKey(current);
      const quantity = line.quantity + (kept.get(key)?.quantity ?? 0);
      kept.set(key, { weight: current.weight, price: current.price, quantity });
    }

    if (kept.size > 0) next.push({ ...item, selectedVariants: Array.from(kept.values()) });
  }

  return { items: notices.length > 0 ? next : items, notices };
}

function isCartItem(value: unknown): value is CartItem {
  const item = value as CartItem;
  return (
    !!item &&
    typeof item.id === 'string' &&
    typeof item.name === 'string' &&
    Array.isArray(item.selectedVariants) &&
    item.selectedVariants.length > 0 &&
    item.selectedVariants.every(
      (v) =>
        !!v &&
        typeof v.weight === 'string' &&
        Number.isFinite(v.price) &&
        Number.isInteger(v.quantity) &&
        v.quantity > 0
    )
  );
}

/** Reads what was saved in the browser. Returns null if it is damaged or too old. */
export function parseStoredCart(
  raw: string | null,
  now: number
): { items: CartItem[]; savedAt: number } | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw);
    if (data?.version !== 1 || !Array.isArray(data.items) || typeof data.savedAt !== 'number') {
      return null;
    }
    if (now - data.savedAt > CART_LIFETIME_MS) return null;
    return { items: data.items.filter(isCartItem), savedAt: data.savedAt };
  } catch {
    return null;
  }
}

export interface OrderDetails {
  customerName: string;
  wantsShipping: boolean;
  shippingAddress: string;
}

export function buildWhatsAppLink(
  items: CartItem[],
  { customerName, wantsShipping, shippingAddress }: OrderDetails
): string {
  const phone = '916369728545';
  const name = customerName.trim();
  const lines = items.flatMap((item) =>
    item.selectedVariants.map(
      (v) => `${item.name} (${v.weight}) × ${v.quantity} = ₹${v.quantity * v.price}`
    )
  );
  const fulfillment =
    wantsShipping && shippingAddress.trim()
      ? `\nFulfillment: Shipping\nShipping Address: ${shippingAddress.trim()}\nNote: Shipping cost will be confirmed and added to the final total.`
      : `\nFulfillment: Pickup at Haritachala, Tiruvannamalai`;
  const msg =
    lines.length > 0
      ? `Hello, my name is ${name}. I would like to place an order for:\n\n${lines
          .map((l, i) => `${i + 1}. ${l}`)
          .join('\n')}\n\nProduct Total: ₹${totalCart(items)}${fulfillment}\n\nPlease confirm availability.`
      : `Hello, my name is ${name}. I would like to place an order.${fulfillment}`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
}
