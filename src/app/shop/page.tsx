"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpDown, Search, SlidersHorizontal } from "lucide-react";
import { allCategories, products } from "@/data/store";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import {
  SelectDropdown,
  type DropdownOption,
} from "@/components/SelectDropdown";

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "all";

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc" | "name">(
    "default"
  );

  const categoryOptions: DropdownOption<string>[] = useMemo(
    () => [
      { value: "all", label: "All Categories", badge: products.length },
      ...allCategories.map((c) => ({
        value: c.slug,
        label: c.name,
        badge: c.count,
      })),
    ],
    []
  );

  const sortOptions: DropdownOption<
    "default" | "price-asc" | "price-desc" | "name"
  >[] = [
    { value: "default", label: "Featured Order" },
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
    { value: "name", label: "Name: A to Z" },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      const matchCat =
        selectedCategory === "all" || p.categorySlug === selectedCategory;
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [query, selectedCategory, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal immediate>
        <div className="mb-10 text-center">
          <h1 className="font-heading text-3xl font-extrabold text-[#07152F] sm:text-4xl">
            The Shop
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#202938]/75 sm:text-base">
            Explore our complete catalog of {products.length} curated home,
            lifestyle, and everyday essentials.
          </p>
        </div>
      </Reveal>

      {/* Filter & Search Bar */}
      <div className="relative z-30 mb-8 flex flex-col gap-3 rounded-2xl border border-[#E2E6ED] bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#202938]/60" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search home goods, skincare, pet care, toys..."
            className="w-full rounded-full border border-[#D5DBE3] bg-[#F3F5F8] py-2.5 pl-10 pr-4 text-sm text-[#07152F] placeholder-[#202938]/60 outline-none transition focus:border-[#07152F] focus:bg-white focus:ring-2 focus:ring-[#07152F]/10"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center">
          <SelectDropdown
            value={selectedCategory}
            onChange={setSelectedCategory}
            options={categoryOptions}
            ariaLabel="Filter by category"
            icon={<SlidersHorizontal className="h-4 w-4" />}
            align="left"
          />

          <SelectDropdown
            value={sortBy}
            onChange={setSortBy}
            options={sortOptions}
            ariaLabel="Sort products"
            icon={<ArrowUpDown className="h-4 w-4" />}
            align="right"
          />
        </div>
      </div>

      {/* Results Count */}
      <p className="mb-5 text-xs font-medium text-[#202938]/75">
        Showing {filtered.length} of {products.length} products
      </p>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#E2E6ED] bg-white p-12 text-center">
          <p className="font-heading text-lg font-semibold text-[#07152F]">
            No matching products found
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("all");
            }}
            className="mt-4 rounded-full bg-[#07152F] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#C8F500] hover:text-[#07152F]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((product, idx) => (
            <Reveal
              key={product.id}
              variant="pop"
              delayMs={(idx % 4) * 55}
              durationMs={620}
              rootMargin="0px 0px -20px 0px"
              className="h-full"
            >
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#202938]/75">
          Loading catalog...
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
