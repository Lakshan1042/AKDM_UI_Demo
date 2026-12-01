import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { LoyaltyProvider } from "@/context/LoyaltyContext";

export const metadata: Metadata = {
  title: "AKDM Supermarket | Everyday Groceries & Fresh Essentials",
  description: "Shop farm-fresh vegetables, dairy, atta, rice, snacks and everyday household staples at honest neighbourhood prices. Fast local delivery to your doorstep.",
  keywords: "AKDM Supermarket, online grocery, fresh vegetables, Aashirvaad atta, Aavin milk, daily essentials, Indian grocery store",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-charcoal antialiased flex flex-col">
        <LoyaltyProvider>
          <CartProvider>
            <WishlistProvider>
              {children}
            </WishlistProvider>
          </CartProvider>
        </LoyaltyProvider>
      </body>
    </html>
  );
}
