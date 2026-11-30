import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AKDM Supermarket | Admin Store Management Portal",
  description: "Live store management portal for AKDM Supermarket: daily sales, orders queue, fulfillment pipeline and inventory alerts.",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#f8f9fa] text-charcoal flex flex-col font-sans">
      {children}
    </div>
  );
}
