"use client";

import { useRouter } from "next/navigation";
import {
  buildProductListingUrl,
  type ProductListingParams,
} from "@/lib/util/product-listing-url";
import type { ShopGridView, ShopSortOption } from "./ShopProductToolbar";

export type { ShopGridView, ShopSortOption };

type ShopProductToolbarProps = {
  filters: ProductListingParams;
  showingCount: number;
  totalCount: number;
  gridView: ShopGridView;
  sort: ShopSortOption;
  onGridViewChange: (view: ShopGridView) => void;
};

const SORT_OPTIONS: { value: ShopSortOption; label: string }[] = [
  { value: "default", label: "Default sorting" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name-asc", label: "Name: A to Z" },
];

export default function ShopProductToolbar({
  filters,
  showingCount,
  totalCount,
  gridView,
  sort,
  onGridViewChange,
}: ShopProductToolbarProps) {
  const router = useRouter();

  const handleSortChange = (value: ShopSortOption) => {
    router.push(
      buildProductListingUrl(filters, {
        sort: value === "default" ? undefined : value,
      })
    );
  };

  return (
    <div className="shop-toolbar">
      <div className="shop-toolbar-views" role="group" aria-label="Grid view">
        <button
          type="button"
          className={`shop-view-btn ${gridView === "grid-4" ? "is-active" : ""}`}
          onClick={() => onGridViewChange("grid-4")}
          aria-label="Four column grid"
          aria-pressed={gridView === "grid-4"}
        >
          <i className="fa fa-th-large" aria-hidden="true" />
        </button>
        <button
          type="button"
          className={`shop-view-btn ${gridView === "grid-3" ? "is-active" : ""}`}
          onClick={() => onGridViewChange("grid-3")}
          aria-label="Three column grid"
          aria-pressed={gridView === "grid-3"}
        >
          <i className="fa fa-th" aria-hidden="true" />
        </button>
        <button
          type="button"
          className={`shop-view-btn ${gridView === "grid-2" ? "is-active" : ""}`}
          onClick={() => onGridViewChange("grid-2")}
          aria-label="Two column grid"
          aria-pressed={gridView === "grid-2"}
        >
          <i className="fa fa-th-list" aria-hidden="true" />
        </button>
      </div>

      <p className="shop-toolbar-results">
        Showing {showingCount} of {totalCount} result{totalCount === 1 ? "" : "s"}
      </p>

      <div className="shop-toolbar-sort " >
        <select
          className="shop-sort-select p-2"
          value={sort}
          onChange={(e) => handleSortChange(e.target.value as ShopSortOption)}
          aria-label="Sort products"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
