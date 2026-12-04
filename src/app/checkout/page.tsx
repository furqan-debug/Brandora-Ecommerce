"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Lock, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);

  if (placed) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#07152F] text-[#C8F500]">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h1 className="font-heading text-3xl font-extrabold text-[#07152F]">
          Order Confirmed
        </h1>
        <p className="mt-3 text-sm text-[#202938]">
          Thank you for shopping with Brandora Ecommerce. Your order summary has
          been recorded for fulfillment.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-flex items-center rounded-full bg-[#C8F500] px-8 py-3 text-sm font-bold text-[#07152F] transition hover:bg-[#b8e200]"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-heading text-3xl font-extrabold text-[#07152F]">
        Checkout
      </h1>

      {items.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-[#E2E6ED] bg-white p-12 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#07152F]" />
          <p className="mt-3 font-heading text-lg font-semibold text-[#07152F]">
            Your cart is currently empty
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-flex rounded-full bg-[#07152F] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#C8F500] hover:text-[#07152F]"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              clearCart();
              setPlaced(true);
            }}
            className="space-y-5 rounded-3xl border border-[#E2E6ED] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7"
          >
            <h2 className="font-heading text-xl font-bold text-[#07152F]">
              Shipping Details
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                required
                placeholder="First Name"
                className="w-full min-w-0 rounded-xl border border-[#D5DBE3] bg-[#F3F5F8] px-4 py-3 text-sm text-[#07152F] placeholder-[#202938]/60 outline-none transition focus:border-[#07152F] focus:bg-white"
              />
              <input
                required
                placeholder="Last Name"
                className="w-full min-w-0 rounded-xl border border-[#D5DBE3] bg-[#F3F5F8] px-4 py-3 text-sm text-[#07152F] placeholder-[#202938]/60 outline-none transition focus:border-[#07152F] focus:bg-white"
              />
            </div>
            <input
              required
              type="email"
              placeholder="Email Address"
              className="w-full rounded-xl border border-[#D5DBE3] bg-[#F3F5F8] px-4 py-3 text-sm text-[#07152F] placeholder-[#202938]/60 outline-none transition focus:border-[#07152F] focus:bg-white"
            />
            <input
              required
              placeholder="Street Address"
              className="w-full rounded-xl border border-[#D5DBE3] bg-[#F3F5F8] px-4 py-3 text-sm text-[#07152F] placeholder-[#202938]/60 outline-none transition focus:border-[#07152F] focus:bg-white"
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <input
                required
                placeholder="City"
                className="w-full min-w-0 rounded-xl border border-[#D5DBE3] bg-[#F3F5F8] px-4 py-3 text-sm text-[#07152F] placeholder-[#202938]/60 outline-none transition focus:border-[#07152F] focus:bg-white"
              />
              <input
                required
                placeholder="State"
                className="w-full min-w-0 rounded-xl border border-[#D5DBE3] bg-[#F3F5F8] px-4 py-3 text-sm text-[#07152F] placeholder-[#202938]/60 outline-none transition focus:border-[#07152F] focus:bg-white"
              />
              <input
                required
                placeholder="ZIP Code"
                className="w-full min-w-0 rounded-xl border border-[#D5DBE3] bg-[#F3F5F8] px-4 py-3 text-sm text-[#07152F] placeholder-[#202938]/60 outline-none transition focus:border-[#07152F] focus:bg-white"
              />
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C8F500] px-6 py-3.5 text-sm font-bold text-[#07152F] shadow-md transition hover:bg-[#b8e200]"
            >
              <Lock className="h-4 w-4" />
              <span>Place Order — ${subtotal.toFixed(2)}</span>
            </button>
          </form>

          <aside className="h-fit rounded-3xl border border-[#E2E6ED] bg-[#F3F5F8] p-6 sm:p-8 lg:col-span-5">
            <h2 className="font-heading text-xl font-bold text-[#07152F]">
              Order Summary
            </h2>
            <ul className="mt-5 space-y-3">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex items-center justify-between gap-3 text-sm"
                >
                  <span className="line-clamp-1 text-[#202938]">
                    {product.title} × {quantity}
                  </span>
                  <span className="shrink-0 font-semibold tabular-nums text-[#07152F]">
                    ${(product.price * quantity).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-[#D5DBE3] pt-4">
              <div className="flex justify-between text-sm text-[#202938]">
                <span>Shipping</span>
                <span className="font-semibold text-[#07152F]">Free</span>
              </div>
              <div className="mt-2 flex justify-between text-base font-bold text-[#07152F]">
                <span>Total</span>
                <span className="tabular-nums">${subtotal.toFixed(2)}</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
