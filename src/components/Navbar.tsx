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
    <header className="sticky top-0 z-40 w-full border-b border-[#88BDBC]/45 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between gap-2 px-3 sm:h-[74px] sm:gap-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <div className="flex items-center gap-2 sm:gap-3 lg:justify-self-start">
          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#112D32] transition hover:bg-[#EBF4F4] sm:h-10 sm:w-10 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {/* Brand Logo */}
          <Link href="/" className="flex shrink-0 items-center">
            <img
              src="/images/brand/logo.png"
              alt="Brandora Ecommerce"
              className="h-7 w-auto max-w-[135px] object-contain sm:h-9 sm:max-w-none lg:h-10"
            />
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
                    ? "text-[#254E58] underline decoration-[#88BDBC] decoration-2 underline-offset-8"
                    : "text-[#112D32] hover:text-[#254E58]"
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
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#254E58] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#112D32] hover:text-[#88BDBC] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm lg:justify-self-end"
        >
          <ShoppingBag className="h-4 w-4 shrink-0" />
          <span>
            <span className="hidden sm:inline">Cart </span>${subtotal.toFixed(2)}
          </span>
          {itemCount > 0 && (
            <span className="ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#88BDBC] px-1.5 text-xs font-bold text-[#112D32]">
              {itemCount}
            </span>
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#88BDBC]/30 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-[#112D32] transition hover:bg-[#EBF4F4] hover:text-[#254E58]"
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
