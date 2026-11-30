import { describe, expect, it } from "vitest";
import { gear } from "@/content/gear";
import type { Gear } from "@/content/types";
import { filterGear, getBrands } from "@/lib/gear-directory";

const items: Gear[] = gear.map((g) => ({ ...g, status: "published" }));
const ids = (l: Gear[]) => l.map((g) => g.id);

describe("Gear directory search and filters", () => {
  it("search matches brand as well as name", () => {
    const withBrand = items.map((g) => (g.id === "g4" ? { ...g, brand: "Acme" } : g));
    expect(ids(filterGear(withBrand, { q: "acme" }))).toEqual(["g4"]);
  });
  it("filters by brand and hides brand list when none exist", () => {
    expect(getBrands(items)).toEqual([]);
    const withBrand = items.map((g) => (g.id === "g2" ? { ...g, brand: "Acme" } : g));
    expect(ids(filterGear(withBrand, { brand: "Acme" }))).toEqual(["g2"]);
  });
  it("filters by the PHP 1,500-3,000 range", () => {
    expect(ids(filterGear(items, { price: "1500-3000" }))).toEqual(["g8"]);
  });
  it("puts products without a verified price last on price sorts", () => {
    const list = items.map((g) => (g.id === "g5" ? { ...g, pricePHP: null } : g));
    expect(ids(filterGear(list, { sort: "price-asc" })).at(-1)).toBe("g5");
    expect(ids(filterGear(list, { sort: "price-desc" })).at(-1)).toBe("g5");
  });
  it("Featured sort lists featured items first", () => {
    expect(ids(filterGear(items, {})).slice(0, 4).sort()).toEqual(["g1", "g2", "g3", "g4"]);
  });
});
