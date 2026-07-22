import type {
  Product,
  ProductCategory,
  ProductOption,
  ProductVariant,
  VariantOptionValue,
} from "@/lib/shopenup/product";
import { rewriteBackendAssetUrl } from "@/lib/backend-url";
import { HttpTypes } from "@shopenup/types";

const PLACEHOLDER_IMAGE = "/images/modal-product.webp";

const OPTION_PRIORITY = ["Size", "Color", "Material"];

function variantOptionsAsMap(
  variantOptions: VariantOptionValue[] | undefined
): Record<string, string> {
  return (variantOptions ?? []).reduce<Record<string, string>>((acc, option) => {
    const optionId = option.option_id || option.id;
    if (optionId && option.value) {
      acc[optionId] = option.value;
    }
    return acc;
  }, {});
}

function optionsMatch(
  left: Record<string, string>,
  right: Record<string, string>
): boolean {
  const keys = new Set([...Object.keys(left), ...Object.keys(right)]);

  for (const key of keys) {
    if (left[key] !== right[key]) {
      return false;
    }
  }

  return true;
}

export function sortProductOptions(options: ProductOption[]): ProductOption[] {
  return [...options].sort((a, b) => {
    const aPriority = OPTION_PRIORITY.indexOf(a.title);
    const bPriority = OPTION_PRIORITY.indexOf(b.title);
    const normalizedAPriority =
      aPriority === -1 ? OPTION_PRIORITY.length : aPriority;
    const normalizedBPriority =
      bPriority === -1 ? OPTION_PRIORITY.length : bPriority;

    return normalizedAPriority - normalizedBPriority;
  });
}

export function getInitialVariantOptions(
  product: Product
): Record<string, string> {
  if (product.variants?.length === 1) {
    return variantOptionsAsMap(product.variants[0].options);
  }

  if (!product.options?.length) {
    return {};
  }

  return product.options.reduce<Record<string, string>>((acc, option) => {
    const values = (option.values ?? []).filter(
      (value) =>
        value.value &&
        value.value.trim().toLowerCase() !== "default option value"
    );

    if (values.length === 1) {
      acc[option.id] = values[0].value;
    }

    return acc;
  }, {});
}

export function findVariantByOptions(
  variants: ProductVariant[],
  selectedOptions: Record<string, string>
): ProductVariant | undefined {
  if (!variants.length) {
    return undefined;
  }

  if (Object.keys(selectedOptions).length === 0) {
    return variants.length === 1 ? variants[0] : undefined;
  }

  return variants.find((variant) =>
    optionsMatch(variantOptionsAsMap(variant.options), selectedOptions)
  );
}

export function isOptionValueAvailable(
  variants: ProductVariant[],
  optionId: string,
  optionValue: string,
  currentSelections: Record<string, string>
): boolean {
  const candidateSelections = {
    ...currentSelections,
    [optionId]: optionValue,
  };

  return variants.some((variant) => {
    const variantOptions = variantOptionsAsMap(variant.options);

    return Object.entries(candidateSelections).every(
      ([key, value]) => variantOptions[key] === value
    );
  });
}

export function getSelectedVariant(product: Product): ProductVariant | undefined {
  if (!product.variants?.length) {
    return undefined;
  }

  if (product.variants.length === 1) {
    return product.variants[0];
  }

  const initialOptions = getInitialVariantOptions(product);
  return findVariantByOptions(product.variants, initialOptions);
}

export function getMainCategories(
  categories: ProductCategory[]
): ProductCategory[] {
  return categories.filter((category) => {
    const name = category.name.toLowerCase();

    return name === "women" || name === "men";
  });
}

export function getCategoryImageUrl(
  category: ProductCategory
): string {
  const isWomen = category.name
    .toLowerCase()
    .includes("women");

  return isWomen
    ? "/images/home page/category/shop-women.png"
    : "/images/home page/category/shop-men.png";
}

export function getProductImageUrls(product: Product): string[] {
  const urls: string[] = [];
  const seen = new Set<string>();

  const addUrl = (raw?: string) => {
    if (!raw) {
      return;
    }

    const url = rewriteBackendAssetUrl(raw);
    if (!seen.has(url)) {
      seen.add(url);
      urls.push(url);
    }
  };

  for (const image of product.images ?? []) {
    if (typeof image === "string") {
      addUrl(image);
    } else if (
      image &&
      typeof image === "object" &&
      "url" in image &&
      image.url
    ) {
      addUrl(image.url);
    }
  }

  addUrl(product.thumbnail);

  return urls.length > 0 ? urls : [PLACEHOLDER_IMAGE];
}

export function getProductImageUrl(product: Product): string {
  return getProductImageUrls(product)[0];
}

export function getProductVariantId(
  product: Product
): string | undefined {
  return product.variants?.[0]?.id;
}

export function formatProductPrice(amount: number): string {
  return `₹${amount.toFixed(2)}`;
}

type LineItemWithVariant = Pick<
  HttpTypes.StoreCartLineItem,
  "title" | "product_title" | "variant_title" | "variant"
>;

export function getLineItemVariantLabel(item: LineItemWithVariant): string | null {
  const productOptions = item.variant?.product?.options ?? [];
  const optionTitleById = productOptions.reduce<Record<string, string>>(
    (acc, option) => {
      if (option.id && option.title) {
        acc[option.id] = option.title;
      }
      return acc;
    },
    {}
  );

  const variantOptions = (item.variant?.options ?? []).filter(
    (option) =>
      option.value &&
      option.value.trim() &&
      option.value.trim().toLowerCase() !== "default option value"
  );

  if (variantOptions.length > 0) {
    const labels = variantOptions.map((option) => {
      const optionId = option.option_id || option.id;
      const optionTitle =
        option.option?.title ||
        (optionId ? optionTitleById[optionId] : undefined);

      return optionTitle ? `${optionTitle}: ${option.value}` : option.value!;
    });

    return labels.join(" · ");
  }

  const fallbackTitle = item.variant_title || item.variant?.title;
  const productTitle = item.product_title || item.title;

  if (
    fallbackTitle &&
    fallbackTitle !== productTitle &&
    fallbackTitle.toLowerCase() !== "default variant"
  ) {
    return fallbackTitle;
  }

  return null;
}