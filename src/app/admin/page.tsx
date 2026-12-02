"use client";

import React, { useState } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import AdminKPICards from "@/components/admin/AdminKPICards";
import SalesOverviewChart from "@/components/admin/SalesOverviewChart";
import RecentOrdersTable from "@/components/admin/RecentOrdersTable";
import TopSellingProducts from "@/components/admin/TopSellingProducts";
import LowStockAlerts from "@/components/admin/LowStockAlerts";
import OrderActivitySummary from "@/components/admin/OrderActivitySummary";
import ProductManagement from "@/components/admin/ProductManagement";
import InventoryManagement from "@/components/admin/InventoryManagement";
import OrderManagement from "@/components/admin/OrderManagement";
import CustomerDetails from "@/components/admin/CustomerDetails";
import StoreSettings from "@/components/admin/StoreSettings";
import { ArrowLeft, Clock } from "lucide-react";

export default function AdminPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("dashboard");

  const getTabTitle = () => {
    switch (activeTab) {
      case "products":
        return "Products Catalogue";
      case "inventory":
        return "Inventory & Stock Levels";
      case "orders":
        return "Orders";
      case "customers":
        return "Customer Details";
      case "settings":
        return "Settings";
      default:
        return "Supermarket Dashboard";
    }
  };

  const getTabSubtitle = () => {
    switch (activeTab) {
      case "products":
        return "Manage your supermarket product catalogue, stock levels, and prices.";
      case "inventory":
        return "Monitor real-time stock balances, manage low-inventory thresholds & record stock movements.";
      case "orders":
        return "Manage customer orders and fulfillment.";
      case "customers":
        return "Track customer order frequency, total purchase spend, and ₹300 product reward eligibility.";
      case "settings":
        return "Configure store profile, delivery rules, rewards, and payment options.";
      default:
        return "Live overview of today's store performance, orders and inventory alerts.";
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col">
      {/* Sidebar Navigation */}
      <AdminSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeTab={activeTab}
        onSelectTab={(tab) => setActiveTab(tab)}
      />

      {/* Main Content Area (Offset by 64 = 16rem on desktop) */}
      <div className="lg:pl-64 flex flex-col flex-grow">
        {/* Top Header */}
        <AdminHeader
          onOpenMobileMenu={() => setIsSidebarOpen(true)}
          title={getTabTitle()}
          subtitle={getTabSubtitle()}
        />

        {/* Page Body */}
        <main className="p-4 sm:p-6 lg:p-8 space-y-5 sm:space-y-6 flex-grow">
          {activeTab === "dashboard" ? (
            <>
              {/* 1. KPI Cards Row */}
              <AdminKPICards />

              {/* 2. Main Two-Column Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
                {/* Left Column (8 cols on lg) */}
                <div className="lg:col-span-7 xl:col-span-8 space-y-5 sm:space-y-6">
                  {/* Sales Overview Chart */}
                  <SalesOverviewChart />

                  {/* Recent Orders Table */}
                  <RecentOrdersTable />
                </div>

                {/* Right Column (5 cols on lg) */}
                <div className="lg:col-span-5 xl:col-span-4 space-y-5 sm:space-y-6">
                  {/* Order Activity & Fulfillment */}
                  <OrderActivitySummary />

                  {/* Low Stock Alerts */}
                  <LowStockAlerts />

                  {/* Top Selling Products */}
                  <TopSellingProducts />
                </div>
              </div>
            </>
          ) : activeTab === "products" ? (
            /* Phase 2B Products Management Module */
            <ProductManagement />
          ) : activeTab === "inventory" ? (
            /* Phase 2C Inventory Management Module */
            <InventoryManagement />
          ) : activeTab === "orders" ? (
            /* Phase 2D Orders Management Module */
            <OrderManagement />
          ) : activeTab === "customers" ? (
            <CustomerDetails />
          ) : activeTab === "settings" ? (
            <StoreSettings />
          ) : (
            /* Fallback */
            <div className="bg-white rounded-xl border border-borderNeutral p-8 sm:p-12 text-center max-w-xl mx-auto my-8 shadow-sm">
              <div className="w-14 h-14 rounded-full bg-cream border border-borderNeutral flex items-center justify-center text-leaf-600 mx-auto mb-4">
                <Clock className="w-7 h-7" />
              </div>
              <span className="bg-leaf-100 text-leaf-800 border border-leaf-200 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-3">
                Upcoming Phase
              </span>
              <h2 className="text-xl font-bold text-charcoal mb-2">
                {getTabTitle()}
              </h2>
              <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed mb-6">
                {getTabSubtitle()} The live Dashboard and Products Management modules are currently available.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => setActiveTab("dashboard")}
                  className="w-full sm:w-auto bg-leaf hover:bg-leaf-600 text-white font-bold px-5 py-2.5 rounded-lg text-xs transition shadow-sm flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Return to Dashboard</span>
                </button>
                <button
                  onClick={() => setActiveTab("products")}
                  className="w-full sm:w-auto bg-cream hover:bg-cream-200 border border-borderNeutral text-charcoal font-bold px-5 py-2.5 rounded-lg text-xs transition shadow-sm"
                >
                  Go to Products Management
                </button>
              </div>
            </div>
          )}
        </main>

        {/* Minimal Admin Footer */}
        <footer className="border-t border-borderNeutral py-3 px-6 bg-white text-[11px] text-charcoal-light flex flex-col sm:flex-row items-center justify-between gap-2 mt-auto">
          <span>AKDM Supermarket — Store Admin Portal (Anna Nagar Central)</span>
          <div className="flex items-center gap-2 text-charcoal-muted">
            <span className="w-2 h-2 rounded-full bg-leaf" />
            <span>Store ID: #CHN-AN-014 • Dashboard Live</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
