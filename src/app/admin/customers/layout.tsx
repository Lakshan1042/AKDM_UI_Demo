import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Customer Details | AKDM Supermarket Admin",
  description:
    "View customer order counts, total purchase amounts, and ₹300 product reward eligibility.",
};

export default function CustomersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
