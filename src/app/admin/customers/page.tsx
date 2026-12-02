"use client";

import React, { useState } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import CustomerDetails from "@/components/admin/CustomerDetails";
import { useRouter } from "next/navigation";

const TAB_ROUTES: Record<string, string> = {
  dashboard: "/admin",
  products: "/admin/products",
  inventory: "/admin/inventory",
  orders: "/admin/orders",
};

export default function AdminCustomersPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const router = useRouter();

  const handleSelectTab = (tab: string) => {
    const target = TAB_ROUTES[tab];
    if (target) {
      router.push(target);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col">
      <AdminSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeTab="customers"
        onSelectTab={handleSelectTab}
      />

      <div className="lg:pl-64 flex flex-col flex-grow">
        <AdminHeader
          onOpenMobileMenu={() => setIsSidebarOpen(true)}
          title="Customer Details"
          subtitle="Track customer order frequency, total purchase spend, and ₹300 product reward eligibility."
        />

        <main className="p-4 sm:p-6 lg:p-8 space-y-5 sm:space-y-6 flex-grow">
          <CustomerDetails />
        </main>

        <footer className="border-t border-borderNeutral py-3 px-6 bg-white text-[11px] text-charcoal-light flex flex-col sm:flex-row items-center justify-between gap-2 mt-auto">
          <span>AKDM Supermarket — Store Admin Portal (Anna Nagar Central)</span>
          <div className="flex items-center gap-2 text-charcoal-muted">
            <span className="w-2 h-2 rounded-full bg-leaf" />
            <span>Store ID: #CHN-AN-014 • Customer Loyalty Sync</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
