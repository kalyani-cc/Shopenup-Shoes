"use client";

import Image from "next/image";
import Link from "next/link";
import type { ProductCategory } from "@/lib/shopenup/product";
import {
  getCategoryImageUrl,
  getMainCategories,
} from "@/lib/util/product-helpers";
import { buildProductListingUrl } from "@/lib/util/product-listing-url";

type CategoryGridProps = {
  categories: ProductCategory[];
  loading?: boolean;
};

export default function CategoryGrid({
  categories,
  loading,
}: CategoryGridProps) {
  const mainCategories = getMainCategories(categories);

  if (loading) {
    return (
      <div className="py-10 text-center">
        <p>Loading categories...</p>
      </div>
    );
  }

  if (!mainCategories.length) {
    return null;
  }

  return (
    <section className="w-full py-16">
      <div className="grid w-full grid-cols-1 lg:grid-cols-2">
        {mainCategories.map((category) => {
          const isWomen = category.name
            .toLowerCase()
            .includes("women");

          return (
            <Link
              key={category.id}
              href={buildProductListingUrl(
                {},
                { category: category.id }
              )}
              className="group relative h-[280px] w-full overflow-hidden sm:h-[360px] lg:h-[500px]"
            >
              <Image
                src={getCategoryImageUrl(category)}
                alt={category.name}
                fill
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute bottom-6 left-6 z-10 flex items-center gap-4 sm:bottom-10 sm:left-10 sm:gap-5">
                <h3
                  className={`text-[14px] font-bold uppercase tracking-tight sm:text-[18px] ${
                    isWomen ? "text-black" : "text-white"
                  }`}
                >
                  Shop {category.name}
                </h3>

                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-lg transition-transform duration-300 group-hover:translate-x-2 sm:h-12 sm:w-12 sm:text-xl ${
                    isWomen
                      ? "bg-black text-white"
                      : "bg-white text-black"
                  }`}
                >
                  →
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}