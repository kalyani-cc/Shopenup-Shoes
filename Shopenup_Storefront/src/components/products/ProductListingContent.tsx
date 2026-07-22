"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  useProducts,
  useCategories,
  useShopCollectionSpotlights,
} from "@/hooks/useShopenupProducts";
import { parseProductListingParams, hasVariantFilters } from "@/lib/util/product-listing-url";
import { useShopFilteredProducts } from "@/hooks/useShopFilteredProducts";
import ProductGrid from "./ProductGrid";
import ProductShopSidebar from "./ProductShopSidebar";
import ShopCollectionsStrip from "@/components/products/ShopCollectionsStrip";
import ShopProductToolbar, {
  type ShopGridView,
  type ShopSortOption,
} from "./ShopProductToolbar";

function sortProducts<T extends { title: string; price: number }>(
  products: T[],
  sort: ShopSortOption
): T[] {
  const next = [...products];

  switch (sort) {
    case "price-asc":
      return next.sort((a, b) => a.price - b.price);
    case "price-desc":
      return next.sort((a, b) => b.price - a.price);
    case "name-asc":
      return next.sort((a, b) => a.title.localeCompare(b.title));
    default:
      return next;
  }
}

export default function ProductListingContent() {
  const searchParams = useSearchParams();
  const filters = parseProductListingParams(searchParams);
  const sort = (filters.sort as ShopSortOption) || "default";
  const minPrice = filters.minPrice ? Number(filters.minPrice) : undefined;
  const maxPrice = filters.maxPrice ? Number(filters.maxPrice) : undefined;
  const [gridView, setGridView] = useState<ShopGridView>("grid-3");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const { products: defaultProducts, loading: defaultLoading, error: defaultError } =
    useProducts({
      limit: 50,
      search: filters.q,
      category: filters.category,
      collection: filters.collection,
    });
  const {
    products: filteredProductsFromApi,
    loading: filteredLoading,
    error: filteredError,
    enabled: usingVariantFilters,
  } = useShopFilteredProducts(filters);
  const { categories, loading: categoriesLoading } = useCategories();
  const { collections: collectionSpotlights } = useShopCollectionSpotlights();

  const products = usingVariantFilters ? filteredProductsFromApi : defaultProducts;
  const loading = usingVariantFilters ? filteredLoading : defaultLoading;
  const error = usingVariantFilters ? filteredError : defaultError;

  const activeCollectionTitle = useMemo(() => {
    if (!filters.collection) return null;
    return (
      collectionSpotlights.find(
        (collection) => collection.id === filters.collection
      )?.title || null
    );
  }, [collectionSpotlights, filters.collection]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 992px)");
    const syncFiltersVisibility = () => {
      if (mediaQuery.matches) {
        setFiltersOpen(true);
      }
    };

    syncFiltersVisibility();
    mediaQuery.addEventListener("change", syncFiltersVisibility);

    return () => {
      mediaQuery.removeEventListener("change", syncFiltersVisibility);
    };
  }, []);

  const priceBounds = useMemo(() => {
    if (!products.length) {
      return { min: 0, max: 10000 };
    }

    const prices = products.map((product) => product.price);
    return {
      min: Math.floor(Math.min(...prices)),
      max: Math.ceil(Math.max(...prices)),
    };
  }, [products]);

  const filteredProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      if (minPrice !== undefined && product.price < minPrice) return false;
      if (maxPrice !== undefined && product.price > maxPrice) return false;
      return true;
    });

    return sortProducts(filtered, sort);
  }, [products, minPrice, maxPrice, sort]);

  const hasListingFilters =
    filters.category ||
    filters.collection ||
    minPrice !== undefined ||
    maxPrice !== undefined ||
    hasVariantFilters(filters);

  return (
    <section className="shop-page-content">
      <div className="container-fluid shop-page-container">
        <ShopCollectionsStrip />

        <div className="row g-4 g-xl-5 product-listing-layout">
          <div className="col-12 col-lg-3 product-listing-sidebar">
            <button
              type="button"
              className="shop-filter-toggle"
              onClick={() => setFiltersOpen((open) => !open)}
              aria-expanded={filtersOpen}
              aria-controls="shop-filters-panel"
            >
              <i className="fa fa-sliders" aria-hidden="true" />
              {filtersOpen ? "Hide filters" : "Show filters"}
            </button>

            <div
              id="shop-filters-panel"
              className={`shop-filters-wrap${
                filtersOpen ? " is-open" : " is-collapsed"
              }`}
            >
              <ProductShopSidebar
                categories={categories}
                loading={categoriesLoading}
                filters={filters}
                priceBounds={priceBounds}
              />
            </div>
          </div>

          <div className="col-12 col-lg-9 product-listing-products">
            {filters.q ? (
              <p className="shop-search-note mb-3">
                Search results for: <strong>{filters.q}</strong>
              </p>
            ) : null}

            {filters.collection && activeCollectionTitle ? (
              <p className="shop-search-note mb-3">
                Collection: <strong>{activeCollectionTitle}</strong>
              </p>
            ) : null}

            <ShopProductToolbar
              filters={filters}
              showingCount={filteredProducts.length}
              totalCount={products.length}
              gridView={gridView}
              sort={sort}
              onGridViewChange={setGridView}
            />

            <ProductGrid
              products={filteredProducts}
              loading={loading}
              error={error}
              layout="shop"
              gridView={gridView}
              emptyMessage={
                hasListingFilters
                  ? "No products match your filters."
                  : "No products found."
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
