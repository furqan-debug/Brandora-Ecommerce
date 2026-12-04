import React from "react";
import Link from "next/link";
import { ArrowRight, ShoppingBag, Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ProductCard } from "@/components/ProductCard";
import {
  customerReviews,
  featuredCategories,
  products,
} from "@/data/store";

export default function HomePage() {
  const featuredProducts = products.slice(0, 12);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
      {/* 1. Hero Section */}
      <Reveal immediate>
        <section className="relative overflow-hidden rounded-3xl border border-[#C7D2FE]/70 bg-gradient-to-br from-[#FFFFFF] via-[#F8FAFC] to-[#EEF2FF]">
          <img
            src="/images/brand/hero-banner.jpg"
            alt="Brandora Ecommerce Smart Essentials"
            className="animate-hero-zoom pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-right opacity-95 lg:block"
          />
          <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-white/95 via-[#F8FAFC]/80 to-transparent lg:block" />
          <div className="relative z-10 max-w-xl px-5 py-12 sm:px-12 sm:py-20 lg:py-24">
            <span
              style={{ animationDelay: "40ms" }}
              className="animate-hero-rise inline-block rounded-full bg-[#EEF2FF] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#4338CA]"
            >
              Curated Tech &amp; Lifestyle
            </span>
            <h1
              style={{ animationDelay: "120ms" }}
              className="animate-hero-rise mt-4 font-heading text-3xl font-extrabold leading-tight text-[#0F172A] sm:text-5xl"
            >
              Smart Essentials Built for Everyday Living
            </h1>
            <p
              style={{ animationDelay: "200ms" }}
              className="animate-hero-rise mt-4 text-sm leading-relaxed text-[#334155] sm:text-base"
            >
              Discover fast-charging cables, precision screen protection, watches,
              and everyday gear—engineered for reliability and backed by tracked
              shipping.
            </p>
            <div
              style={{ animationDelay: "280ms" }}
              className="animate-hero-rise mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4F46E5] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#4F46E5]/20 transition-all hover:-translate-y-0.5 hover:bg-[#4338CA]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Explore Essentials</span>
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white/90 px-6 py-3.5 text-sm font-semibold text-[#0F172A] backdrop-blur-xs transition hover:border-[#4F46E5] hover:text-[#4F46E5]"
              >
                <span>Our Story</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 2. Shop by Category */}
      <section id="categories" className="mt-14 scroll-mt-24 sm:mt-16">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal variant="clip-up" durationMs={750}>
              <h2 className="font-heading text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Shop by Category
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Everyday accessories organized for quick discovery
              </p>
            </Reveal>
            <Reveal variant="line-grow" delayMs={150} durationMs={700}>
              <div className="mt-3 h-1 w-14 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#06B6D4]" />
            </Reveal>
          </div>
          <Reveal variant="slide-right" delayMs={120}>
            <Link
              href="/shop"
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#4F46E5] hover:text-[#312E81]"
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
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#C7D2FE] hover:shadow-[0_14px_30px_rgba(15,23,42,0.08)]"
              >
                <div className="aspect-square w-full overflow-hidden bg-[#EEF2FF]/70">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col items-center justify-center px-3 py-3.5 text-center sm:px-4 sm:py-5">
                  <h3 className="font-heading text-sm font-bold text-[#0F172A] sm:text-base">
                    {cat.name}
                  </h3>
                  <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#4F46E5] group-hover:text-[#312E81] sm:mt-1.5">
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
          <div className="relative flex h-full min-h-[220px] items-center overflow-hidden rounded-2xl border border-[#C7D2FE]/70 bg-[#EEF2FF] p-6 sm:min-h-[260px] sm:p-9">
            <img
              src="/images/brand/banner1.jpg"
              alt="Tempered Glass Privacy Protection"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F8FAFC]/95 via-[#EEF2FF]/85 to-transparent sm:via-[#EEF2FF]/60" />
            <Reveal
              variant="rise"
              delayMs={200}
              durationMs={650}
              className="relative z-10 max-w-[78%] sm:max-w-[60%]"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#4F46E5] sm:text-xs">
                Edge-to-Edge Privacy
              </span>
              <h3 className="mt-1.5 font-heading text-lg font-bold leading-snug text-[#0F172A] sm:mt-2 sm:text-2xl">
                Tempered Glass Privacy Screen Protection
              </h3>
              <Link
                href="/shop?category=screen-protectors"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#4F46E5] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#4338CA] sm:mt-5"
              >
                <span>Shop Protectors</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>
        </Reveal>

        <Reveal variant="clip-right" durationMs={850} delayMs={110} className="h-full">
          <div className="relative flex h-full min-h-[220px] items-center overflow-hidden rounded-2xl border border-[#A5F3FC]/70 bg-[#ECFEFF] p-6 sm:min-h-[260px] sm:p-9">
            <img
              src="/images/brand/banner2.svg"
              alt="High Speed Data Transmission"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F8FAFC]/95 via-[#ECFEFF]/85 to-transparent sm:via-[#ECFEFF]/60" />
            <Reveal
              variant="rise"
              delayMs={310}
              durationMs={650}
              className="relative z-10 max-w-[78%] sm:max-w-[60%]"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0891B2] sm:text-xs">
                Ultra-Fast 480 Mbps Sync &amp; Charge
              </span>
              <h3 className="mt-1.5 font-heading text-lg font-bold leading-snug text-[#0F172A] sm:mt-2 sm:text-2xl">
                High Speed Data Transmission Cables
              </h3>
              <Link
                href="/shop?category=usb-cables"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#0F172A] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#4F46E5] sm:mt-5"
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
              <h2 className="font-heading text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Featured Essentials
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Top-rated tech accessories and everyday favorites
              </p>
            </Reveal>
            <Reveal variant="line-grow" delayMs={150} durationMs={700}>
              <div className="mt-3 h-1 w-14 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#06B6D4]" />
            </Reveal>
          </div>
          <Reveal variant="slide-right" delayMs={120}>
            <Link
              href="/shop"
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#4F46E5] hover:text-[#312E81]"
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
        <section className="rounded-3xl border border-[#E2E8F0] bg-[#F1F5F9] px-5 py-10 sm:px-10 sm:py-12">
          <Reveal variant="blur-up" delayMs={100}>
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full bg-[#EEF2FF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#4338CA]">
                Customer Reviews
              </span>
              <h2 className="mt-3 font-heading text-2xl font-bold text-[#0F172A] sm:text-3xl">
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
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
                    <div>
                      <div className="flex gap-1 text-[#4F46E5]">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-[#334155]">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                    </div>
                    <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                      <p className="font-heading text-sm font-bold text-[#0F172A]">
                        {review.name}
                      </p>
                      <p className="text-xs text-[#64748B]">{review.role}</p>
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
