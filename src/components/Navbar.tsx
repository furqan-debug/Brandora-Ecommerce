"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/#categories", label: "Categories" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact us" },
];

export function Navbar() {
  const pathname = usePathname();
  const { openCart, subtotal, itemCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E2E6ED] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between gap-2 px-3 sm:h-[74px] sm:gap-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <div className="flex items-center gap-2 sm:gap-3 lg:justify-self-start">
          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#07152F] transition hover:bg-[#F3F5F8] sm:h-10 sm:w-10 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5"
            aria-label="Brandora Ecommerce Home"
          >
            <svg
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 shrink-0 sm:h-9 sm:w-9"
              aria-hidden="true"
            >
              <path
                d="M12 13V10.5C12 6.91 14.91 4 18.5 4H19.5C23.09 4 26 6.91 26 10.5V13"
                stroke="#C8F500"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <rect x="6" y="11.5" width="26" height="24.5" rx="7" fill="#07152F" />
              <path
                d="M14.5 17.5H20C21.93 17.5 23.2 18.55 23.2 20.15C23.2 21.3 22.45 22.15 21.35 22.45C22.7 22.75 23.6 23.75 23.6 25.15C23.6 26.95 22.15 28 20.1 28H14.5V17.5ZM17.15 21.6H19.55C20.4 21.6 20.9 21.15 20.9 20.45C20.9 19.75 20.4 19.35 19.55 19.35H17.15V21.6ZM17.15 26.15H19.8C20.75 26.15 21.3 25.65 21.3 24.9C21.3 24.15 20.75 23.65 19.8 23.65H17.15V26.15Z"
                fill="white"
              />
              <path
                d="M13 30.5C15.5 32.35 22.5 32.35 25 30.5"
                stroke="#C8F500"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="34.5" cy="8.5" r="2.6" fill="#C8F500" />
              <circle cx="36.5" cy="14.5" r="1.6" fill="#202938" />
            </svg>
            <span className="font-heading text-base font-extrabold tracking-tight text-[#07152F] sm:text-xl">
              Brandora{" "}
              <span className="text-[#202938]">Ecommerce</span>
            </span>
          </Link>
        </div>

        {/* Centered Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center justify-center gap-7 lg:flex lg:justify-self-center"
        >
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : !link.href.includes("#") && pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap text-[15px] font-medium transition-colors ${
                  active
                    ? "font-semibold text-[#07152F] underline decoration-[#C8F500] decoration-[3px] underline-offset-8"
                    : "text-[#202938] hover:text-[#07152F]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Single Crisp Cart Button */}
        <button
          type="button"
          onClick={openCart}
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#07152F] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#202938] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm lg:justify-self-end"
        >
          <ShoppingBag className="h-4 w-4 shrink-0 text-[#C8F500]" />
          <span>
            <span className="hidden sm:inline">Cart </span>${subtotal.toFixed(2)}
          </span>
          {itemCount > 0 && (
            <span className="ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C8F500] px-1.5 text-xs font-bold text-[#07152F]">
              {itemCount}
            </span>
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E2E6ED] bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-[#202938] transition hover:bg-[#F3F5F8] hover:text-[#07152F]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
