import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ShieldCheck, Star, Truck } from "lucide-react";
import { getProductBySlug, products } from "@/data/store";
import { AddToCartPanel } from "@/components/AddToCartPanel";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/shop"
        className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-[#254E58] hover:text-[#112D32]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Shop</span>
      </Link>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Product Image */}
        <div className="flex aspect-square items-center justify-center overflow-hidden rounded-3xl border border-[#88BDBC]/40 bg-white p-5 shadow-xs sm:aspect-[4/3] sm:p-8 lg:aspect-square">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-[300px] w-full object-contain sm:max-h-[400px]"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-center">
          <span className="inline-block w-fit rounded-full bg-[#EBF4F4] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#254E58]">
            {product.category}
          </span>
          <h1 className="mt-3 font-heading text-2xl font-extrabold text-[#112D32] sm:text-3xl">
            {product.title}
          </h1>

          <div className="mt-3 flex items-center gap-3">
            <div className="flex items-center gap-1 text-[#254E58]">
              <Star className="h-4 w-4 fill-current" />
              <span className="text-sm font-bold text-[#112D32]">
                {product.rating.toFixed(1)}
              </span>
            </div>
            <span className="text-xs text-[#6E6658]">
              ({product.reviewsCount} verified reviews)
            </span>
          </div>

          <p className="mt-5 text-3xl font-extrabold tabular-nums text-[#254E58]">
            ${product.price.toFixed(2)}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#4F4A41] sm:text-base">
            {product.description}
          </p>

          <AddToCartPanel product={product} />

          <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#88BDBC]/35 pt-6 sm:grid-cols-3">
            <div className="flex items-center gap-2 text-xs font-medium text-[#4F4A41]">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#254E58]" />
              <span>In Stock &amp; Ready</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#4F4A41]">
              <Truck className="h-4 w-4 shrink-0 text-[#254E58]" />
              <span>Tracked US Shipping</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#4F4A41]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#254E58]" />
              <span>30-Day Returns</span>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <Reveal variant="clip-up">
            <h2 className="mb-6 font-heading text-2xl font-bold text-[#112D32]">
              Related Products
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {related.map((p, idx) => (
              <Reveal key={p.id} variant="pop" delayMs={(idx % 4) * 80} className="h-full">
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
