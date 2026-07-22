import { useQuery } from "@tanstack/react-query";
import { sdk } from "@/lib/config";

type VariantOptionsResponse = {
  variant_options: Record<string, string[]>;
};

const OPTION_PRIORITY = ["Size", "Color", "Material"];

function sortVariantOptionEntries(
  variantOptions: Record<string, string[]>
): Array<[string, string[]]> {
  return Object.entries(variantOptions).sort(([titleA], [titleB]) => {
    const priorityA = OPTION_PRIORITY.indexOf(titleA);
    const priorityB = OPTION_PRIORITY.indexOf(titleB);
    const normalizedA = priorityA === -1 ? OPTION_PRIORITY.length : priorityA;
    const normalizedB = priorityB === -1 ? OPTION_PRIORITY.length : priorityB;

    if (normalizedA !== normalizedB) {
      return normalizedA - normalizedB;
    }

    return titleA.localeCompare(titleB);
  });
}

export function useShopVariantOptions({
  categoryId,
  collectionId,
}: {
  categoryId?: string;
  collectionId?: string;
}) {
  const query = useQuery({
    queryKey: ["shop-variant-options", categoryId, collectionId],
    queryFn: async () => {
      const response = await sdk.client.fetch<VariantOptionsResponse>(
        "/store/filters/variant-options",
        {
          query: {
            ...(categoryId && { category_id: categoryId }),
            ...(collectionId && { collection_id: collectionId }),
          },
        }
      );

      return response.variant_options || {};
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  return {
    variantOptions: query.data ?? {},
    variantOptionEntries: sortVariantOptionEntries(query.data ?? {}),
    loading: query.isLoading,
    error: query.error,
  };
}
