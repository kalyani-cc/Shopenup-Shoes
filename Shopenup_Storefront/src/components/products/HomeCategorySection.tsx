"use client";

import { useCategories } from "@/hooks/useShopenupProducts";
import CategoryGrid from "./CategoryGrid";
import { getMainCategories } from "@/lib/util/product-helpers";

export default function HomeCategorySection() {
  const { categories, loading } = useCategories();

  const mainCategories = getMainCategories(categories);

  return (
    <CategoryGrid
      categories={mainCategories}
      loading={loading}
    />
  );
}