import type { BudgetTier, GearCategory } from "./types";

export interface PriceRange {
  id: Exclude<BudgetTier, "any">;
  label: string;
  minPHP: number;
  maxPHP: number | null;
}
/** @deprecated alias kept for existing imports. */
export type BudgetOption = PriceRange;

export const ANY_BUDGET_LABEL = "Any budget";

/**
 * General price ranges shared by the Gear Finder and gear directory.
 * Lower-inclusive, upper-exclusive; the last range has no upper cap.
 * "Any budget" is not a range: it applies no price filter.
 */
export const priceRanges: readonly PriceRange[] = [
  { id: "under-500", label: "Under ₱500", minPHP: 0, maxPHP: 500 },
  { id: "500-1500", label: "₱500–₱1,500", minPHP: 500, maxPHP: 1500 },
  { id: "1500-3000", label: "₱1,500–₱3,000", minPHP: 1500, maxPHP: 3000 },
  { id: "3000-plus", label: "₱3,000+", minPHP: 3000, maxPHP: null },
];

/** Each category owns its list so ranges can diverge later; today all share priceRanges. */
export const gearFinderConfig: Record<GearCategory, { label: string; provisional: boolean; budgets: readonly PriceRange[] }> = {
  paddle: { label: "Paddles", provisional: true, budgets: priceRanges },
  balls: { label: "Balls", provisional: true, budgets: priceRanges },
  shoes: { label: "Shoes", provisional: true, budgets: priceRanges },
  bags: { label: "Bags", provisional: true, budgets: priceRanges },
  accessories: { label: "Accessories", provisional: true, budgets: priceRanges },
  "starter-set": { label: "Starter Sets", provisional: true, budgets: priceRanges },
};

export const finderCategories = Object.keys(gearFinderConfig) as GearCategory[];
export const getBudgetOption = (category: GearCategory, id: BudgetTier) =>
  gearFinderConfig[category].budgets.find((b) => b.id === id);
export const getBudgetLabel = (category: GearCategory, id: BudgetTier | undefined) =>
  !id || id === "any" ? ANY_BUDGET_LABEL : getBudgetOption(category, id)?.label ?? ANY_BUDGET_LABEL;
