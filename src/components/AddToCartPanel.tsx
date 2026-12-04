"use client";

import React, { useState } from "react";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import type { Product } from "@/types/store";
import { useCart } from "@/context/CartContext";

export function AddToCartPanel({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  return (
    <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
      <div className="inline-flex w-fit items-center rounded-full border border-[#D5DBE3] bg-white px-2 py-1">
        <button
          type="button"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          aria-label="Decrease quantity"
          className="p-2 text-[#07152F] hover:text-[#202938]"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="min-w-8 text-center text-sm font-bold tabular-nums text-[#07152F]">
          {qty}
        </span>
        <button
          type="button"
          onClick={() => setQty((q) => q + 1)}
          aria-label="Increase quantity"
          className="p-2 text-[#07152F] hover:text-[#202938]"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <button
        type="button"
        onClick={() => addToCart(product, qty)}
        className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#C8F500] px-6 py-3.5 text-sm font-bold text-[#07152F] shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#b8e200] sm:flex-none sm:px-8"
      >
        <ShoppingCart className="h-4 w-4 shrink-0" />
        <span>Add to Cart — ${(product.price * qty).toFixed(2)}</span>
      </button>
    </div>
  );
}
