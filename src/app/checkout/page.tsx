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
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4F46E5]">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h1 className="font-heading text-3xl font-extrabold text-[#0F172A]">
          Order Confirmed
        </h1>
        <p className="mt-3 text-sm text-[#334155]">
          Thank you for shopping with Brandora Ecommerce. Your order summary has
          been recorded for fulfillment.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-flex items-center rounded-full bg-[#4F46E5] px-8 py-3 text-sm font-semibold text-white hover:bg-[#4338CA]"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-heading text-3xl font-extrabold text-[#0F172A]">
        Checkout
      </h1>

      {items.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-[#E2E8F0] bg-white p-12 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#4F46E5]" />
          <p className="mt-3 font-heading text-lg font-semibold text-[#0F172A]">
            Your cart is currently empty
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-flex rounded-full bg-[#4F46E5] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#4338CA]"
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
            className="space-y-5 rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7"
          >
            <h2 className="font-heading text-xl font-bold text-[#0F172A]">
              Shipping Details
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                required
                placeholder="First Name"
                className="w-full min-w-0 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder-[#64748B] outline-none transition focus:border-[#4F46E5] focus:bg-white"
              />
              <input
                required
                placeholder="Last Name"
                className="w-full min-w-0 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder-[#64748B] outline-none transition focus:border-[#4F46E5] focus:bg-white"
              />
            </div>
            <input
              required
              type="email"
              placeholder="Email Address"
              className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder-[#64748B] outline-none transition focus:border-[#4F46E5] focus:bg-white"
            />
            <input
              required
              placeholder="Street Address"
              className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder-[#64748B] outline-none transition focus:border-[#4F46E5] focus:bg-white"
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <input
                required
                placeholder="City"
                className="w-full min-w-0 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder-[#64748B] outline-none transition focus:border-[#4F46E5] focus:bg-white"
              />
              <input
                required
                placeholder="State"
                className="w-full min-w-0 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder-[#64748B] outline-none transition focus:border-[#4F46E5] focus:bg-white"
              />
              <input
                required
                placeholder="ZIP Code"
                className="w-full min-w-0 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder-[#64748B] outline-none transition focus:border-[#4F46E5] focus:bg-white"
              />
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4F46E5] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#4338CA]"
            >
              <Lock className="h-4 w-4" />
              <span>Place Order — ${subtotal.toFixed(2)}</span>
            </button>
          </form>

          <aside className="h-fit rounded-3xl border border-[#E2E8F0] bg-[#F1F5F9] p-6 sm:p-8 lg:col-span-5">
            <h2 className="font-heading text-xl font-bold text-[#0F172A]">
              Order Summary
            </h2>
            <ul className="mt-5 space-y-3">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex items-center justify-between gap-3 text-sm"
                >
                  <span className="line-clamp-1 text-[#334155]">
                    {product.title} × {quantity}
                  </span>
                  <span className="shrink-0 font-semibold tabular-nums text-[#0F172A]">
                    ${(product.price * quantity).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-[#CBD5E1] pt-4">
              <div className="flex justify-between text-sm text-[#334155]">
                <span>Shipping</span>
                <span className="font-semibold text-[#4F46E5]">Free</span>
              </div>
              <div className="mt-2 flex justify-between text-base font-bold text-[#0F172A]">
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
