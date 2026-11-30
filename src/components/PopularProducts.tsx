"use client";

import React from "react";
import { Product } from "@/types";
import ProductCard from "./ProductCard";
import { Sparkles, Filter, X } from "lucide-react";

interface PopularProductsProps {
  products: Product[];
  selectedCategory: string | null;
  searchQuery: string;
  showDealsOnly: boolean;
  onClearFilter: () => void;
  onSelectCategory: (cat: string | null) => void;
}

export default function PopularProducts({
  products,
  selectedCategory,
  searchQuery,
  showDealsOnly,
  onClearFilter,
  onSelectCategory,
}: PopularProductsProps) {
  // Categories for internal sub-filtering
  const filterTabs = [
    { label: "All Items", value: null },
    { label: "Dairy & Eggs", value: "Dairy & Eggs" },
    { label: "Rice & Atta", value: "Rice & Atta" },
    { label: "Fruits & Vegetables", value: "Fruits & Vegetables" },
    { label: "Snacks", value: "Snacks" },
    { label: "Beverages", value: "Beverages" },
    { label: "Household", value: "Household Essentials" },
    { label: "Personal Care", value: "Personal Care" },
  ];

  return (
    <section id="popular-products" className="py-6 sm:py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-leaf-600" />
              <h2 className="text-lg sm:text-xl font-bold text-charcoal tracking-tight">
                {showDealsOnly
                  ? "Today's Super Deals"
                  : selectedCategory
                  ? `${selectedCategory}`
                  : searchQuery
                  ? `Search Results for "${searchQuery}"`
                  : "Popular Supermarket Groceries"}
              </h2>
            </div>
            <p className="text-xs text-charcoal-muted mt-0.5">
              {products.length} {products.length === 1 ? "product" : "products"} available for fast delivery
            </p>
          </div>

          {/* Active Filter Indicators */}
          {(selectedCategory || searchQuery || showDealsOnly) && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-charcoal-muted font-medium">Filtered by:</span>
              {selectedCategory && (
                <span className="inline-flex items-center gap-1 bg-leaf-100 text-leaf-800 border border-leaf-200 text-xs px-2.5 py-1 rounded-full font-semibold">
                  {selectedCategory}
                  <button onClick={() => onSelectCategory(null)} aria-label="Clear category filter">
                    <X className="w-3 h-3 hover:text-leaf-900" />
                  </button>
                </span>
              )}
              {showDealsOnly && (
                <span className="inline-flex items-center gap-1 bg-promo-light text-promo border border-promo-border text-xs px-2.5 py-1 rounded-full font-semibold">
                  Deals Only
                  <button onClick={onClearFilter} aria-label="Clear deals filter">
                    <X className="w-3 h-3 hover:text-promo-hover" />
                  </button>
                </span>
              )}
              {searchQuery && (
                <span className="inline-flex items-center gap-1 bg-cream text-charcoal border border-borderNeutral text-xs px-2.5 py-1 rounded-full font-semibold">
                  "{searchQuery}"
                  <button onClick={onClearFilter} aria-label="Clear search filter">
                    <X className="w-3 h-3 hover:text-charcoal" />
                  </button>
                </span>
              )}
              <button
                onClick={onClearFilter}
                className="text-xs text-rose-600 hover:text-rose-700 font-semibold underline underline-offset-2 ml-1"
              >
                Reset All
              </button>
            </div>
          )}
        </div>

        {/* Category Pills inside section */}
        {!searchQuery && !showDealsOnly && (
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-3 mb-4 text-xs">
            {filterTabs.map((tab) => {
              const active = selectedCategory === tab.value;
              return (
                <button
                  key={tab.label}
                  onClick={() => onSelectCategory(tab.value)}
                  className={`px-3 py-1.5 rounded-full whitespace-nowrap transition font-medium ${
                    active
                      ? "bg-leaf text-white shadow-sm font-semibold"
                      : "bg-white border border-borderNeutral text-charcoal hover:border-leaf-300 hover:bg-cream"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Empty state if search/filter returns nothing */}
        {products.length === 0 ? (
          <div className="bg-white rounded-xl border border-borderNeutral p-8 text-center max-w-md mx-auto my-6">
            <div className="w-12 h-12 bg-cream rounded-full flex items-center justify-center mx-auto mb-3 text-charcoal-light">
              <Filter className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-charcoal text-base mb-1">No groceries found</h3>
            <p className="text-xs text-charcoal-muted mb-4">
              We couldn't find items matching your search. Try searching for milk, atta, oil, tea, or vegetables.
            </p>
            <button
              onClick={onClearFilter}
              className="bg-leaf hover:bg-leaf-600 text-white text-xs font-semibold px-4 py-2 rounded transition"
            >
              Show All Products
            </button>
          </div>
        ) : (
          /* Products Grid: 2 columns on mobile (320px+), 3 on tablet, 4 on desktop, 5 on large screen */
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
