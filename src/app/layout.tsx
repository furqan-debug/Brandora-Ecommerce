import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Brandora Ecommerce — Everyday Home, Lifestyle & Daily Essentials",
  description:
    "Shop curated home & kitchenware, personal care, pet supplies, toys, fashion, and daily essentials—backed by tracked US shipping and 30-day returns.",
  icons: {
    icon: "/images/brand/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-[#F3F5F8] text-[#202938]">
        <CartProvider>
          <ScrollProgress />
          <Navbar />
          <CartDrawer />
          <main className="flex-1 overflow-x-clip">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
