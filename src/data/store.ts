import catalogData from "./catalog.json";
import type { CategoryCard, Product } from "@/types/store";

export const products: Product[] = catalogData as Product[];

export const featuredCategories: CategoryCard[] = [
  {
    name: "iPhone Cables",
    slug: "iphone-cables",
    image: "/images/brand/cat-iphone-cables.webp",
  },
  {
    name: "Screen Protectors",
    slug: "screen-protectors",
    image: "/images/brand/cat-screen-protectors.webp",
  },
  {
    name: "USB Cables",
    slug: "usb-cables",
    image: "/images/brand/cat-usb-cables.webp",
  },
  {
    name: "Watches",
    slug: "watches",
    image: "/images/brand/cat-watches.webp",
  },
];

export const allCategories: { name: string; slug: string; count: number }[] = (() => {
  const map = new Map<string, { name: string; slug: string; count: number }>();
  for (const p of products) {
    const existing = map.get(p.categorySlug);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(p.categorySlug, { name: p.category, slug: p.categorySlug, count: 1 });
    }
  }
  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
})();

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export const customerReviews = [
  {
    id: 1,
    name: "Daniel R.",
    role: "Verified Buyer",
    quote:
      "Fast delivery and the braided USB-C cables feel noticeably sturdier than standard replacements. Already ordered a second set for travel.",
    rating: 5,
  },
  {
    id: 2,
    name: "Samantha K.",
    role: "Verified Buyer",
    quote:
      "The privacy tempered glass aligned effortlessly with zero bubbles. Clean packaging and great value for everyday essentials.",
    rating: 5,
  },
  {
    id: 3,
    name: "Marcus T.",
    role: "Verified Buyer",
    quote:
      "Smooth checkout, tracked shipping, and responsive support when I had a compatibility question. Brandora is my go-to store now.",
    rating: 5,
  },
];
