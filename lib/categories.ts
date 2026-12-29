/** The product categories, stored in upper case. The admin lists them in this order. */
export const CATEGORIES = [
  'HERBAL POWDERS',
  'WHOLE DRIED BOTANICALS',
  'FRESH VEGETABLES',
  'FRESH FRUITS',
  'FRESH GREEN BUNCHES/HERBS',
  'TEA COLLECTION',
  'POURNAMI SPECIAL',
  'PREPARED PRODUCTS',
];

/** Names used before the categories were reorganised, and what each one became. */
const RENAMED: Record<string, string> = {
  FRUITS: 'FRESH FRUITS',
  VEGETABLES: 'FRESH VEGETABLES',
  'GREENS BUNCHES': 'FRESH GREEN BUNCHES/HERBS',
  'HERBS FRESH': 'FRESH GREEN BUNCHES/HERBS',
  'WILD FORAGED GREENS': 'FRESH GREEN BUNCHES/HERBS',
};

/** These move from Herbal Powders to Whole Dried Botanicals. */
const WHOLE_DRIED = ['Blue Pea Flowers', 'Dried Hibiscus Flowers', 'Dried Rosella Flowers'];

interface Categorised {
  name: string;
  category?: string;
  categories?: string[];
}

const namesOf = (p: Categorised) =>
  (p.categories?.length ? p.categories : p.category ? [p.category] : []).map((c) => c.trim().toUpperCase());

/**
 * Upgrades a catalogue that was saved with the old category names. It only acts while some product
 * still has an old name: saving anything in the admin stores the upgraded list, and from then on
 * whatever is ticked in the admin is what shows.
 *
 * The legacy `category` field is left as it is, because saved carts identify products by it.
 */
export function upgradeCategories<T extends Categorised>(products: T[]): T[] {
  if (!products.some((p) => namesOf(p).some((c) => c in RENAMED))) return products;

  return products.map((p) => {
    const isWholeDried = WHOLE_DRIED.includes(p.name.trim());
    const categories = namesOf(p).map((c) =>
      isWholeDried && c === 'HERBAL POWDERS' ? 'WHOLE DRIED BOTANICALS' : (RENAMED[c] ?? c)
    );
    return { ...p, categories: [...new Set(categories)] };
  });
}
