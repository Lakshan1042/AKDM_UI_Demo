import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products Catalogue | AKDM Supermarket Admin",
  description: "Manage supermarket products, prices, stock levels, and active status.",
};

export default function AdminProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
