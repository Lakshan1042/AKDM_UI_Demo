"use client";

import React, { useState, useMemo } from "react";
import AnnouncementBar from "@/components/AnnouncementBar";
import MainHeader from "@/components/MainHeader";
import CategoryNavigation from "@/components/CategoryNavigation";
import HeroSection from "@/components/HeroSection";
import ShopByCategory from "@/components/ShopByCategory";
import TodaysDeals from "@/components/TodaysDeals";
import PopularProducts from "@/components/PopularProducts";
import PromotionalBanner from "@/components/PromotionalBanner";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { PRODUCTS } from "@/data/mockData";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, ArrowRight } from "lucide-react";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showDealsOnly, setShowDealsOnly] = useState(false);

  const { totalItems, subtotal, setIsCartOpen } = useCart();

  // Filter products based on search, category and deals toggle
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Filter by category
      if (selectedCategory && product.category !== selectedCategory) {
        return false;
      }

      // Filter by deals
      if (showDealsOnly && !product.isDeal) {
        return false;
      }

      // Filter by search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchName = product.name.toLowerCase().includes(query);
        const matchBrand = product.brand.toLowerCase().includes(query);
        const matchCategory = product.category.toLowerCase().includes(query);
        const matchDescription = product.description?.toLowerCase().includes(query);
        if (!matchName && !matchBrand && !matchCategory && !matchDescription) {
          return false;
        }
      }

      return true;
    });
  }, [searchQuery, selectedCategory, showDealsOnly]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory(null);
    setShowDealsOnly(false);
  };

  const handleScrollToProducts = () => {
    const el = document.getElementById("popular-products");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleExploreOffers = () => {
    setShowDealsOnly(true);
    setSelectedCategory(null);
    const el = document.getElementById("todays-deals");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      handleScrollToProducts();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-charcoal">
      {/* 1. Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Main Header */}
      <MainHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onResetFilter={handleResetFilters}
      />

      {/* 3. Category Navigation */}
      <CategoryNavigation
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setShowDealsOnly(false);
          if (cat) {
            handleScrollToProducts();
          }
        }}
        showDealsOnly={showDealsOnly}
        onToggleDeals={(deals) => {
          setShowDealsOnly(deals);
          if (deals) {
            setSelectedCategory(null);
            handleScrollToProducts();
          }
        }}
      />

      {/* Main Content */}
      <main className="flex-grow">
        {/* Only show Hero & Category overview when not actively searching */}
        {!searchQuery && !showDealsOnly && !selectedCategory && (
          <>
            {/* 4. Compact Hero Section */}
            <HeroSection
              onShopNow={handleScrollToProducts}
              onExploreOffers={handleExploreOffers}
            />

            {/* 5. Shop by Category */}
            <ShopByCategory
              selectedCategory={selectedCategory}
              onSelectCategory={(catName) => {
                setSelectedCategory(catName);
                handleScrollToProducts();
              }}
            />

            {/* 6. Today's Deals section */}
            <TodaysDeals
              products={PRODUCTS}
              onViewAllDeals={handleExploreOffers}
            />
          </>
        )}

        {/* 7. Popular Products / Filtered Product Grid */}
        <PopularProducts
          products={filteredProducts}
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          showDealsOnly={showDealsOnly}
          onClearFilter={handleResetFilters}
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            setShowDealsOnly(false);
          }}
        />

        {/* 8. Promotional Banner*/}
        <PromotionalBanner />
      </main>

      {/* 9. Footer */}
      <Footer />

      {/* Cart Drawer */}
      <CartDrawer />

      {/* Mobile Floating Cart Bar (Appears when cart has items) */}
      {totalItems > 0 && (
        <div className="sm:hidden fixed bottom-4 left-4 right-4 z-40">
          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-leaf text-white p-3.5 rounded-xl shadow-xl flex items-center justify-between border border-leaf-600 active:scale-98 transition"
          >
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <ShoppingBag className="w-5 h-5 text-white" />
                <span className="absolute -top-1.5 -right-2 bg-white text-orange-600 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow">
                  {totalItems}
                </span>
              </div>
              <div className="text-left text-xs leading-tight">
                <div className="font-bold">{totalItems} {totalItems === 1 ? "Item" : "Items"} added</div>
                <div className="text-leaf-100 text-[11px]">Total: ₹{subtotal}</div>
              </div>
            </div>

            <div className="flex items-center gap-1 text-xs font-bold bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition">
              <span>View Cart</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>
      )}
    </div>
  );
}
