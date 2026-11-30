import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inventory Management | AKDM Supermarket Admin",
  description: "Monitor real-time stock balances, manage low-inventory thresholds, and record stock movements.",
};

export default function InventoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
