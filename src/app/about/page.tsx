import React from "react";
import Link from "next/link";
import { Award, Compass, ShieldCheck, Sparkles } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Reveal immediate>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-[#07152F] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#C8F500]">
            About Brandora Ecommerce
          </span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold text-[#07152F] sm:text-5xl">
            Smart Essentials Designed Around Everyday Reliability
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#202938]">
            At Brandora Ecommerce, we believe great everyday products should
            feel effortless. Every home essential, kitchen staple, personal care
            item, and family favorite in our catalog is vetted for real-world
            quality and lasting value.
          </p>
        </div>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
        <Reveal variant="slide-left" delayMs={0} className="h-full">
          <div className="h-full rounded-3xl border border-[#E2E6ED] bg-white p-8 shadow-xs">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#07152F] text-[#C8F500]">
              <Compass className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-heading text-2xl font-bold text-[#07152F]">
              Our Mission
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#202938] sm:text-base">
              To deliver dependable home goods, wellness staples, family
              favorites, and everyday essentials at honest prices—paired with
              tracked shipping and responsive human support.
            </p>
          </div>
        </Reveal>

        <Reveal variant="slide-right" delayMs={100} className="h-full">
          <div className="h-full rounded-3xl border border-[#E2E6ED] bg-white p-8 shadow-xs">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#07152F] text-[#C8F500]">
              <Sparkles className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-heading text-2xl font-bold text-[#07152F]">
              Our Vision
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#202938] sm:text-base">
              To build a trusted modern storefront where shoppers never have to
              guess on quality—knowing every item arrives ready for daily use.
            </p>
          </div>
        </Reveal>
      </div>

      <Reveal variant="clip-up" durationMs={800} delayMs={100}>
        <div className="mt-14 grid grid-cols-1 gap-6 rounded-3xl bg-[#07152F] p-8 text-[#F3F5F8] sm:grid-cols-2 sm:p-12">
          <div className="flex items-start gap-4">
            <Award className="mt-1 h-7 w-7 shrink-0 text-[#C8F500]" />
            <div>
              <h3 className="font-heading text-lg font-bold text-white">
                Quality-First Curation
              </h3>
              <p className="mt-1.5 text-sm text-[#F3F5F8]/80">
                Each product is selected for consistent performance, clean
                materials, and everyday value.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <ShieldCheck className="mt-1 h-7 w-7 shrink-0 text-[#C8F500]" />
            <div>
              <h3 className="font-heading text-lg font-bold text-white">
                30-Day Peace of Mind
              </h3>
              <p className="mt-1.5 text-sm text-[#F3F5F8]/80">
                Simple returns and dedicated customer care from
                Brandora Ecommerce.
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal variant="pop" delayMs={120}>
        <div className="mt-12 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center rounded-full bg-[#C8F500] px-8 py-3.5 text-sm font-bold text-[#07152F] shadow-md transition hover:bg-[#b8e200]"
          >
            Explore Our Catalog
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
