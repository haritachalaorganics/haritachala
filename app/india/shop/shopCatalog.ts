// Which products the shop shows, and the category tabs built from them.
import { CATEGORIES } from '@/lib/categories';
import { getProductCategories, type OrganicProduct } from '../cartLogic';

export const ALL = 'all';
export const BEST = 'best-sellers';

export interface ShopEntry {
  product: OrganicProduct;
  key: string;
}

export interface ShopTab {
  id: string;
  label: string;
  count: number;
}

export const toSlug = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const toTitleCase = (value: string) =>
  value.trim().toLowerCase().replace(/(^|[\s/(-])([a-z])/g, (_, before, letter) => before + letter.toUpperCase());

const categoriesOf = (p: OrganicProduct) => {
  const cats = getProductCategories(p).map((c) => c.trim()).filter(Boolean);
  return cats.length > 0 ? cats : ['Uncategorized'];
};

export const isInTab = (p: OrganicProduct, tabId: string) => {
  if (tabId === ALL) return true;
  if (tabId === BEST) return !!p.bestSeller;
  return categoriesOf(p).some((c) => toSlug(c) === tabId);
};

// Prepared products stay first; the rest follow the order of the category list.
const MENU_ORDER = ['PREPARED PRODUCTS', ...CATEGORIES.filter((c) => c !== 'PREPARED PRODUCTS')].map(toSlug);
const menuRank = (id: string) => (MENU_ORDER.includes(id) ? MENU_ORDER.indexOf(id) : MENU_ORDER.length);

/** One tab for each category that has products, in menu order. */
export function buildTabs(entries: ShopEntry[]): ShopTab[] {
  const categories = new Map<string, ShopTab>();
  entries.forEach(({ product }) => {
    new Set(categoriesOf(product)).forEach((name) => {
      const id = toSlug(name);
      const tab = categories.get(id) ?? { id, label: toTitleCase(name), count: 0 };
      tab.count += 1;
      categories.set(id, tab);
    });
  });

  const sorted = Array.from(categories.values()).sort((a, b) => menuRank(a.id) - menuRank(b.id));
  const bestCount = entries.filter((e) => e.product.bestSeller).length;

  return [
    { id: ALL, label: 'All', count: entries.length },
    ...(bestCount > 0 ? [{ id: BEST, label: 'Best Sellers', count: bestCount }] : []),
    ...sorted,
  ];
}

/** Keeps each category together in the "All" view, in tab order. */
export function sortByCategory(entries: ShopEntry[], tabs: ShopTab[]): ShopEntry[] {
  const order = new Map(tabs.map((t, i) => [t.id, i]));
  const rank = (p: OrganicProduct) => order.get(toSlug(categoriesOf(p)[0])) ?? tabs.length;
  return [...entries].sort((a, b) => rank(a.product) - rank(b.product));
}

export function matchesSearch(p: OrganicProduct, search: string): boolean {
  const query = search.trim().toLowerCase();
  if (!query) return true;
  const variantText = (p.variants || []).map((v) => `${v.weight} ${v.price}`).join(' ');
  const ingredients = Array.isArray(p.ingredients) ? p.ingredients.join(' ') : p.ingredients;
  return [p.name, p.tamil, p.telugu, ...getProductCategories(p), ingredients, p.description, variantText]
    .some((text) => text?.toLowerCase().includes(query));
}
