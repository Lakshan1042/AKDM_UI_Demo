"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { AdminProduct } from "@/types/admin";
import { useAdminProducts } from "@/hooks/useAdminProducts";
import ProductFormModal from "./ProductFormModal";
import DeleteProductModal from "./DeleteProductModal";
import {
  Plus,
  Search,
  Filter,
  X,
  Edit2,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Package,
  Layers,
  ArrowUpDown,
  Eye,
  EyeOff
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

export default function ProductManagement() {
  const { products, saveProducts } = useAdminProducts();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [statusFilter, setStatusFilter] = useState<"All" | "Active" | "Inactive">("All");
  const [stockFilter, setStockFilter] = useState<"All" | "Low Stock">("All");

  // Modals state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState<AdminProduct | null>(null);
  const [productToDelete, setProductToDelete] = useState<AdminProduct | null>(null);

  // Toast feedback state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const saveProductsList = (updated: AdminProduct[]) => {
    saveProducts(updated);
  };

  // Filter products based on search, category, status, and stock
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Search query (name, SKU, brand)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = p.name.toLowerCase().includes(q);
        const matchSku = p.sku.toLowerCase().includes(q);
        const matchBrand = p.brand?.toLowerCase().includes(q);
        if (!matchName && !matchSku && !matchBrand) return false;
      }

      // Category filter
      if (selectedCategory !== "All Categories" && p.category !== selectedCategory) {
        return false;
      }

      // Status filter
      if (statusFilter !== "All" && p.status !== statusFilter) {
        return false;
      }

      // Stock filter
      if (stockFilter === "Low Stock" && p.stock > p.minStock) {
        return false;
      }

      return true;
    });
  }, [products, searchQuery, selectedCategory, statusFilter, stockFilter]);

  // Handlers for product actions
  const handleOpenAddModal = () => {
    setProductToEdit(null);
    setIsFormOpen(true);
  };

  const handleOpenEditModal = (product: AdminProduct) => {
    setProductToEdit(product);
    setIsFormOpen(true);
  };

  const handleSaveProduct = (product: AdminProduct) => {
    if (productToEdit) {
      // Update existing
      const updated = products.map((p) => (p.id === product.id ? product : p));
      saveProductsList(updated);
      showToast(`Product "${product.name}" updated successfully.`);
    } else {
      // Add new
      const updated = [product, ...products];
      saveProductsList(updated);
      showToast(`Product "${product.name}" added to catalogue.`);
    }
    setIsFormOpen(false);
    setProductToEdit(null);
  };

  const handleToggleStatus = (productId: string) => {
    const updated = products.map((p) => {
      if (p.id === productId) {
        const nextStatus = p.status === "Active" ? "Inactive" : "Active";
        showToast(`SKU ${p.sku} marked as ${nextStatus}.`);
        return { ...p, status: nextStatus as "Active" | "Inactive" };
      }
      return p;
    });
    saveProductsList(updated);
  };

  const handleDeleteConfirm = (productId: string) => {
    const deletedProduct = products.find((p) => p.id === productId);
    const updated = products.filter((p) => p.id !== productId);
    saveProductsList(updated);
    setProductToDelete(null);
    showToast(`Product "${deletedProduct?.name || productId}" deleted.`);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All Categories");
    setStatusFilter("All");
    setStockFilter("All");
  };

  const activeCount = products.filter((p) => p.status === "Active").length;
  const lowStockCount = products.filter((p) => p.stock <= p.minStock).length;

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Toast Feedback Notification */}
      {toastMessage && (
        <div className="fixed top-16 right-4 z-50 bg-charcoal text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow-xl flex items-center gap-2 border border-borderNeutral/30 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-leaf" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Page Header */}
      <div className="bg-white rounded-xl border border-borderNeutral p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-charcoal tracking-tight">
              Products
            </h2>
            <span className="bg-leaf-100 text-leaf-800 border border-leaf-200 text-xs font-bold px-2.5 py-0.5 rounded-full">
              {products.length} Products
            </span>
          </div>
          <p className="text-xs text-charcoal-muted mt-0.5">
            Manage your supermarket product catalogue, stock levels, and prices.
          </p>
        </div>

        {/* Header Action Button */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={handleOpenAddModal}
            className="bg-leaf hover:bg-leaf-600 text-white font-bold px-4 py-2 rounded-lg text-xs transition shadow-sm flex items-center gap-1.5 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </button>
        </div>
      </div>

      {/* 2. Search & Filters Bar */}
      <div className="bg-white rounded-xl border border-borderNeutral p-3.5 sm:p-4 shadow-sm space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          {/* Search Input (5 cols) */}
          <div className="sm:col-span-5 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal-light" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by product name, SKU or brand..."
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

          {/* Status Filter (2 cols) */}
          <div className="sm:col-span-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as "All" | "Active" | "Inactive")}
              className="w-full px-3 py-2 rounded-lg bg-cream-50 border border-borderNeutral text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-leaf cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active ({activeCount})</option>
              <option value="Inactive">Inactive ({products.length - activeCount})</option>
            </select>
          </div>

          {/* Stock Filter & Reset (2 cols) */}
          <div className="sm:col-span-2 flex items-center gap-2">
            <button
              onClick={() => setStockFilter(stockFilter === "All" ? "Low Stock" : "All")}
              className={`flex-grow px-2.5 py-2 rounded-lg border text-xs font-semibold transition text-center ${
                stockFilter === "Low Stock"
                  ? "bg-promo text-white border-promo shadow-sm"
                  : "bg-cream-50 border-borderNeutral text-charcoal hover:bg-cream"
              }`}
              title="Show low stock items"
            >
              <span>Low Stock ({lowStockCount})</span>
            </button>

            {(searchQuery || selectedCategory !== "All Categories" || statusFilter !== "All" || stockFilter !== "All") && (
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
            <span>Showing: <strong className="text-charcoal">{filteredProducts.length}</strong> of {products.length} products</span>
            {selectedCategory !== "All Categories" && (
              <span className="inline-flex items-center gap-1 bg-cream border border-borderNeutral px-2 py-0.5 rounded text-[11px] font-semibold text-charcoal">
                {selectedCategory}
                <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedCategory("All Categories")} />
              </span>
            )}
            {statusFilter !== "All" && (
              <span className="inline-flex items-center gap-1 bg-cream border border-borderNeutral px-2 py-0.5 rounded text-[11px] font-semibold text-charcoal">
                {statusFilter}
                <X className="w-3 h-3 cursor-pointer" onClick={() => setStatusFilter("All")} />
              </span>
            )}
            {stockFilter === "Low Stock" && (
              <span className="inline-flex items-center gap-1 bg-promo-light text-promo border border-promo-border px-2 py-0.5 rounded text-[11px] font-semibold">
                Low Stock Only
                <X className="w-3 h-3 cursor-pointer" onClick={() => setStockFilter("All")} />
              </span>
            )}
          </div>

          {(searchQuery || selectedCategory !== "All Categories" || statusFilter !== "All" || stockFilter !== "All") && (
            <button
              onClick={handleResetFilters}
              className="text-xs text-rose-600 hover:text-rose-700 font-semibold underline underline-offset-2"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* 3. Product Catalogue Table / Empty State */}
      <div className="bg-white rounded-xl border border-borderNeutral overflow-hidden shadow-sm">
        {filteredProducts.length === 0 ? (
          <div className="p-8 sm:p-12 text-center text-charcoal">
            <div className="w-12 h-12 rounded-full bg-cream border border-borderNeutral flex items-center justify-center mx-auto mb-3 text-charcoal-light">
              <Package className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base mb-1">No products found</h3>
            <p className="text-xs text-charcoal-muted max-w-sm mx-auto mb-4">
              We couldn't find any products matching your current filters. Try resetting the filters or add a new product.
            </p>
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={handleResetFilters}
                className="px-4 py-2 rounded-lg border border-borderNeutral text-xs font-semibold hover:bg-cream transition"
              >
                Reset Filters
              </button>
              <button
                onClick={handleOpenAddModal}
                className="px-4 py-2 rounded-lg bg-leaf hover:bg-leaf-600 text-white text-xs font-bold transition shadow-sm"
              >
                Add New Product
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Desktop Table View (>= 768px) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs text-charcoal">
                <thead>
                  <tr className="border-b border-borderNeutral bg-cream-50 text-[11px] text-charcoal-light font-bold uppercase tracking-wider">
                    <th className="py-3 px-4">Product</th>
                    <th className="py-3 px-3">SKU</th>
                    <th className="py-3 px-3">Category</th>
                    <th className="py-3 px-3">Price</th>
                    <th className="py-3 px-3">Stock Level</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-borderNeutral/60">
                  {filteredProducts.map((product) => {
                    const isLowStock = product.stock <= product.minStock;
                    const isOutOfStock = product.stock === 0;

                    return (
                      <tr key={product.id} className="hover:bg-cream-50/50 transition">
                        {/* Product Column */}
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div className="relative w-11 h-11 bg-cream rounded-lg overflow-hidden shrink-0 border border-borderNeutral">
                              <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                sizes="44px"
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

                        {/* Price */}
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span className="font-bold text-charcoal text-sm">
                            ₹{product.sellingPrice}
                          </span>
                          {product.mrp > product.sellingPrice && (
                            <span className="block text-[10px] text-charcoal-light line-through">
                              ₹{product.mrp}
                            </span>
                          )}
                        </td>

                        {/* Stock Level */}
                        <td className="py-3 px-3 whitespace-nowrap">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`font-bold ${
                                isOutOfStock
                                  ? "text-rose-600"
                                  : isLowStock
                                  ? "text-promo"
                                  : "text-charcoal"
                              }`}
                            >
                              {product.stock} units
                            </span>

                            {isOutOfStock ? (
                              <span className="bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-bold px-1.5 py-0.2 rounded">
                                Out
                              </span>
                            ) : isLowStock ? (
                              <span className="bg-promo-light text-promo border border-promo-border text-[10px] font-bold px-1.5 py-0.2 rounded flex items-center gap-0.5">
                                <AlertTriangle className="w-2.5 h-2.5" />
                                <span>Low</span>
                              </span>
                            ) : null}
                          </div>
                          <span className="text-[10px] text-charcoal-light block">
                            Min: {product.minStock}
                          </span>
                        </td>

                        {/* Status (Clickable Toggle) */}
                        <td className="py-3 px-3 whitespace-nowrap">
                          <button
                            onClick={() => handleToggleStatus(product.id)}
                            className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full border transition active:scale-95 cursor-pointer ${
                              product.status === "Active"
                                ? "bg-green-100 text-green-800 border-green-200 hover:bg-green-200"
                                : "bg-red-100 text-red-800 border-red-200 hover:bg-red-200"
                            }`}
                            title="Click to toggle Active / Inactive"
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                product.status === "Active" ? "bg-green-600" : "bg-red-600"
                              }`}
                            />
                            <span>{product.status}</span>
                          </button>
                        </td>

                        {/* Actions */}
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1">
                            <button
                              onClick={() => handleOpenEditModal(product)}
                              className="p-1.5 rounded-lg border border-borderNeutral text-charcoal hover:text-leaf-700 hover:bg-leaf-50 transition"
                              title="Edit product details"
                              aria-label="Edit product"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>

                            <button
                              onClick={() => setProductToDelete(product)}
                              className="p-1.5 rounded-lg border border-borderNeutral text-charcoal hover:text-rose-600 hover:bg-rose-50 transition"
                              title="Delete product"
                              aria-label="Delete product"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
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
                const isLowStock = product.stock <= product.minStock;

                return (
                  <div key={product.id} className="p-3.5 space-y-2.5">
                    <div className="flex items-start gap-3">
                      <div className="relative w-14 h-14 bg-cream rounded-lg overflow-hidden shrink-0 border border-borderNeutral">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-grow">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] text-charcoal-muted uppercase font-bold">
                            {product.sku}
                          </span>
                          <button
                            onClick={() => handleToggleStatus(product.id)}
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                              product.status === "Active"
                                ? "bg-green-100 text-green-800 border-green-200 hover:bg-green-200"
                                : "bg-red-100 text-red-800 border-red-200 hover:bg-red-200"
                            }`}
                          >
                            {product.status}
                          </button>
                        </div>

                        <h4 className="font-semibold text-charcoal text-xs leading-snug line-clamp-2 mt-0.5">
                          {product.name}
                        </h4>
                        <div className="text-[11px] text-charcoal-muted mt-0.5">
                          <span className="font-medium text-leaf-700">{product.brand}</span>
                          <span className="mx-1">•</span>
                          <span>{product.unit}</span>
                        </div>
                      </div>
                    </div>

                    {/* Stock & Price Strip */}
                    <div className="flex items-center justify-between bg-cream/50 p-2 rounded-lg border border-borderNeutral/80 text-xs">
                      <div>
                        <span className="text-[10px] text-charcoal-light block">Price</span>
                        <div className="flex items-baseline gap-1">
                          <span className="font-bold text-charcoal">₹{product.sellingPrice}</span>
                          {product.mrp > product.sellingPrice && (
                            <span className="text-[10px] text-charcoal-light line-through">
                              ₹{product.mrp}
                            </span>
                          )}
                        </div>
                      </div>

                      <div>
                        <span className="text-[10px] text-charcoal-light block">Stock</span>
                        <div className="flex items-center gap-1 font-semibold text-charcoal">
                          <span>{product.stock} units</span>
                          {isLowStock && (
                            <span className="bg-promo-light text-promo border border-promo-border text-[9px] font-bold px-1 rounded">
                              Low
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Mobile Actions */}
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleOpenEditModal(product)}
                          className="p-1.5 rounded-md bg-white border border-borderNeutral text-charcoal hover:text-leaf-700"
                          aria-label="Edit product"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setProductToDelete(product)}
                          className="p-1.5 rounded-md bg-white border border-borderNeutral text-charcoal hover:text-rose-600"
                          aria-label="Delete product"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Add / Edit Product Modal */}
      <ProductFormModal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setProductToEdit(null);
        }}
        onSave={handleSaveProduct}
        productToEdit={productToEdit}
      />

      {/* Delete Confirmation Modal */}
      <DeleteProductModal
        isOpen={Boolean(productToDelete)}
        onClose={() => setProductToDelete(null)}
        onConfirm={handleDeleteConfirm}
        product={productToDelete}
      />
    </div>
  );
}
