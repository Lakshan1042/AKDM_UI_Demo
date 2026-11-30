"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { AdminProduct } from "@/types/admin";
import { useAdminProducts } from "@/hooks/useAdminProducts";
import StockAdjustModal from "./StockAdjustModal";
import StockMovementModal from "./StockMovementModal";
import {
  Boxes,
  Search,
  Filter,
  X,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  PackageCheck,
  TrendingDown,
  TrendingUp,
  History,
  SlidersHorizontal,
  ArrowUpDown,
  IndianRupee,
  Calendar,
  Layers,
  Package
} from "lucide-react";

const CATEGORIES = [
  "All Categories",
  "Rice & Atta",
  "Dairy & Eggs",
  "Fruits & Vegetables",
  "Snacks",
  "Beverages",
  "Household Essentials",
  "Personal Care",
];

export default function InventoryManagement() {
  const { products, movements, adjustStock } = useAdminProducts();

  // Search & filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [stockStatusFilter, setStockStatusFilter] = useState<"All" | "In Stock" | "Low Stock" | "Out of Stock">("All");
  const [sortBy, setSortBy] = useState<"default" | "stock-asc" | "stock-desc" | "name-asc">("default");

  // Modal states
  const [selectedProductForAdjust, setSelectedProductForAdjust] = useState<AdminProduct | null>(null);
  const [isMovementModalOpen, setIsMovementModalOpen] = useState(false);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Calculate dynamic summary stats from products
  const summary = useMemo(() => {
    const total = products.length;
    let inStock = 0;
    let lowStock = 0;
    let outOfStock = 0;
    let totalUnits = 0;
    let totalValue = 0;

    products.forEach((p) => {
      totalUnits += p.stock;
      totalValue += p.stock * p.sellingPrice;
      if (p.stock === 0) {
        outOfStock++;
      } else if (p.stock <= p.minStock) {
        lowStock++;
      } else {
        inStock++;
      }
    });

    return {
      total,
      inStock,
      lowStock,
      outOfStock,
      totalUnits,
      totalValue,
    };
  }, [products]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => {
      // 1. Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = p.name.toLowerCase().includes(q);
        const matchSku = p.sku.toLowerCase().includes(q);
        const matchBrand = p.brand?.toLowerCase().includes(q);
        if (!matchName && !matchSku && !matchBrand) return false;
      }

      // 2. Category filter
      if (selectedCategory !== "All Categories" && p.category !== selectedCategory) {
        return false;
      }

      // 3. Stock status filter
      if (stockStatusFilter === "In Stock" && p.stock <= p.minStock) {
        return false;
      }
      if (stockStatusFilter === "Low Stock" && (p.stock === 0 || p.stock > p.minStock)) {
        return false;
      }
      if (stockStatusFilter === "Out of Stock" && p.stock > 0) {
        return false;
      }

      return true;
    });

    // 4. Sorting
    if (sortBy === "stock-asc") {
      result = [...result].sort((a, b) => a.stock - b.stock);
    } else if (sortBy === "stock-desc") {
      result = [...result].sort((a, b) => b.stock - a.stock);
    } else if (sortBy === "name-asc") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [products, searchQuery, selectedCategory, stockStatusFilter, sortBy]);

  // Handle stock adjustment confirmation from modal
  const handleConfirmAdjustment = (
    productId: string,
    adjustmentType: "Added" | "Removed",
    quantity: number,
    reason: string
  ) => {
    const res = adjustStock(productId, adjustmentType, quantity, reason);
    if (res.success && res.updatedProduct) {
      showToast(
        `Stock for "${res.updatedProduct.name}" ${
          adjustmentType === "Added" ? "increased" : "reduced"
        } by ${quantity} units (New balance: ${res.updatedProduct.stock}).`
      );
      setSelectedProductForAdjust(null);
    } else {
      showToast(res.error || "Failed to adjust stock");
    }
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All Categories");
    setStockStatusFilter("All");
    setSortBy("default");
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Toast Feedback */}
      {toastMessage && (
        <div className="fixed top-16 right-4 z-50 bg-charcoal text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow-xl flex items-center gap-2 border border-borderNeutral/30 animate-fade-in max-w-sm">
          <CheckCircle2 className="w-4 h-4 text-leaf shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Header & Secondary Actions */}
      <div className="bg-white rounded-xl border border-borderNeutral p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-charcoal tracking-tight">
              Inventory Management
            </h2>
            <span className="bg-leaf-100 text-leaf-800 border border-leaf-200 text-xs font-bold px-2.5 py-0.5 rounded-full">
              {summary.total} Items Tracked
            </span>
          </div>
          <p className="text-xs text-charcoal-muted mt-0.5">
            Monitor real-time stock balances, manage low-inventory thresholds & record stock movements.
          </p>
        </div>

        {/* Header Action Button: Stock Movement History */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => setIsMovementModalOpen(true)}
            className="bg-cream-50 hover:bg-cream border border-borderNeutral text-charcoal font-bold px-3.5 py-2 rounded-lg text-xs transition shadow-xs flex items-center gap-1.5 active:scale-95"
            title="View recent stock adjustments and intake log"
          >
            <History className="w-4 h-4 text-leaf-700" />
            <span>Movement Log</span>
            <span className="ml-1 bg-white border border-borderNeutral text-charcoal-light text-[10px] font-bold px-1.5 py-0.2 rounded-full">
              {movements.length}
            </span>
          </button>
        </div>
      </div>

      {/* 2. Inventory Summary Cards (5 Cards) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {/* Card 1: Total Products Tracked */}
        <div className="bg-white rounded-xl border border-borderNeutral p-3.5 sm:p-4 shadow-xs">
          <div className="flex items-center justify-between text-charcoal-muted mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Tracked SKUs</span>
            <div className="w-7 h-7 rounded-lg bg-cream text-charcoal flex items-center justify-center">
              <Boxes className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-charcoal">{summary.total}</div>
          <div className="text-[10px] text-charcoal-muted mt-0.5">
            Total active catalogue
          </div>
        </div>

        {/* Card 2: In Stock */}
        <div className="bg-white rounded-xl border border-borderNeutral p-3.5 sm:p-4 shadow-xs">
          <div className="flex items-center justify-between text-charcoal-muted mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-leaf-800">In Stock</span>
            <div className="w-7 h-7 rounded-lg bg-leaf-100 text-leaf-700 border border-leaf-200 flex items-center justify-center">
              <PackageCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-leaf-800">{summary.inStock}</div>
          <div className="text-[10px] text-charcoal-muted mt-0.5">
            Healthy stock &gt; min threshold
          </div>
        </div>

        {/* Card 3: Low Stock */}
        <div className="bg-white rounded-xl border border-borderNeutral p-3.5 sm:p-4 shadow-xs">
          <div className="flex items-center justify-between text-charcoal-muted mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-promo">Low Stock</span>
            <div className="w-7 h-7 rounded-lg bg-promo-light text-promo border border-promo-border flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-promo">{summary.lowStock}</div>
          <div className="text-[10px] text-charcoal-muted mt-0.5">
            Below threshold (reorder soon)
          </div>
        </div>

        {/* Card 4: Out of Stock */}
        <div className="bg-white rounded-xl border border-borderNeutral p-3.5 sm:p-4 shadow-xs">
          <div className="flex items-center justify-between text-charcoal-muted mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600">Out of Stock</span>
            <div className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center">
              <AlertCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-rose-600">{summary.outOfStock}</div>
          <div className="text-[10px] text-charcoal-muted mt-0.5">
            Zero inventory balance
          </div>
        </div>

        {/* Card 5: Estimated Stock Value */}
        <div className="bg-white rounded-xl border border-borderNeutral p-3.5 sm:p-4 shadow-xs col-span-2 sm:col-span-1">
          <div className="flex items-center justify-between text-charcoal-muted mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-charcoal">Stock Value</span>
            <div className="w-7 h-7 rounded-lg bg-leaf-100 text-leaf-800 border border-leaf-200 flex items-center justify-center">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-charcoal">
            ₹{summary.totalValue.toLocaleString("en-IN")}
          </div>
          <div className="text-[10px] text-charcoal-muted mt-0.5">
            {summary.totalUnits} total units in stock
          </div>
        </div>
      </div>

      {/* 3. Filters & Search Bar */}
      <div className="bg-white rounded-xl border border-borderNeutral p-3.5 sm:p-4 shadow-sm space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          {/* Search Input (4 cols) */}
          <div className="sm:col-span-4 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal-light" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by product, SKU or brand..."
              className="w-full pl-9 pr-8 py-2 rounded-lg bg-cream-50 border border-borderNeutral text-xs text-charcoal placeholder:text-charcoal-light focus:outline-none focus:ring-2 focus:ring-leaf focus:bg-white transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-charcoal-light hover:text-charcoal p-0.5"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Category Dropdown (3 cols) */}
          <div className="sm:col-span-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-cream-50 border border-borderNeutral text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-leaf cursor-pointer"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Stock Status Filter (3 cols) */}
          <div className="sm:col-span-3">
            <select
              value={stockStatusFilter}
              onChange={(e) =>
                setStockStatusFilter(e.target.value as "All" | "In Stock" | "Low Stock" | "Out of Stock")
              }
              className="w-full px-3 py-2 rounded-lg bg-cream-50 border border-borderNeutral text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-leaf cursor-pointer"
            >
              <option value="All">All Stock Statuses</option>
              <option value="In Stock">In Stock ({summary.inStock})</option>
              <option value="Low Stock">Low Stock ({summary.lowStock})</option>
              <option value="Out of Stock">Out of Stock ({summary.outOfStock})</option>
            </select>
          </div>

          {/* Sort Selector & Reset (2 cols) */}
          <div className="sm:col-span-2 flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-2.5 py-2 rounded-lg bg-cream-50 border border-borderNeutral text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-leaf cursor-pointer"
            >
              <option value="default">Sort: Default</option>
              <option value="stock-asc">Stock: Low → High</option>
              <option value="stock-desc">Stock: High → Low</option>
              <option value="name-asc">Name: A → Z</option>
            </select>

            {(searchQuery || selectedCategory !== "All Categories" || stockStatusFilter !== "All" || sortBy !== "default") && (
              <button
                onClick={handleResetFilters}
                className="p-2 rounded-lg border border-borderNeutral text-charcoal-light hover:text-charcoal hover:bg-cream transition shrink-0"
                title="Reset all filters"
                aria-label="Reset filters"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Summary Tags */}
        <div className="flex items-center justify-between text-xs text-charcoal-muted pt-1 border-t border-borderNeutral/60 flex-wrap gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span>
              Showing: <strong className="text-charcoal">{filteredProducts.length}</strong> of {products.length} products
            </span>
            {selectedCategory !== "All Categories" && (
              <span className="inline-flex items-center gap-1 bg-cream border border-borderNeutral px-2 py-0.5 rounded text-[11px] font-semibold text-charcoal">
                {selectedCategory}
                <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedCategory("All Categories")} />
              </span>
            )}
            {stockStatusFilter !== "All" && (
              <span className="inline-flex items-center gap-1 bg-cream border border-borderNeutral px-2 py-0.5 rounded text-[11px] font-semibold text-charcoal">
                {stockStatusFilter}
                <X className="w-3 h-3 cursor-pointer" onClick={() => setStockStatusFilter("All")} />
              </span>
            )}
            {sortBy !== "default" && (
              <span className="inline-flex items-center gap-1 bg-cream border border-borderNeutral px-2 py-0.5 rounded text-[11px] font-semibold text-charcoal">
                Sorted
                <X className="w-3 h-3 cursor-pointer" onClick={() => setSortBy("default")} />
              </span>
            )}
          </div>

          {(searchQuery || selectedCategory !== "All Categories" || stockStatusFilter !== "All" || sortBy !== "default") && (
            <button
              onClick={handleResetFilters}
              className="text-xs text-rose-600 hover:text-rose-700 font-semibold underline underline-offset-2"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* 4. Inventory Table & Empty State */}
      <div className="bg-white rounded-xl border border-borderNeutral overflow-hidden shadow-sm">
        {filteredProducts.length === 0 ? (
          <div className="p-8 sm:p-12 text-center text-charcoal">
            <div className="w-12 h-12 rounded-full bg-cream border border-borderNeutral flex items-center justify-center mx-auto mb-3 text-charcoal-light">
              <Boxes className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base mb-1">No inventory records found</h3>
            <p className="text-xs text-charcoal-muted max-w-sm mx-auto mb-4">
              We couldn't find any products matching your current filters. Try resetting your search or category filters.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-4 py-2 rounded-lg border border-borderNeutral text-xs font-semibold hover:bg-cream transition"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            {/* Desktop Table View (>= 768px) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs text-charcoal">
                <thead>
                  <tr className="border-b border-borderNeutral bg-cream-50 text-[11px] text-charcoal-light font-bold uppercase tracking-wider">
                    <th className="py-3 px-4">Product Details</th>
                    <th className="py-3 px-3">SKU</th>
                    <th className="py-3 px-3">Category</th>
                    <th className="py-3 px-3">Current Stock</th>
                    <th className="py-3 px-3">Min Threshold</th>
                    <th className="py-3 px-3">Stock Status</th>
                    <th className="py-3 px-3">Last Updated</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-borderNeutral/60">
                  {filteredProducts.map((product) => {
                    const isOutOfStock = product.stock === 0;
                    const isLowStock = !isOutOfStock && product.stock <= product.minStock;

                    // Compute stock status badge
                    let statusLabel = "In Stock";
                    let statusStyle = "bg-leaf-100 text-leaf-800 border-leaf-200";
                    if (isOutOfStock) {
                      statusLabel = "Out of Stock";
                      statusStyle = "bg-rose-50 text-rose-700 border-rose-200";
                    } else if (isLowStock) {
                      statusLabel = "Low Stock";
                      statusStyle = "bg-promo-light text-promo border-promo-border";
                    }

                    return (
                      <tr key={product.id} className="hover:bg-cream-50/50 transition">
                        {/* Product Column */}
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div className="relative w-10 h-10 bg-cream rounded-lg overflow-hidden shrink-0 border border-borderNeutral">
                              <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                sizes="40px"
                                className="object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <h4 className="font-semibold text-charcoal leading-snug line-clamp-1" title={product.name}>
                                {product.name}
                              </h4>
                              <div className="text-[11px] text-charcoal-muted mt-0.5">
                                <span className="font-medium text-leaf-700">{product.brand}</span>
                                <span className="mx-1">•</span>
                                <span>{product.unit}</span>
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* SKU */}
                        <td className="py-3 px-3 font-mono font-bold text-[11px] text-charcoal-muted whitespace-nowrap">
                          {product.sku}
                        </td>

                        {/* Category */}
                        <td className="py-3 px-3 text-charcoal-muted whitespace-nowrap">
                          {product.category}
                        </td>

                        {/* Current Stock */}
                        <td className="py-3 px-3 whitespace-nowrap">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`font-black text-sm ${
                                isOutOfStock
                                  ? "text-rose-600"
                                  : isLowStock
                                  ? "text-promo"
                                  : "text-charcoal"
                              }`}
                            >
                              {product.stock} units
                            </span>
                          </div>
                        </td>

                        {/* Minimum Stock Level */}
                        <td className="py-3 px-3 whitespace-nowrap text-charcoal-muted">
                          <span className="font-medium">{product.minStock} units</span>
                        </td>

                        {/* Stock Status Badge */}
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${statusStyle}`}
                          >
                            {isOutOfStock ? (
                              <AlertCircle className="w-3 h-3 text-rose-600" />
                            ) : isLowStock ? (
                              <AlertTriangle className="w-3 h-3 text-promo" />
                            ) : (
                              <CheckCircle2 className="w-3 h-3 text-leaf" />
                            )}
                            <span>{statusLabel}</span>
                          </span>
                        </td>

                        {/* Last Updated */}
                        <td className="py-3 px-3 whitespace-nowrap text-[11px] text-charcoal-light">
                          {product.lastUpdated || "Today, 09:15 AM"}
                        </td>

                        {/* Actions: Adjust Stock */}
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <button
                            onClick={() => setSelectedProductForAdjust(product)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-borderNeutral bg-white hover:bg-leaf hover:border-leaf hover:text-white text-charcoal text-xs font-semibold transition active:scale-95 shadow-2xs"
                            title="Adjust inventory level"
                          >
                            <SlidersHorizontal className="w-3.5 h-3.5" />
                            <span>Adjust Stock</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards View (< 768px) */}
            <div className="md:hidden divide-y divide-borderNeutral/60">
              {filteredProducts.map((product) => {
                const isOutOfStock = product.stock === 0;
                const isLowStock = !isOutOfStock && product.stock <= product.minStock;

                let statusLabel = "In Stock";
                let statusStyle = "bg-leaf-100 text-leaf-800 border-leaf-200";
                if (isOutOfStock) {
                  statusLabel = "Out of Stock";
                  statusStyle = "bg-rose-50 text-rose-700 border-rose-200";
                } else if (isLowStock) {
                  statusLabel = "Low Stock";
                  statusStyle = "bg-promo-light text-promo border-promo-border";
                }

                return (
                  <div key={product.id} className="p-3.5 space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="relative w-12 h-12 bg-cream rounded-lg overflow-hidden shrink-0 border border-borderNeutral">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-grow">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="font-mono text-[10px] text-charcoal-muted uppercase font-bold">
                            {product.sku}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.2 rounded-full border ${statusStyle}`}
                          >
                            {statusLabel}
                          </span>
                        </div>

                        <h4 className="font-semibold text-charcoal text-xs leading-snug line-clamp-1 mt-0.5">
                          {product.name}
                        </h4>
                        <div className="text-[11px] text-charcoal-muted">
                          <span>{product.brand}</span>
                          <span className="mx-1">•</span>
                          <span>{product.unit}</span>
                        </div>
                      </div>
                    </div>

                    {/* Stock Metrics Bar */}
                    <div className="flex items-center justify-between bg-cream/50 p-2.5 rounded-lg border border-borderNeutral/80 text-xs">
                      <div>
                        <span className="text-[10px] text-charcoal-light block">Current Stock</span>
                        <span
                          className={`font-black text-sm ${
                            isOutOfStock
                              ? "text-rose-600"
                              : isLowStock
                              ? "text-promo"
                              : "text-charcoal"
                          }`}
                        >
                          {product.stock} units
                        </span>
                      </div>

                      <div>
                        <span className="text-[10px] text-charcoal-light block">Min Threshold</span>
                        <span className="font-semibold text-charcoal-muted">
                          {product.minStock} units
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] text-charcoal-light block">Last Updated</span>
                        <span className="text-[11px] text-charcoal-muted">
                          {product.lastUpdated ? product.lastUpdated.split(", ")[1] : "09:15 AM"}
                        </span>
                      </div>
                    </div>

                    {/* Mobile Action Button */}
                    <button
                      onClick={() => setSelectedProductForAdjust(product)}
                      className="w-full py-2 rounded-lg border border-borderNeutral bg-white hover:bg-leaf hover:border-leaf hover:text-white text-charcoal text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-2xs"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      <span>Adjust Stock</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Stock Adjustment Modal */}
      <StockAdjustModal
        isOpen={Boolean(selectedProductForAdjust)}
        onClose={() => setSelectedProductForAdjust(null)}
        product={selectedProductForAdjust}
        onConfirm={handleConfirmAdjustment}
      />

      {/* Stock Movement History Modal */}
      <StockMovementModal
        isOpen={isMovementModalOpen}
        onClose={() => setIsMovementModalOpen(false)}
        movements={movements}
      />
    </div>
  );
}
