"use client";

import React from "react";
import Link from "next/link";
import { Menu, Store, Bell, ArrowUpRight, Calendar, Search } from "lucide-react";

interface AdminHeaderProps {
  onOpenMobileMenu: () => void;
  title?: string;
  subtitle?: string;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
}

export default function AdminHeader({
  onOpenMobileMenu,
  title = "Supermarket Dashboard",
  subtitle = "Live overview of today's store performance, orders and inventory alerts.",
  searchQuery = "",
  onSearchChange,
}: AdminHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-borderNeutral shadow-sm">
      <div className="px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Left: Mobile Menu Toggle & Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileMenu}
            className="lg:hidden p-2 rounded-lg text-charcoal hover:bg-cream border border-borderNeutral transition"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <h1 className="text-base sm:text-lg font-bold text-charcoal leading-tight">
              {title}
            </h1>
            <p className="text-[11px] text-charcoal-muted hidden sm:block">
              {subtitle}
            </p>
          </div>
        </div>

        {/* Right Actions & Role Switcher */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Date Indicator (Tablet & Desktop) */}
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-cream border border-borderNeutral text-xs text-charcoal-muted font-medium">
            <Calendar className="w-3.5 h-3.5 text-leaf-600" />
            <span>Today, 30 Nov 2026</span>
          </div>

          {/* Store Open Chip */}
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-leaf-50 border border-leaf-200 text-xs font-semibold text-leaf-800">
            <span className="w-2 h-2 rounded-full bg-leaf" />
            <span>Store Open</span>
          </div>

          {/* Quick Switch to Customer Storefront */}
          <Link
            href="/"
            className="flex items-center gap-1.5 bg-leaf hover:bg-leaf-600 text-white px-3 sm:px-3.5 py-1.5 rounded-lg text-xs font-bold transition shadow-sm active:scale-95"
            title="Switch to Customer Storefront"
          >
            <Store className="w-3.5 h-3.5 text-white" />
            <span className="hidden sm:inline">Customer Store</span>
            <span className="sm:hidden">Store</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
