import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Orders Management | AKDM Supermarket Admin",
  description: "Manage incoming customer orders, track packing and fulfillment, and update order statuses.",
};

export default function OrdersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
