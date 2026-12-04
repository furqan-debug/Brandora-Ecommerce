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
  title: "Brandora Ecommerce — Curated Tech & Everyday Essentials",
  description:
    "Discover fast-charging cables, precision screen protection, watches, and everyday gear—engineered for reliability and backed by tracked shipping.",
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
      <body className="flex min-h-full flex-col bg-[#F8FAFC] text-[#334155]">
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
