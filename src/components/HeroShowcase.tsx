"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ShoppingCart, Star } from "lucide-react";
import type { Product } from "@/types/store";
import { useCart } from "@/context/CartContext";

interface HeroShowcaseProps {
  items: Product[];
}

export function HeroShowcase({ items }: HeroShowcaseProps) {
  const { addToCart } = useCart();
  const [activeIndex, setActiveIndex] = useState(0);
  const [addedId, setAddedId] = useState<number | null>(null);

  useEffect(() => {
    if (addedId === null) return;
    const timer = window.setTimeout(() => setAddedId(null), 1400);
    return () => window.clearTimeout(timer);
  }, [addedId]);

  const active = items[activeIndex] ?? items[0];
  if (!active) return null;

  const isAdded = addedId === active.id;

  const handleQuickAdd = () => {
    addToCart(active, 1);
    setAddedId(active.id);
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl bg-[#07152F] p-4 text-white shadow-xl sm:p-5">
      {/* Studio Top Bar */}
      <div className="mb-3.5 flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-[#C8F500]" />
          <span className="text-xs font-semibold tracking-wide text-[#F3F5F8]">
            Bestseller Spotlight · In Stock
          </span>
        </div>
        <span className="font-mono text-xs font-semibold tabular-nums text-[#C8F500]">
          0{activeIndex + 1} / 0{items.length}
        </span>
      </div>

      {/* Main White Studio Stage */}
      <div className="rounded-xl bg-white p-4 text-[#07152F] shadow-xs sm:p-5">
        <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
          <Link
            href={`/product/${active.slug}`}
            className="group flex h-44 items-center justify-center overflow-hidden rounded-xl bg-[#F3F5F8] p-4 sm:col-span-5 sm:h-48"
          >
            <img
              src={active.image}
              alt={active.title}
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          <div className="flex min-w-0 flex-col sm:col-span-7">
            <span className="inline-block w-fit rounded-full bg-[#07152F] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#C8F500]">
              {active.category}
            </span>

            <Link href={`/product/${active.slug}`} className="mt-2 group">
              <h2 className="line-clamp-2 font-heading text-base font-bold leading-snug text-[#07152F] transition-colors group-hover:text-[#202938] sm:text-lg">
                {active.title}
              </h2>
            </Link>

            <div className="mt-2 flex items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 font-bold text-[#07152F]">
                <Star className="h-3.5 w-3.5 fill-[#07152F] text-[#07152F]" />
                {active.rating.toFixed(1)}
              </span>
              <span className="text-[#202938]/75">
                ({active.reviewsCount} reviews)
              </span>
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-2xl font-extrabold tabular-nums text-[#07152F]">
                ${active.price.toFixed(2)}
              </span>
              <span className="text-xs font-medium text-[#202938]/75">
                Free tracked US shipping
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleQuickAdd}
                className={`inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-bold shadow-xs transition-all sm:flex-none ${
                  isAdded
                    ? "bg-[#07152F] text-[#C8F500]"
                    : "bg-[#C8F500] text-[#07152F] hover:bg-[#b8e200]"
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="h-3.5 w-3.5 shrink-0" />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-3.5 w-3.5 shrink-0" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>

              <Link
                href={`/product/${active.slug}`}
                className="inline-flex items-center gap-1 rounded-full border border-[#202938]/25 px-3.5 py-2.5 text-xs font-semibold text-[#07152F] transition hover:border-[#07152F] hover:bg-[#F3F5F8]"
              >
                <span>Details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Tile Interactive Product Switcher */}
      <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {items.map((item, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={selected}
              className={`group flex flex-col items-center rounded-xl border p-2 text-left transition-all ${
                selected
                  ? "border-[#C8F500] bg-[#202938] shadow-sm"
                  : "border-[#202938] bg-[#202938]/55 hover:border-[#C8F500]/55 hover:bg-[#202938]"
              }`}
            >
              <div className="flex h-14 w-full items-center justify-center overflow-hidden rounded-lg bg-white p-1.5">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
                />
              </div>
              <p className="mt-1.5 w-full truncate text-[11px] font-medium text-[#F3F5F8]">
                {item.title}
              </p>
              <span className="mt-0.5 w-full text-[11px] font-bold tabular-nums text-[#C8F500]">
                ${item.price.toFixed(2)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
