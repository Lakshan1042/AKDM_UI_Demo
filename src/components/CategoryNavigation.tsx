"use client";

import React from "react";
import { Apple, Milk, Wheat, Cookie, Coffee, Home, HeartPulse, LayoutGrid, Zap } from "lucide-react";
import { CATEGORIES } from "@/data/mockData";

interface CategoryNavigationProps {
  selectedCategory: string | null;
  onSelectCategory: (cat: string | null) => void;
  showDealsOnly: boolean;
  onToggleDeals: (deals: boolean) => void;
}

export default function CategoryNavigation({
  selectedCategory,
  onSelectCategory,
  showDealsOnly,
  onToggleDeals,
}: CategoryNavigationProps) {
  const getIcon = (name: string) => {
    switch (name) {
      case "Apple":
        return <Apple className="w-3.5 h-3.5" />;
      case "Milk":
        return <Milk className="w-3.5 h-3.5" />;
      case "Wheat":
        return <Wheat className="w-3.5 h-3.5" />;
      case "Cookie":
        return <Cookie className="w-3.5 h-3.5" />;
      case "Coffee":
        return <Coffee className="w-3.5 h-3.5" />;
      case "Home":
        return <Home className="w-3.5 h-3.5" />;
      case "HeartPulse":
        return <HeartPulse className="w-3.5 h-3.5" />;
      default:
        return <LayoutGrid className="w-3.5 h-3.5" />;
    }
  };

  return (
    <nav className="bg-white border-b border-borderNeutral">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-2 text-xs">
          {/* All Items */}
          <button
            onClick={() => {
              onSelectCategory(null);
              onToggleDeals(false);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full whitespace-nowrap font-medium transition ${
              selectedCategory === null && !showDealsOnly
                ? "bg-leaf text-white shadow-sm font-semibold"
                : "bg-cream border border-borderNeutral text-charcoal hover:bg-cream-200"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>All Groceries</span>
          </button>

          {/* Today's Deals tab */}
          <button
            onClick={() => {
              onToggleDeals(!showDealsOnly);
              onSelectCategory(null);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full whitespace-nowrap font-semibold transition ${
              showDealsOnly
                ? "bg-promo text-white shadow-sm"
                : "bg-promo-light text-promo border border-promo-border hover:bg-promo/15"
            }`}
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>Today's Deals</span>
          </button>

          <div className="h-4 w-px bg-borderNeutral mx-1 shrink-0" />

          {/* Categories */}
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.name && !showDealsOnly;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  onSelectCategory(cat.name);
                  onToggleDeals(false);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full whitespace-nowrap font-medium transition ${
                  isSelected
                    ? "bg-leaf text-white shadow-sm font-semibold"
                    : "bg-cream border border-borderNeutral text-charcoal hover:bg-cream-200 hover:border-leaf-300"
                }`}
              >
                <span className={isSelected ? "text-white" : "text-leaf-600"}>
                  {getIcon(cat.iconName)}
                </span>
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
