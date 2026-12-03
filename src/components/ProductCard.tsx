"use client";

import React from "react";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import type { Product } from "@/types/store";
import { useCart } from "@/context/CartContext";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#88BDBC]/35 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#88BDBC] hover:shadow-[0_14px_30px_rgba(17,45,50,0.10)]">
      {/* Fixed 180px Image Container */}
      <Link
        href={`/product/${product.slug}`}
        className="flex h-[180px] shrink-0 items-center justify-center overflow-hidden bg-white p-3"
      >
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      {/* Card Body + Aligned Footer */}
      <div className="flex flex-1 flex-col items-center px-4 pt-3 pb-5 text-center">
        <Link href={`/product/${product.slug}`} className="w-full">
          <h3 className="line-clamp-2 min-h-[40px] text-[14px] font-medium leading-[20px] text-[#112D32] transition-colors group-hover:text-[#254E58]">
            {product.title}
          </h3>
        </Link>

        {/* margin-top: auto aligns price & button horizontally across every row */}
        <div className="mt-auto w-full pt-3">
          <p className="mb-2.5 text-base font-bold tabular-nums text-[#254E58]">
            ${product.price.toFixed(2)}
          </p>
          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            className="inline-flex w-full max-w-[165px] items-center justify-center gap-2 rounded-full bg-[#254E58] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#112D32] hover:text-[#88BDBC]"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            <span>Add to cart</span>
          </button>
        </div>
      </div>
    </article>
  );
}
