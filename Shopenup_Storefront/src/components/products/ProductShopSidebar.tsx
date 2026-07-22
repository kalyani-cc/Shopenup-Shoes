"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { ProductCategory } from "@/lib/shopenup/product";
import { useShopVariantOptions } from "@/hooks/useShopVariantOptions";
import { formatProductPrice } from "@/lib/util/product-helpers";
import {
  buildProductListingUrl,
  hasActiveProductFilters,
  type ProductListingParams,
} from "@/lib/util/product-listing-url";

type ProductShopSidebarProps = {
  categories: ProductCategory[];
  loading?: boolean;
  filters: ProductListingParams;
  priceBounds?: { min: number; max: number };
  variant?: "sidebar" | "top";
  id?: string;
};

const DEFAULT_MAX_PRICE = 10000;

function FilterSection({
  title,
  defaultOpen = true,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={`shop-filter-section ${open ? "is-open" : ""}`}>
      <button
        type="button"
        className="shop-filter-section-toggle"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
      >
        <span>{title}</span>
        <i className="fa fa-angle-down" aria-hidden="true" />
      </button>
      {open ? <div className="shop-filter-section-body">{children}</div> : null}
    </div>
  );
}

export default function ProductShopSidebar({
  categories,
  loading,
  filters,
  priceBounds,
  variant = "sidebar",
  id,
}: ProductShopSidebarProps) {
  const router = useRouter();
  const boundsMin = priceBounds?.min ?? 0;
  const boundsMax = Math.max(boundsMin + 1, priceBounds?.max ?? DEFAULT_MAX_PRICE);

  const [minPriceInput, setMinPriceInput] = useState(
    Number(filters.minPrice ?? boundsMin)
  );
  const [maxPriceInput, setMaxPriceInput] = useState(
    Number(filters.maxPrice ?? boundsMax)
  );

  useEffect(() => {
    setMinPriceInput(Number(filters.minPrice ?? boundsMin));
    setMaxPriceInput(Number(filters.maxPrice ?? boundsMax));
  }, [filters.minPrice, filters.maxPrice, boundsMin, boundsMax]);

  const handleCategorySelect = (categoryId?: string) => {
    router.push(
      buildProductListingUrl(filters, {
        category: categoryId,
        collection: undefined,
      })
    );
  };

  const applyPriceFilter = (min: number, max: number) => {
    const safeMin = Math.max(boundsMin, Math.min(min, max));
    const safeMax = Math.min(boundsMax, Math.max(min, max));

    router.push(
      buildProductListingUrl(filters, {
        minPrice: safeMin > boundsMin ? String(Math.round(safeMin)) : undefined,
        maxPrice: safeMax < boundsMax ? String(Math.round(safeMax)) : undefined,
      })
    );
  };

  const handleMinRangeChange = (value: number) => {
    const nextMin = Math.min(value, maxPriceInput);
    setMinPriceInput(nextMin);
    applyPriceFilter(nextMin, maxPriceInput);
  };

  const handleMaxRangeChange = (value: number) => {
    const nextMax = Math.max(value, minPriceInput);
    setMaxPriceInput(nextMax);
    applyPriceFilter(minPriceInput, nextMax);
  };

  const hasAnyFilter = hasActiveProductFilters(filters);

  const handleClearAllFilters = () => {
    setMinPriceInput(boundsMin);
    setMaxPriceInput(boundsMax);
    router.push("/product");
  };

  const sortedCategories = useMemo(
    () => [...categories].sort((a, b) => a.name.localeCompare(b.name)),
    [categories]
  );

  const { variantOptionEntries, loading: variantOptionsLoading } =
    useShopVariantOptions({
      categoryId: filters.category,
      collectionId: filters.collection,
    });

  const selectedVariantOptions = filters.variantOptions ?? {};

  const handleVariantOptionToggle = (optionTitle: string, value: string) => {
    const currentValues = selectedVariantOptions[optionTitle] ?? [];
    const nextValues = currentValues.includes(value)
      ? currentValues.filter((entry) => entry !== value)
      : [...currentValues, value];

    const nextVariantOptions = { ...selectedVariantOptions };

    if (nextValues.length > 0) {
      nextVariantOptions[optionTitle] = nextValues;
    } else {
      delete nextVariantOptions[optionTitle];
    }

    router.push(
      buildProductListingUrl(filters, {
        variantOptions: nextVariantOptions,
      })
    );
  };

  const minPercent =
    ((minPriceInput - boundsMin) / (boundsMax - boundsMin)) * 100;
  const maxPercent =
    ((maxPriceInput - boundsMin) / (boundsMax - boundsMin)) * 100;

  return (
    <aside
      id={id}
      className={`shop-filter-panel${
        variant === "top" ? " shop-filter-panel--top" : ""
      }`}
    >
      <div className="shop-filter-heading">
        <i className="fa fa-sliders" aria-hidden="true" />
        <span>FILTER BY</span>
      </div>

      <div className="shop-filter-sections-grid">
        <FilterSection title="Categories">
          {loading ? (
            <p className="shop-filter-loading">Loading categories...</p>
          ) : (
            <ul className="shop-filter-checklist">
              {sortedCategories.map((category) => {
                const checked = filters.category === category.id;

                return (
                  <li key={category.id}>
                    <label className="shop-filter-check-item">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          handleCategorySelect(checked ? undefined : category.id)
                        }
                      />
                      <span className="shop-filter-check-box" aria-hidden="true" />
                      <span className="shop-filter-check-label">
                        {category.name}
                        {category.count > 0 ? (
                          <span className="shop-filter-count">({category.count})</span>
                        ) : null}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          )}
        </FilterSection>

        {variantOptionEntries.map(([optionTitle, values]) => (
          <FilterSection key={optionTitle} title={optionTitle}>
            {variantOptionsLoading ? (
              <p className="shop-filter-loading">Loading {optionTitle.toLowerCase()}...</p>
            ) : (
              <ul className="shop-filter-checklist">
                {values.map((value) => {
                  const checked =
                    selectedVariantOptions[optionTitle]?.includes(value) ?? false;

                  return (
                    <li key={`${optionTitle}-${value}`}>
                      <label className="shop-filter-check-item">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            handleVariantOptionToggle(optionTitle, value)
                          }
                        />
                        <span className="shop-filter-check-box" aria-hidden="true" />
                        <span className="shop-filter-check-label">{value}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            )}
          </FilterSection>
        ))}

        <FilterSection title="Price">
          <div className="shop-price-filter">
            <div
              className="shop-price-track"
              style={
                {
                  "--range-min": `${minPercent}%`,
                  "--range-max": `${maxPercent}%`,
                } as React.CSSProperties
              }
            >
              <input
                type="range"
                min={boundsMin}
                max={boundsMax}
                value={minPriceInput}
                onChange={(e) => handleMinRangeChange(Number(e.target.value))}
                className="shop-price-range shop-price-range-min"
                aria-label="Minimum price"
              />
              <input
                type="range"
                min={boundsMin}
                max={boundsMax}
                value={maxPriceInput}
                onChange={(e) => handleMaxRangeChange(Number(e.target.value))}
                className="shop-price-range shop-price-range-max"
                aria-label="Maximum price"
              />
            </div>
            <div className="shop-price-labels">
              <span>{formatProductPrice(minPriceInput)}</span>
              <span>{formatProductPrice(maxPriceInput)}</span>
            </div>
          </div>
        </FilterSection>
      </div>

      {hasAnyFilter ? (
        <button
          type="button"
          className="shop-clear-filters-btn"
          onClick={handleClearAllFilters}
        >
          Clear all filters
        </button>
      ) : null}
    </aside>
  );
}
