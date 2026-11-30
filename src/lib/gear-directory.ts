import type { BudgetTier, Gear } from "@/content/types";
import { priceRanges } from "@/content/gear-config";
import { fitsBudget, hasVerifiedPrice } from "@/lib/product-data";

export type GearSort = "featured" | "price-asc" | "price-desc" | "newest";
export interface GearFilters {
  q?: string | undefined;
  category?: string | undefined;
  brand?: string | undefined;
  price?: BudgetTier | undefined;
  sort?: GearSort | undefined;
}

export const getBrands = (items: Gear[]) =>
  [...new Set(items.map((g) => g.brand?.trim()).filter((b): b is string => Boolean(b)))].sort((a, b) => a.localeCompare(b));

/** Search matches name, description and brand; unverified prices sort last for price sorts. */
export function filterGear(items: Gear[], f: GearFilters): Gear[] {
  const q = (f.q ?? "").trim().toLowerCase();
  const range = f.price && f.price !== "any" ? priceRanges.find((r) => r.id === f.price) : undefined;
  const list = items.filter(
    (g) =>
      (!f.category || g.category === f.category) &&
      (!f.brand || g.brand?.trim() === f.brand) &&
      (!range || fitsBudget(g, range)) &&
      (!q || `${g.name} ${g.description} ${g.brand ?? ""}`.toLowerCase().includes(q)),
  );
  const sort = f.sort ?? "featured";
  return list
    .map((g, i) => ({ g, i }))
    .sort((a, b) => {
      if (sort === "price-asc" || sort === "price-desc") {
        const va = hasVerifiedPrice(a.g), vb = hasVerifiedPrice(b.g);
        if (va !== vb) return va ? -1 : 1;
        if (va && vb) return sort === "price-asc" ? a.g.pricePHP! - b.g.pricePHP! : b.g.pricePHP! - a.g.pricePHP!;
        return a.i - b.i;
      }
      if (sort === "newest") return b.g.createdAt.localeCompare(a.g.createdAt) || a.i - b.i;
      return Number(b.g.featured) - Number(a.g.featured) || a.i - b.i;
    })
    .map((x) => x.g);
}
