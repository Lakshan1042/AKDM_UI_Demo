"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAdminProducts } from "@/hooks/useAdminProducts";
import { useAdminOrders } from "@/hooks/useAdminOrders";
import { useAdminCustomers } from "@/hooks/useAdminCustomers";
import {
  LayoutDashboard,
  Package,
  Boxes,
  ClipboardList,
  Users,
  Settings,
  Store,
  ArrowLeft,
  X,
} from "lucide-react";

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab?: string;
  onSelectTab?: (tab: string) => void;
}

export default function AdminSidebar({
  isOpen,
  onClose,
  activeTab = "dashboard",
  onSelectTab,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { products } = useAdminProducts();
  const { orders } = useAdminOrders();
  const { customers } = useAdminCustomers();

  const lowStockCount = products.filter((p) => p.stock > 0 && p.stock <= p.minStock).length;
  const pendingOrdersCount = orders.filter((o) => o.status === "Pending").length;
  const eligibleRewardsCount = customers.filter((c) => c.isEligibleForReward && !c.claim).length;

  const navItems = [
    {
      id: "dashboard",
      name: "Dashboard",
      icon: LayoutDashboard,
      badge: null,
      badgeColor: "",
      disabled: false,
    },
    {
      id: "products",
      name: "Products",
      icon: Package,
      badge: `${products.length} items`,
      badgeColor: "bg-leaf-100 text-leaf-800 border border-leaf-200 font-bold",
      disabled: false,
    },
    {
      id: "inventory",
      name: "Inventory",
      icon: Boxes,
      badge: `${lowStockCount} Low`,
      badgeColor: "bg-promo-light text-promo border border-promo-border font-bold",
      disabled: false,
    },
    {
      id: "orders",
      name: "Orders",
      icon: ClipboardList,
      badge: `${pendingOrdersCount} Pending`,
      badgeColor: "bg-leaf-100 text-leaf-800 border border-leaf-200 font-bold",
      disabled: false,
    },
    {
      id: "customers",
      name: "Customer Details",
      icon: Users,
      badge: eligibleRewardsCount > 0 ? `${eligibleRewardsCount} Eligible` : null,
      badgeColor: "bg-green-100 text-green-800 border border-green-200 font-bold",
      disabled: false,
    },
  ];

  const handleNavClick = (id: string) => {
    const routeMap: Record<string, string> = {
      dashboard: "/admin",
      products: "/admin/products",
      inventory: "/admin/inventory",
      orders: "/admin/orders",
      customers: "/admin/customers",
      settings: "/admin/settings",
    };

    const targetRoute = routeMap[id];
    if (targetRoute && pathname !== targetRoute) {
      router.push(targetRoute);
    } else if (onSelectTab) {
      onSelectTab(id);
    }
    onClose();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-white border-r border-borderNeutral flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="p-4 border-b border-borderNeutral flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-leaf text-white flex items-center justify-center shadow-sm">
              <Store className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-black text-charcoal tracking-tight">AKDM</span>
                <span className="bg-leaf-100 text-leaf-800 border border-leaf-200 text-[10px] font-extrabold uppercase px-1.5 py-0.2 rounded">
                  Admin
                </span>
              </div>
              <p className="text-[10px] text-charcoal-muted font-medium">Store Management Portal</p>
            </div>
          </div>

          {/* Mobile Close Button */}
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-md text-charcoal-light hover:text-charcoal hover:bg-cream transition"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Store Indicator */}
        <div className="px-4 py-2.5 bg-cream/70 border-b border-borderNeutral flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 text-charcoal">
            <span className="w-2 h-2 rounded-full bg-leaf animate-pulse" />
            <span className="font-semibold text-[11px]">Anna Nagar Branch</span>
          </div>
          <span className="text-[10px] text-charcoal-light font-medium">POS Online</span>
        </div>

        {/* Navigation Items */}
        <nav className="p-3 space-y-1 flex-grow overflow-y-auto">
          <div className="px-3 py-1.5 text-[10px] font-bold text-charcoal-light uppercase tracking-wider">
            Store Management
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isSelected =
              (item.id === "products" && (pathname === "/admin/products" || activeTab === "products")) ||
              (item.id === "inventory" && (pathname === "/admin/inventory" || activeTab === "inventory")) ||
              (item.id === "orders" && (pathname === "/admin/orders" || activeTab === "orders")) ||
              (item.id === "customers" && (pathname === "/admin/customers" || activeTab === "customers")) ||
              (item.id === "dashboard" && pathname === "/admin" && activeTab === "dashboard") ||
              (item.id !== "products" && item.id !== "inventory" && item.id !== "orders" && item.id !== "customers" && item.id !== "dashboard" && activeTab === item.id);
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition ${
                  isSelected
                    ? "bg-leaf text-white shadow-sm"
                    : "text-charcoal hover:bg-cream hover:text-charcoal"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isSelected ? "text-white" : "text-leaf-600"}`} />
                  <span>{item.name}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full ${
                      isSelected ? "bg-white/20 text-white" : item.badgeColor
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Role Switcher & Bottom Section */}
        <div className="p-3 border-t border-borderNeutral bg-cream-50 space-y-2">
          {/* Settings */}
          <button
            onClick={() => handleNavClick("settings")}
            className={`flex items-center justify-between w-full px-3 py-2.5 rounded-lg border transition text-xs font-bold shadow-sm ${
              pathname === "/admin/settings" || activeTab === "settings"
                ? "bg-leaf text-white border-leaf"
                : "bg-white border-borderNeutral text-charcoal hover:border-leaf hover:bg-leaf-50/50"
            }`}
          >
            <div className="flex items-center gap-2">
              <Settings
                className={`w-4 h-4 ${
                  pathname === "/admin/settings" || activeTab === "settings"
                    ? "text-white"
                    : "text-leaf-600"
                }`}
              />
              <span>Settings</span>
            </div>
          </button>

          {/* Quick Switch to Customer Store */}
          <Link
            href="/"
            className="flex items-center justify-between w-full px-3 py-2.5 rounded-lg bg-white border border-borderNeutral text-charcoal hover:border-leaf hover:bg-leaf-50/50 transition text-xs font-bold shadow-sm group"
          >
            <div className="flex items-center gap-2">
              <Store className="w-4 h-4 text-leaf-600" />
              <span>Customer Storefront</span>
            </div>
            <ArrowLeft className="w-3.5 h-3.5 text-charcoal-light group-hover:-translate-x-0.5 transition" />
          </Link>

          {/* Logged in Admin Profile Card */}
          <div className="p-2.5 rounded-lg bg-white border border-borderNeutral flex items-center gap-2.5 text-xs">
            <div className="w-8 h-8 rounded-full bg-cream border border-borderNeutral flex items-center justify-center text-charcoal font-bold text-xs shrink-0">
              MS
            </div>
            <div className="min-w-0 flex-grow">
              <div className="font-bold text-charcoal text-[11px] truncate">Murugan S.</div>
              <div className="text-[10px] text-charcoal-muted truncate">Store Manager (Admin)</div>
            </div>
            <div className="w-2 h-2 rounded-full bg-leaf shrink-0" title="Active" />
          </div>
        </div>
      </aside>
    </>
  );
}
