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
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#112D32] transition hover:bg-[#EBF4F4] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Brand Logo */}
        <Link href="/" className="flex shrink-0 items-center">
          <img
            src="/images/brand/logo.png"
            alt="Brandora Ecommerce"
            className="h-8 w-auto sm:h-10"
          />
        </Link>

        {/* Centered Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center justify-center gap-7 lg:flex"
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
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#254E58] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#112D32] hover:text-[#88BDBC] sm:px-5"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>Cart ${subtotal.toFixed(2)}</span>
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
