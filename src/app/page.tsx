import React from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw, ShieldCheck, ShoppingBag, Star, Truck } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ProductCard } from "@/components/ProductCard";
import { HeroShowcase } from "@/components/HeroShowcase";
import {
  customerReviews,
  featuredCategories,
  getProductBySlug,
  products,
} from "@/data/store";

const heroSlugs = [
  "high-power-usb-c-cable-61w-power-delivery",
  "iphone-13-pro-max-privacy-screen-protector",
  "usb-c-to-lightning-fast-charging-cable-1-2m-white",
  "skmei-2008-simple-soft-tpu-band-quartz-women-watch-5bar-waterproof",
];

export default function HomePage() {
  const featuredProducts = products.slice(0, 12);
  const heroShowcaseProducts = heroSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const spotlightItems =
    heroShowcaseProducts.length > 0
      ? heroShowcaseProducts
      : products.slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
      {/* 1. Hero Section */}
      <Reveal immediate>
        <section className="overflow-hidden rounded-3xl border border-[#E2E6ED] bg-white shadow-[0_20px_50px_rgba(7,21,47,0.06)]">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left Editorial & Retail Proof Column */}
            <div className="px-5 pt-8 pb-2 sm:px-10 sm:pt-12 lg:col-span-6 lg:py-14 lg:pr-0 lg:pl-12">
              <div className="animate-hero-rise inline-flex items-center gap-2 rounded-full bg-[#07152F] px-3.5 py-1.5 text-xs font-semibold text-white">
                <span className="h-2 w-2 rounded-full bg-[#C8F500]" />
                <span>In Stock · Tracked US Dispatch</span>
              </div>

              <h1
                style={{ animationDelay: "90ms" }}
                className="animate-hero-rise mt-5 font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-[#07152F] sm:text-5xl"
              >
                Everyday Tech &amp; Gear Built to Perform
              </h1>

              <p
                style={{ animationDelay: "170ms" }}
                className="animate-hero-rise mt-4 max-w-xl text-sm leading-relaxed text-[#202938] sm:text-base"
              >
                Shop tested 61W fast-charging cables, edge-to-edge privacy
                tempered glass, everyday watches, and home essentials—ready for
                same-day dispatch from San Francisco.
              </p>

              <div
                style={{ animationDelay: "250ms" }}
                className="animate-hero-rise mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center"
              >
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C8F500] px-7 py-3.5 text-sm font-bold text-[#07152F] shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#b8e200]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Shop All {products.length} Essentials</span>
                </Link>
                <Link
                  href="/#categories"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#202938]/25 bg-white px-6 py-3.5 text-sm font-semibold text-[#07152F] transition hover:border-[#07152F] hover:bg-[#F3F5F8]"
                >
                  <span>Browse Categories</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Retail Trust Strip */}
              <div
                style={{ animationDelay: "320ms" }}
                className="animate-hero-rise mt-8 grid grid-cols-1 gap-3 border-t border-[#E2E6ED] pt-6 sm:grid-cols-3 sm:gap-4"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#07152F] text-[#C8F500]">
                    <Star className="h-4 w-4 fill-current" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#07152F]">
                      4.8★ Avg. Rating
                    </p>
                    <p className="truncate text-[11px] text-[#202938]/75">
                      5,000+ verified buyers
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#07152F] text-[#C8F500]">
                    <Truck className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#07152F]">
                      Fast US Shipping
                    </p>
                    <p className="truncate text-[11px] text-[#202938]/75">
                      Tracked every step
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#07152F] text-[#C8F500]">
                    <RotateCcw className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#07152F]">
                      30-Day Returns
                    </p>
                    <p className="truncate text-[11px] text-[#202938]/75">
                      <ShieldCheck className="mr-0.5 inline h-3 w-3 text-[#07152F]" />
                      Secure checkout
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Real-Product Studio Showcase */}
            <div className="p-4 pt-2 sm:p-6 lg:col-span-6 lg:p-6">
              <HeroShowcase items={spotlightItems} />
            </div>
          </div>
        </section>
      </Reveal>

      {/* 2. Shop by Category */}
      <section id="categories" className="mt-14 scroll-mt-24 sm:mt-16">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal variant="clip-up" durationMs={750}>
              <h2 className="font-heading text-2xl font-bold text-[#07152F] sm:text-3xl">
                Shop by Category
              </h2>
              <p className="mt-1 text-sm text-[#202938]/75">
                Everyday accessories organized for quick discovery
              </p>
            </Reveal>
            <Reveal variant="line-grow" delayMs={150} durationMs={700}>
              <div className="mt-3 h-1 w-14 rounded-full bg-gradient-to-r from-[#07152F] via-[#202938] to-[#C8F500]" />
            </Reveal>
          </div>
          <Reveal variant="slide-right" delayMs={120}>
            <Link
              href="/shop"
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#07152F] hover:text-[#202938]"
            >
              <span>View All</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {featuredCategories.map((cat, idx) => (
            <Reveal
              key={cat.slug}
              variant="flip-up"
              delayMs={idx * 95}
              durationMs={750}
              className="h-full"
            >
              <Link
                href={`/shop?category=${cat.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E6ED] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#07152F]/35 hover:shadow-[0_14px_30px_rgba(7,21,47,0.08)]"
              >
                <div className="aspect-square w-full overflow-hidden bg-[#F3F5F8]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col items-center justify-center px-3 py-3.5 text-center sm:px-4 sm:py-5">
                  <h3 className="font-heading text-sm font-bold text-[#07152F] sm:text-base">
                    {cat.name}
                  </h3>
                  <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#202938] group-hover:text-[#07152F] sm:mt-1.5">
                    <span>View More</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Split Promo Banners */}
      <section className="mt-14 grid grid-cols-1 gap-6 sm:mt-16 lg:grid-cols-2">
        <Reveal variant="clip-left" durationMs={850} delayMs={0} className="h-full">
          <div className="relative flex h-full min-h-[220px] items-center overflow-hidden rounded-2xl border border-[#E2E6ED] bg-[#F3F5F8] p-6 sm:min-h-[260px] sm:p-9">
            <img
              src="/images/brand/banner1.svg"
              alt="Tempered Glass Privacy Protection"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F3F5F8]/95 via-[#F3F5F8]/85 to-transparent sm:via-[#F3F5F8]/60" />
            <Reveal
              variant="rise"
              delayMs={200}
              durationMs={650}
              className="relative z-10 max-w-[78%] sm:max-w-[60%]"
            >
              <span className="inline-block rounded-full bg-[#07152F] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#C8F500] sm:text-[11px]">
                Edge-to-Edge Privacy
              </span>
              <h3 className="mt-2 font-heading text-lg font-bold leading-snug text-[#07152F] sm:text-2xl">
                Tempered Glass Privacy Screen Protection
              </h3>
              <Link
                href="/shop?category=screen-protectors"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#07152F] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#C8F500] hover:text-[#07152F] sm:mt-5"
              >
                <span>Shop Protectors</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>
        </Reveal>

        <Reveal variant="clip-right" durationMs={850} delayMs={110} className="h-full">
          <div className="relative flex h-full min-h-[220px] items-center overflow-hidden rounded-2xl border border-[#07152F] bg-[#07152F] p-6 sm:min-h-[260px] sm:p-9">
            <img
              src="/images/brand/banner2.svg"
              alt="High Speed Data Transmission"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07152F]/95 via-[#07152F]/85 to-transparent sm:via-[#07152F]/60" />
            <Reveal
              variant="rise"
              delayMs={310}
              durationMs={650}
              className="relative z-10 max-w-[78%] sm:max-w-[60%]"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#C8F500] sm:text-xs">
                Ultra-Fast 480 Mbps Sync &amp; Charge
              </span>
              <h3 className="mt-1.5 font-heading text-lg font-bold leading-snug text-white sm:mt-2 sm:text-2xl">
                High Speed Data Transmission Cables
              </h3>
              <Link
                href="/shop?category=usb-cables"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#C8F500] px-5 py-2.5 text-xs font-bold text-[#07152F] transition hover:bg-[#b8e200] sm:mt-5"
              >
                <span>Shop Now!</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>
        </Reveal>
      </section>

      {/* 4. Featured Essentials Grid */}
      <section className="mt-14 sm:mt-16">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal variant="blur-up" durationMs={750}>
              <h2 className="font-heading text-2xl font-bold text-[#07152F] sm:text-3xl">
                Featured Essentials
              </h2>
              <p className="mt-1 text-sm text-[#202938]/75">
                Top-rated tech accessories and everyday favorites
              </p>
            </Reveal>
            <Reveal variant="line-grow" delayMs={150} durationMs={700}>
              <div className="mt-3 h-1 w-14 rounded-full bg-gradient-to-r from-[#07152F] via-[#202938] to-[#C8F500]" />
            </Reveal>
          </div>
          <Reveal variant="slide-right" delayMs={120}>
            <Link
              href="/shop"
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#07152F] hover:text-[#202938]"
            >
              <span>Browse All {products.length} Items</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {featuredProducts.map((product, idx) => (
            <Reveal
              key={product.id}
              variant="pop"
              delayMs={(idx % 4) * 85}
              durationMs={680}
              className="h-full"
            >
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5. Customer Reviews */}
      <Reveal variant="zoom-in" durationMs={750} className="mt-14 sm:mt-16">
        <section className="rounded-3xl border border-[#E2E6ED] bg-[#F3F5F8] px-5 py-10 sm:px-10 sm:py-12">
          <Reveal variant="blur-up" delayMs={100}>
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full bg-[#07152F] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C8F500]">
                Customer Reviews
              </span>
              <h2 className="mt-3 font-heading text-2xl font-bold text-[#07152F] sm:text-3xl">
                Trusted by 5,000+ Customers
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {customerReviews.map((review, idx) => {
              const reviewVariant =
                idx === 0 ? "fan-left" : idx === 2 ? "fan-right" : "rise";
              return (
                <Reveal
                  key={review.id}
                  variant={reviewVariant}
                  delayMs={150 + idx * 85}
                  durationMs={750}
                  className="h-full"
                >
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E6ED] bg-white p-6 shadow-xs">
                    <div>
                      <div className="flex gap-1 text-[#07152F]">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-[#202938]">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                    </div>
                    <div className="mt-6 border-t border-[#E2E6ED] pt-4">
                      <p className="font-heading text-sm font-bold text-[#07152F]">
                        {review.name}
                      </p>
                      <p className="text-xs text-[#202938]/75">{review.role}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>
      </Reveal>
    </div>
  );
}
