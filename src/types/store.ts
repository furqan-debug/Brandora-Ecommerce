export interface Product {
  id: number;
  slug: string;
  title: string;
  price: number;
  category: string;
  categorySlug: string;
  image: string;
  description: string;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
}

export interface CategoryCard {
  name: string;
  slug: string;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
