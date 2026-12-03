"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, User, Heart, ShoppingCart, Store, X, MapPin, ChevronDown, LayoutDashboard, Gift } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useLoyalty } from "@/context/LoyaltyContext";
import AccountModal from "./AccountModal";
import WishlistDrawer from "./WishlistDrawer";
import RewardClaimModal from "./RewardClaimModal";

interface MainHeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onResetFilter: () => void;
}

export default function MainHeader({
  searchQuery,
  onSearchChange,
  onResetFilter,
}: MainHeaderProps) {
  const { totalItems, subtotal, setIsCartOpen } = useCart();
  const { wishlistCount } = useWishlist();
  const { points } = useLoyalty();

  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isRewardOpen, setIsRewardOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-borderNeutral shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
            {/* Logo / Wordmark */}
            <div
              onClick={onResetFilter}
              className="flex items-center gap-2 cursor-pointer select-none shrink-0"
              title="AKDM Supermarket - Home"
            >
              <div className="w-10 h-10 rounded-lg bg-leaf text-white flex items-center justify-center shadow-sm">
                <Store className="w-5 h-5 text-white" />
              </div>
              <div className="leading-tight">
                <div className="flex items-center gap-1">
                  <span className="text-xl sm:text-2xl font-black tracking-tight text-charcoal">
                    AKDM
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-leaf-600 tracking-wider uppercase">
                    Supermarket
                  </span>
                </div>
                <p className="text-[10px] text-charcoal-muted font-medium tracking-wide">
                  Fresh • Affordable • Reliable
                </p>
              </div>
            </div>

            {/* Delivery address chip (Desktop & Tablet) */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cream border border-borderNeutral text-xs text-charcoal cursor-pointer hover:bg-cream-200 transition shrink-0">
              <MapPin className="w-4 h-4 text-leaf-600 shrink-0" />
              <div className="text-left">
                <div className="text-[10px] text-leaf-700 font-bold uppercase tracking-wider">
                  2-Hour Delivery
                </div>
                <div className="font-semibold text-charcoal flex items-center gap-1">
                  <span>Anna Nagar, Chennai</span>
                  <ChevronDown className="w-3 h-3 text-charcoal-light" />
                </div>
              </div>
            </div>

            {/* Search Bar (Desktop / Tablet) */}
            <div className="hidden sm:flex flex-grow max-w-xl relative">
              <div className="relative w-full">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal-light" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search 100+ groceries: atta, milk, oil, rice, vegetables, coffee..."
                  className="w-full pl-10 pr-9 py-2 rounded-lg bg-cream-50 border border-borderNeutral text-xs sm:text-sm text-charcoal placeholder:text-charcoal-light focus:outline-none focus:ring-2 focus:ring-leaf-500 focus:bg-white focus:border-transparent transition"
                />
                {searchQuery && (
                  <button
                    onClick={() => onSearchChange("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-light hover:text-charcoal p-0.5"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Header Right Actions */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              {/* ₹300 Customer Reward Claim */}
              <button
                onClick={() => setIsRewardOpen(true)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-green-100 hover:bg-green-200 border border-green-200 text-xs font-bold text-green-800 transition"
                title="Claim ₹300 Store Reward"
              >
                <Gift className="w-3.5 h-3.5 text-green-700" />
                <span className="hidden md:inline">₹300 Reward</span>
              </button>

              {/* Admin Portal Demo Switcher */}
              <Link
                href="/admin"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-cream hover:bg-cream-200 border border-borderNeutral text-xs font-semibold text-charcoal transition"
                title="Switch to Store Admin Portal"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-leaf-600" />
                <span className="hidden lg:inline">Admin</span>
              </Link>

              {/* Account */}
              <button
                onClick={() => setIsAccountOpen(true)}
                className="flex items-center gap-1.5 p-2 rounded-lg text-charcoal hover:bg-cream transition text-xs font-semibold"
                aria-label="User Account"
              >
                <div className="w-8 h-8 rounded-full bg-cream flex items-center justify-center text-charcoal-muted border border-borderNeutral hover:border-leaf-400">
                  <User className="w-4 h-4" />
                </div>
                <div className="hidden md:flex flex-col text-left leading-tight">
                  <span className="text-charcoal font-semibold">Rajesh</span>
                  <span className="text-[10px] text-leaf-700 font-bold">{points} pts</span>
                </div>
              </button>

              {/* Wishlist */}
              <button
                onClick={() => setIsWishlistOpen(true)}
                className="p-2 rounded-lg text-charcoal hover:bg-cream transition relative"
                aria-label="Wishlist"
              >
                <div className="w-8 h-8 rounded-full bg-cream flex items-center justify-center text-charcoal-muted border border-borderNeutral hover:border-leaf-400">
                  <Heart className={`w-4 h-4 ${wishlistCount > 0 ? "text-rose-500 fill-rose-500" : ""}`} />
                </div>
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 bg-promo text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Shopping Cart button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-3 sm:px-4 py-2 rounded-lg shadow-sm transition active:scale-95"
                aria-label="Shopping Cart"
              >
                <div className="relative">
                  <ShoppingCart className="w-4 h-4 text-white" />
                  {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-white text-orange-600 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow">
                      {totalItems}
                    </span>
                  )}
                </div>

                <div className="hidden sm:flex flex-col text-left leading-tight">
                  <span className="text-[10px] text-white/90 font-medium">
                    {totalItems} {totalItems === 1 ? "Item" : "Items"}
                  </span>
                  <span className="text-xs font-bold text-white">₹{subtotal}</span>
                </div>
              </button>
            </div>
          </div>

          {/* Mobile Search Bar (Only shown on < 640px) */}
          <div className="sm:hidden mt-2.5 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal-light" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search vegetables, atta, milk, snacks..."
              className="w-full pl-9 pr-8 py-2 rounded-lg bg-cream-50 border border-borderNeutral text-xs text-charcoal placeholder:text-charcoal-light focus:outline-none focus:ring-2 focus:ring-leaf-500 focus:bg-white"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-charcoal-light p-0.5"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Account, Wishlist, and Reward Claim Modals */}
      <AccountModal isOpen={isAccountOpen} onClose={() => setIsAccountOpen(false)} />
      <WishlistDrawer isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)} />
      <RewardClaimModal isOpen={isRewardOpen} onClose={() => setIsRewardOpen(false)} />
    </>
  );
}
