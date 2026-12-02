"use client";

import React, { useState } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import InventoryManagement from "@/components/admin/InventoryManagement";
import { useRouter } from "next/navigation";

export default function AdminInventoryPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const router = useRouter();

  const handleSelectTab = (tab: string) => {
    if (tab === "dashboard") {
      router.push("/admin");
    } else if (tab === "products") {
      router.push("/admin/products");
    } else if (tab === "inventory") {
      // already here
    } else if (tab === "orders") {
      router.push("/admin/orders");
    } else if (tab === "customers") {
      router.push("/admin/customers");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col">
      {/* Sidebar Navigation */}
      <AdminSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeTab="inventory"
        onSelectTab={handleSelectTab}
      />

      {/* Main Content Area */}
      <div className="lg:pl-64 flex flex-col flex-grow">
        {/* Top Header */}
        <AdminHeader
          onOpenMobileMenu={() => setIsSidebarOpen(true)}
          title="Inventory"
          subtitle="Monitor real-time stock balances, manage low-inventory thresholds & record stock movements."
        />

        {/* Page Body */}
        <main className="p-4 sm:p-6 lg:p-8 space-y-5 sm:space-y-6 flex-grow">
          <InventoryManagement />
        </main>

        {/* Minimal Admin Footer */}
        <footer className="border-t border-borderNeutral py-3 px-6 bg-white text-[11px] text-charcoal-light flex flex-col sm:flex-row items-center justify-between gap-2 mt-auto">
          <span>AKDM Supermarket — Store Admin Portal (Anna Nagar Central)</span>
          <div className="flex items-center gap-2 text-charcoal-muted">
            <span className="w-2 h-2 rounded-full bg-leaf" />
            <span>Store ID: #CHN-AN-014 • Real-time Stock Sync</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
