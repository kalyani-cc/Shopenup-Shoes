import { useQuery } from "@tanstack/react-query";
import { sdk } from "@/lib/config";
import type { Product } from "@/lib/shopenup/product";
import type { ProductListingParams } from "@/lib/util/product-listing-url";
import { hasVariantFilters } from "@/lib/util/product-listing-url";

type FilteredProduct = {
  id: string;
  title: string;
  description?: string;
  thumbnail?: string;
  images?: Array<{ url?: string } | string>;
  categories?: Array<{ id?: string; name?: string }>;
  type?: { value?: string; label?: string };
  variants?: Array<{
    id?: string;
    calculated_price?: { calculated_amount?: number; original_amount?: number };
    prices?: Array<{ amount?: number }>;
    inventory_quantity?: number;
  }>;
};

function mapFilteredProduct(product: FilteredProduct): Product {
  const normalizedImages = (product.images ?? []).map((image) =>
    typeof image === "string" ? { url: image } : { url: image.url || "" }
  );

  let price = 0;
  let originalPrice = 0;
  const variant = product.variants?.[0];

  if (variant?.calculated_price) {
    price = variant.calculated_price.calculated_amount || 0;
    originalPrice = variant.calculated_price.original_amount || 0;
  } else if (variant?.prices?.[0]?.amount) {
    price = variant.prices[0].amount;
  }

  const inventoryQuantity = variant?.inventory_quantity ?? 0;

  return {
    id: product.id,
    title: product.title,
    description: product.description,
    price,
    originalPrice,
    images: normalizedImages,
    thumbnail: product.thumbnail || normalizedImages[0]?.url,
    category:
      product.categories?.[0]?.name || product.type?.value || "General",
    categoryId: product.categories?.[0]?.id,
    categoryName:
      product.categories?.[0]?.name ||
      product.type?.label ||
      product.type?.value,
    type: product.type
      ? {
          value: product.type.value ?? "",
          label: product.type.label ?? "",
        }
      : undefined,
    inStock: inventoryQuantity > 0 || inventoryQuantity === undefined,
    variants: product.variants as Product["variants"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export function useShopFilteredProducts(filters: ProductListingParams) {
  const enabled = hasVariantFilters(filters);

  const query = useQuery({
    queryKey: [
      "shop-filtered-products",
      filters.category,
      filters.collection,
      filters.q,
      filters.minPrice,
      filters.maxPrice,
      filters.variantOptions,
    ],
    queryFn: async () => {
      const response = await sdk.client.fetch<{
        products: FilteredProduct[];
        count: number;
      }>("/store/filters/products", {
        query: {
          limit: 100,
          offset: 0,
          ...(filters.category && { category_id: filters.category }),
          ...(filters.collection && { collection_id: filters.collection }),
          ...(filters.q && { q: filters.q }),
          ...(filters.minPrice && { price_min: Number(filters.minPrice) }),
          ...(filters.maxPrice && { price_max: Number(filters.maxPrice) }),
          ...(filters.variantOptions &&
            Object.keys(filters.variantOptions).length > 0 && {
              variant_options: JSON.stringify(filters.variantOptions),
            }),
        },
      });

      return {
        products: (response.products || []).map(mapFilteredProduct),
        count: response.count ?? response.products?.length ?? 0,
      };
    },
    enabled,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });

  return {
    products: query.data?.products ?? [],
    count: query.data?.count ?? 0,
    loading: query.isLoading,
    error:
      query.error instanceof Error
        ? query.error.message
        : query.error
          ? "Failed to fetch filtered products"
          : null,
    enabled,
  };
}
