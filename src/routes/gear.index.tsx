import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { visibleGear, categoryLabels } from "@/content/gear";
import { ANY_BUDGET_LABEL, priceRanges } from "@/content/gear-config";
import type { BudgetTier, GearCategory } from "@/content/types";
import { PageIntro } from "@/components/site/layout";
import { Disclosure, EmptyState, GearCard } from "@/components/site/cards";
import { pageMeta } from "@/lib/seo";
import { filterGear, getBrands, type GearFilters, type GearSort } from "@/lib/gear-directory";
import { Button } from "@/components/ui/button";

const pick = <T extends string>(v: unknown, allowed: readonly T[]) => (allowed.includes(v as T) ? (v as T) : undefined);
const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);

export const Route = createFileRoute("/gear/")({
  validateSearch: (s: Record<string, unknown>): GearFilters => ({
    q: str(s["q"]),
    category: pick(s["category"], Object.keys(categoryLabels) as (GearCategory | "apparel")[]),
    brand: str(s["brand"]),
    price: pick(s["price"], priceRanges.map((r) => r.id) as BudgetTier[]),
    sort: pick(s["sort"], ["featured", "price-asc", "price-desc", "newest"] as const),
  }),
  head: () =>
    pageMeta({
      title: "Pickleball gear picks",
      description: "Search and filter pickleball paddles, balls, shoes, bags, accessories and starter sets by category, brand and price range.",
      path: "/gear",
    }),
  component: GearDirectory,
});

const selectCls = "w-full rounded-lg border border-input bg-background px-3 py-2.5 font-ui text-sm font-semibold";

function GearDirectory() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/gear/" });
  const [open, setOpen] = useState(false);
  const set = (patch: Partial<GearFilters>) => navigate({ search: (prev) => ({ ...prev, ...patch }), replace: true });
  const brands = useMemo(() => getBrands(visibleGear), []);
  const results = useMemo(() => filterGear(visibleGear, search), [search]);
  const active = Boolean(search.q || search.category || search.brand || search.price || (search.sort && search.sort !== "featured"));
  const clear = () => navigate({ search: {}, replace: true });

  return (
    <>
      <PageIntro eyebrow="Top Picks" title="Gear">
        Paddles, balls, bags and the rest — with estimated prices, the date we last checked them, and honest notes on what to consider.
      </PageIntro>
      <div className="container-page mt-8">
        <div className="rounded-2xl border bg-card p-4">
          <label className="relative block">
            <span className="sr-only">Search gear</span>
            <Search className="pointer-events-none absolute left-3 top-3 size-4 text-muted-foreground" aria-hidden />
            <input
              type="search"
              placeholder="Search by name, brand or description"
              value={search.q ?? ""}
              onChange={(e) => set({ q: e.target.value || undefined })}
              className={`${selectCls} pl-9 font-normal`}
            />
          </label>
          <Button variant="site" size="site" type="button" className="btn-outline mt-3 w-full rounded-full min-h-10 py-1.5 text-sm md:hidden" aria-expanded={open} aria-controls="gear-filters" onClick={() => setOpen((o) => !o)}>
            <SlidersHorizontal className="size-4" aria-hidden /> {open ? "Hide filters" : "Filters & sort"}
          </Button>
          <div id="gear-filters" className={`${open ? "grid" : "hidden"} mt-3 gap-3 md:grid ${brands.length ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
            <label>
              <span className="sr-only">Category</span>
              <select aria-label="Category" className={selectCls} value={search.category ?? ""} onChange={(e) => set({ category: e.target.value || undefined })}>
                <option value="">All categories</option>
                {Object.entries(categoryLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </label>
            {brands.length > 0 && (
              <label>
                <span className="sr-only">Brand</span>
                <select aria-label="Brand" className={selectCls} value={search.brand ?? ""} onChange={(e) => set({ brand: e.target.value || undefined })}>
                  <option value="">All brands</option>
                  {brands.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
              </label>
            )}
            <label>
              <span className="sr-only">Price range</span>
              <select aria-label="Price range" className={selectCls} value={search.price ?? ""} onChange={(e) => set({ price: (e.target.value || undefined) as BudgetTier | undefined })}>
                <option value="">{ANY_BUDGET_LABEL}</option>
                {priceRanges.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
              </select>
            </label>
            <label>
              <span className="sr-only">Sort</span>
              <select aria-label="Sort" className={selectCls} value={search.sort ?? "featured"} onChange={(e) => set({ sort: e.target.value === "featured" ? undefined : (e.target.value as GearSort) })}>
                <option value="featured">Featured</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="newest">Newest</option>
              </select>
            </label>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground" aria-live="polite">{results.length} item{results.length === 1 ? "" : "s"}</p>
          {active && <Button variant="site" size="site" type="button" className="btn-outline rounded-full min-h-9 py-1 text-sm" onClick={clear}>Clear filters</Button>}
        </div>
        <div className="mt-4">
          {results.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {results.map((g) => <GearCard key={g.id} g={g} placement="gear_directory" />)}
            </div>
          ) : (
            <EmptyState title="No matches yet">
              <p>No matches yet. Try clearing a filter.</p>
              <Button variant="site" size="site" className="btn-night rounded-full mt-4" onClick={clear}>Clear filters</Button>
            </EmptyState>
          )}
        </div>
        <div className="mt-8"><Disclosure /></div>
      </div>
    </>
  );
}
