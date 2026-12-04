import catalogData from "./catalog.json";
import type { CategoryCard, Product } from "@/types/store";

export const products: Product[] = catalogData as Product[];

export const featuredCategories: CategoryCard[] = [
  {
    name: "Home & Kitchen",
    slug: "home-and-kitchen",
    image: "/images/brand/cat-home-kitchen.svg",
  },
  {
    name: "Beauty & Pet",
    slug: "beauty-pet-supplies",
    image: "/images/brand/cat-beauty-pet.svg",
  },
  {
    name: "Toys & Games",
    slug: "toys-and-game",
    image: "/images/brand/cat-toys-games.svg",
  },
  {
    name: "Sports & Care",
    slug: "sports-outdoors",
    image: "/images/brand/cat-sports-outdoors.svg",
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
      "Ordered the Bodum French press and glass storage set—arrived fast, well-packed, and the build quality feels great for everyday kitchen use.",
    rating: 5,
  },
  {
    id: 2,
    name: "Samantha K.",
    role: "Verified Buyer",
    quote:
      "Love having home goods, skincare, and pet essentials in one clean store. Everything showed up right on time and matched the photos.",
    rating: 5,
  },
  {
    id: 3,
    name: "Marcus T.",
    role: "Verified Buyer",
    quote:
      "Smooth checkout, tracked shipping, and quick help from support when I had a question about my order. Brandora is my go-to store now.",
    rating: 5,
  },
];
