export type ProductListingParams = {
  q?: string;
  category?: string;
  collection?: string;
  minPrice?: string;
  maxPrice?: string;
  sort?: string;
  variantOptions?: Record<string, string[]>;
};

function serializeVariantOptions(
  variantOptions?: Record<string, string[]>
): string | undefined {
  if (!variantOptions) {
    return undefined;
  }

  const serialized = Object.entries(variantOptions)
    .filter(([, values]) => values.length > 0)
    .map(
      ([title, values]) =>
        `${encodeURIComponent(title)}:${values.map(encodeURIComponent).join(",")}`
    )
    .join("|");

  return serialized || undefined;
}

export function parseVariantOptions(
  value: string | null | undefined
): Record<string, string[]> {
  if (!value) {
    return {};
  }

  return value.split("|").reduce<Record<string, string[]>>((acc, part) => {
    const separatorIndex = part.indexOf(":");
    if (separatorIndex === -1) {
      return acc;
    }

    const title = decodeURIComponent(part.slice(0, separatorIndex));
    const values = part
      .slice(separatorIndex + 1)
      .split(",")
      .map(decodeURIComponent)
      .filter(Boolean);

    if (title && values.length > 0) {
      acc[title] = values;
    }

    return acc;
  }, {});
}

export function hasVariantFilters(
  filters: ProductListingParams
): boolean {
  return Object.keys(filters.variantOptions ?? {}).length > 0;
}

export function buildProductListingUrl(
  current: ProductListingParams,
  updates: Partial<ProductListingParams>
): string {
  const next: ProductListingParams = { ...current, ...updates };

  Object.keys(next).forEach((key) => {
    const value = next[key as keyof ProductListingParams];
    if (
      value === undefined ||
      value === "" ||
      (key === "variantOptions" &&
        typeof value === "object" &&
        Object.keys(value as Record<string, string[]>).length === 0)
    ) {
      delete next[key as keyof ProductListingParams];
    }
  });

  const search = new URLSearchParams();
  if (next.q) search.set("q", next.q);
  if (next.category) search.set("category", next.category);
  if (next.collection) search.set("collection", next.collection);
  if (next.minPrice) search.set("minPrice", next.minPrice);
  if (next.maxPrice) search.set("maxPrice", next.maxPrice);
  if (next.sort) search.set("sort", next.sort);

  const variantOptions = serializeVariantOptions(next.variantOptions);
  if (variantOptions) {
    search.set("variants", variantOptions);
  }

  const query = search.toString();
  return query ? `/product?${query}` : "/product";
}

export function parseProductListingParams(
  searchParams: URLSearchParams
): ProductListingParams {
  return {
    q: searchParams.get("q") || undefined,
    category: searchParams.get("category") || undefined,
    collection: searchParams.get("collection") || undefined,
    minPrice: searchParams.get("minPrice") || undefined,
    maxPrice: searchParams.get("maxPrice") || undefined,
    sort: searchParams.get("sort") || undefined,
    variantOptions: parseVariantOptions(searchParams.get("variants")),
  };
}

const DEFAULT_MAX_PRICE = "10000";

export function hasActiveProductFilters(
  filters: ProductListingParams
): boolean {
  return !!(
    filters.q ||
    filters.category ||
    filters.collection ||
    (filters.minPrice && filters.minPrice !== "0") ||
    (filters.maxPrice && filters.maxPrice !== DEFAULT_MAX_PRICE) ||
    hasVariantFilters(filters)
  );
}
