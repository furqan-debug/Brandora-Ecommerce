"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import { allCategories, products } from "@/data/store";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "all";

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc" | "name">(
    "default"
  );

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
          <h1 className="font-heading text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            The Shop
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#64748B] sm:text-base">
            Explore our complete catalog of {products.length} curated tech
            accessories and everyday essentials.
          </p>
        </div>
      </Reveal>

      {/* Filter & Search Bar */}
      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cables, screen protectors, watches..."
            className="w-full rounded-full border border-[#CBD5E1] bg-[#F8FAFC] py-2.5 pl-10 pr-4 text-sm text-[#0F172A] placeholder-[#64748B] outline-none transition focus:border-[#4F46E5] focus:bg-white"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center">
          <div className="flex min-w-0 items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#4F46E5]" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by category"
              className="w-full min-w-0 rounded-full border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2 text-sm font-medium text-[#0F172A] outline-none focus:border-[#4F46E5] sm:w-auto"
            >
              <option value="all">All Categories ({products.length})</option>
              {allCategories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name} ({c.count})
                </option>
              ))}
            </select>
          </div>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(
                e.target.value as "default" | "price-asc" | "price-desc" | "name"
              )
            }
            aria-label="Sort products"
            className="w-full min-w-0 rounded-full border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2 text-sm font-medium text-[#0F172A] outline-none focus:border-[#4F46E5] sm:w-auto"
          >
            <option value="default">Featured Order</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      <p className="mb-5 text-xs font-medium text-[#64748B]">
        Showing {filtered.length} of {products.length} products
      </p>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-12 text-center">
          <p className="font-heading text-lg font-semibold text-[#0F172A]">
            No matching products found
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("all");
            }}
            className="mt-4 rounded-full bg-[#4F46E5] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#4338CA]"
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
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#64748B]">
          Loading catalog...
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
