import React from "react";
import Link from "next/link";
import { Headphones, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { BrandLogo } from "@/components/BrandLogo";

const trustItems = [
  {
    icon: Truck,
    title: "Fast Dispatch, Tracked Every Step",
    subtitle: "Reliable shipping on every order",
  },
  {
    icon: RotateCcw,
    title: "Easy & Fast Returns",
    subtitle: "30-Day Hassle-Free Returns",
  },
  {
    icon: Headphones,
    title: "24/7 Customer Support",
    subtitle: "Dedicated Support Whenever You Need",
  },
  {
    icon: ShieldCheck,
    title: "100% Secure Payments",
    subtitle: "Encrypted Checkout · All Major Cards",
  },
];

export function Footer() {
  return (
    <footer className="mt-auto overflow-x-clip border-t-4 border-[#C8F500] bg-[#07152F] text-[#F3F5F8]">
      {/* Trust Bar */}
      <div className="border-b border-[#202938]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {trustItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.title}
                variant="pop"
                delayMs={idx * 80}
                rootMargin="0px 0px -16px 0px"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#202938] text-[#C8F500]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#F3F5F8]/75">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <Reveal variant="rise" delayMs={0} rootMargin="0px 0px -16px 0px">
          <div>
            <Link href="/" className="group inline-flex">
              <BrandLogo variant="dark" size="sm" />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#F3F5F8]/75">
              Curated home, lifestyle, and everyday essentials chosen for
              quality, backed by tracked shipping and responsive customer care.
            </p>
          </div>
        </Reveal>

        <Reveal variant="rise" delayMs={75} rootMargin="0px 0px -16px 0px">
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-white">
              Shop
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/shop" className="text-[#F3F5F8]/85 transition hover:text-[#C8F500]">
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=home-and-kitchen"
                  className="text-[#F3F5F8]/85 transition hover:text-[#C8F500]"
                >
                  Home &amp; Kitchen
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=beauty-pet-supplies"
                  className="text-[#F3F5F8]/85 transition hover:text-[#C8F500]"
                >
                  Beauty &amp; Pet Supplies
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=toys-and-game"
                  className="text-[#F3F5F8]/85 transition hover:text-[#C8F500]"
                >
                  Toys &amp; Games
                </Link>
              </li>
            </ul>
          </div>
        </Reveal>

        <Reveal variant="rise" delayMs={150} rootMargin="0px 0px -16px 0px">
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-white">
              Support
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="text-[#F3F5F8]/85 transition hover:text-[#C8F500]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#F3F5F8]/85 transition hover:text-[#C8F500]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="text-[#F3F5F8]/85 transition hover:text-[#C8F500]">
                  Checkout
                </Link>
              </li>
            </ul>
          </div>
        </Reveal>

        <Reveal variant="rise" delayMs={225} rootMargin="0px 0px -16px 0px">
          <div className="min-w-0">
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-white">
              Contact
            </h4>
            <p className="mt-4 text-sm text-[#F3F5F8]/90">
              Address: San Francisco, CA
            </p>
            <a
              href="mailto:info@brandoraecommerce.com"
              className="mt-2 inline-block break-all text-sm text-[#C8F500] transition hover:text-white"
            >
              info@brandoraecommerce.com
            </a>
            <p className="mt-2 text-xs text-[#F3F5F8]/70">
              Mon – Fri, 9:00 AM – 6:00 PM EST
            </p>
          </div>
        </Reveal>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-[#202938] py-5 text-center text-xs text-[#F3F5F8]/70">
        2026 © BrandoraEcommerceLLC. All Rights Reserved.
      </div>
    </footer>
  );
}
