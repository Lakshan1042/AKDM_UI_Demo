import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Store Settings | AKDM Supermarket Admin",
  description: "Configure store profile, delivery fees, loyalty rewards, and payment options.",
};

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
