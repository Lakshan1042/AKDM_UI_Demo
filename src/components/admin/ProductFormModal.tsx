"use client";

import React, { useState, useEffect } from "react";
import { AdminProduct } from "@/types/admin";
import { X, Image as ImageIcon, Check, AlertCircle } from "lucide-react";

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: AdminProduct) => void;
  productToEdit?: AdminProduct | null;
}

const CATEGORIES = [
  "Rice & Atta",
  "Dairy & Eggs",
  "Fruits & Vegetables",
  "Snacks",
  "Beverages",
  "Household Essentials",
  "Personal Care",
];

// Preset sample verified images from the store catalogue
const PRESET_IMAGES = [
  { label: "Atta / Flour", url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&auto=format&fit=crop&q=80" },
  { label: "Milk / Dairy", url: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&auto=format&fit=crop&q=80" },
  { label: "Sunflower Oil", url: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&auto=format&fit=crop&q=80" },
  { label: "Salt / Spices", url: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500&auto=format&fit=crop&q=80" },
  { label: "Biscuits", url: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500&auto=format&fit=crop&q=80" },
  { label: "Coffee", url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=80" },
  { label: "Butter", url: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=500&auto=format&fit=crop&q=80" },
  { label: "Tomatoes", url: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&auto=format&fit=crop&q=80" },
  { label: "Onions", url: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=500&auto=format&fit=crop&q=80" },
  { label: "Detergent", url: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=500&auto=format&fit=crop&q=80" },
  { label: "Rice", url: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&auto=format&fit=crop&q=80" },
  { label: "Handwash", url: "https://images.unsplash.com/photo-1584483766114-2cea6facdf57?w=500&auto=format&fit=crop&q=80" },
];

export default function ProductFormModal({
  isOpen,
  onClose,
  onSave,
  productToEdit,
}: ProductFormModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    sku: "",
    category: CATEGORIES[0],
    unit: "1 kg",
    sellingPrice: "",
    mrp: "",
    stock: "25",
    minStock: "10",
    status: "Active" as "Active" | "Inactive",
    image: PRESET_IMAGES[0].url,
    description: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (productToEdit) {
      setFormData({
        name: productToEdit.name,
        brand: productToEdit.brand || "",
        sku: productToEdit.sku,
        category: productToEdit.category,
        unit: productToEdit.unit,
        sellingPrice: productToEdit.sellingPrice.toString(),
        mrp: productToEdit.mrp ? productToEdit.mrp.toString() : "",
        stock: productToEdit.stock.toString(),
        minStock: productToEdit.minStock ? productToEdit.minStock.toString() : "10",
        status: productToEdit.status,
        image: productToEdit.image || PRESET_IMAGES[0].url,
        description: productToEdit.description || "",
      });
    } else {
      // Default auto-generated SKU for new item
      const randomNum = Math.floor(100 + Math.random() * 900);
      setFormData({
        name: "",
        brand: "",
        sku: `AKDM-PRD-${randomNum}`,
        category: CATEGORIES[0],
        unit: "1 kg",
        sellingPrice: "",
        mrp: "",
        stock: "25",
        minStock: "10",
        status: "Active",
        image: PRESET_IMAGES[0].url,
        description: "",
      });
    }
    setErrors({});
  }, [productToEdit, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const errs: Record<string, string> = {};

    if (!formData.name.trim()) {
      errs.name = "Product name is required";
    }
    if (!formData.sku.trim()) {
      errs.sku = "SKU is required";
    }
    if (!formData.category) {
      errs.category = "Category is required";
    }
    if (!formData.sellingPrice || isNaN(Number(formData.sellingPrice)) || Number(formData.sellingPrice) <= 0) {
      errs.sellingPrice = "Valid selling price greater than ₹0 is required";
    }
    if (formData.mrp && (isNaN(Number(formData.mrp)) || Number(formData.mrp) < Number(formData.sellingPrice))) {
      errs.mrp = "MRP must be equal to or greater than selling price";
    }
    if (formData.stock === "" || isNaN(Number(formData.stock)) || Number(formData.stock) < 0) {
      errs.stock = "Valid stock quantity is required";
    }
    if (formData.minStock === "" || isNaN(Number(formData.minStock)) || Number(formData.minStock) < 0) {
      errs.minStock = "Valid minimum threshold is required";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const savedProduct: AdminProduct = {
      id: productToEdit ? productToEdit.id : `prod-${Date.now()}`,
      name: formData.name.trim(),
      brand: formData.brand.trim() || "AKDM Supermarket",
      sku: formData.sku.trim().toUpperCase(),
      category: formData.category,
      unit: formData.unit.trim() || "1 unit",
      sellingPrice: Number(formData.sellingPrice),
      mrp: formData.mrp ? Number(formData.mrp) : Number(formData.sellingPrice),
      stock: Number(formData.stock),
      minStock: Number(formData.minStock),
      status: formData.status,
      image: formData.image.trim() || PRESET_IMAGES[0].url,
      description: formData.description.trim(),
    };

    onSave(savedProduct);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/40 transition-opacity" onClick={onClose} />

      {/* Modal Dialog */}
      <div className="relative bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[92vh] flex flex-col z-10 border border-borderNeutral overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-borderNeutral bg-cream flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-charcoal">
              {productToEdit ? "Edit Product" : "Add New Product"}
            </h2>
            <p className="text-xs text-charcoal-muted">
              {productToEdit
                ? `Updating details for SKU: ${productToEdit.sku}`
                : "Enter catalogue details and stock information for this grocery product."}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-charcoal-light hover:text-charcoal hover:bg-cream-200 transition"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body (Scrollable) */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 overflow-y-auto space-y-4 text-xs text-charcoal flex-grow">
          {/* Row 1: Name and Brand */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2 space-y-1">
              <label className="font-semibold text-charcoal block">
                Product Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Aashirvaad Superior MP Sharbati Atta"
                className={`w-full px-3 py-2 rounded-lg bg-white border text-xs text-charcoal placeholder:text-charcoal-light focus:outline-none focus:ring-2 focus:ring-leaf ${
                  errors.name ? "border-rose-400 bg-rose-50/20" : "border-borderNeutral"
                }`}
              />
              {errors.name && <p className="text-[11px] text-rose-600 font-medium">{errors.name}</p>}
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-charcoal block">Brand</label>
              <input
                type="text"
                value={formData.brand}
                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                placeholder="e.g. Aashirvaad"
                className="w-full px-3 py-2 rounded-lg bg-white border border-borderNeutral text-xs text-charcoal placeholder:text-charcoal-light focus:outline-none focus:ring-2 focus:ring-leaf"
              />
            </div>
          </div>

          {/* Row 2: SKU, Category, and Unit */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-charcoal block">
                SKU Code <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={formData.sku}
                onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                placeholder="AKDM-ATT-001"
                className={`w-full px-3 py-2 rounded-lg bg-white border font-mono text-xs text-charcoal uppercase focus:outline-none focus:ring-2 focus:ring-leaf ${
                  errors.sku ? "border-rose-400 bg-rose-50/20" : "border-borderNeutral"
                }`}
              />
              {errors.sku && <p className="text-[11px] text-rose-600 font-medium">{errors.sku}</p>}
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-charcoal block">
                Category <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-white border border-borderNeutral text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-leaf cursor-pointer"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-charcoal block">Unit / Pack Size</label>
              <input
                type="text"
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                placeholder="e.g. 5 kg, 500 ml, Pack of 4"
                className="w-full px-3 py-2 rounded-lg bg-white border border-borderNeutral text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-leaf"
              />
            </div>
          </div>

          {/* Row 3: Pricing (Selling Price & MRP) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-cream/50 rounded-lg border border-borderNeutral">
            <div className="space-y-1">
              <label className="font-semibold text-charcoal block">
                Selling Price (₹) <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-muted font-bold">₹</span>
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  value={formData.sellingPrice}
                  onChange={(e) => setFormData({ ...formData, sellingPrice: e.target.value })}
                  placeholder="245"
                  className={`w-full pl-7 pr-3 py-2 rounded-lg bg-white border text-xs text-charcoal font-bold focus:outline-none focus:ring-2 focus:ring-leaf ${
                    errors.sellingPrice ? "border-rose-400 bg-rose-50/20" : "border-borderNeutral"
                  }`}
                />
              </div>
              {errors.sellingPrice && (
                <p className="text-[11px] text-rose-600 font-medium">{errors.sellingPrice}</p>
              )}
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-charcoal block">MRP (₹) [Optional]</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-light font-bold">₹</span>
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  value={formData.mrp}
                  onChange={(e) => setFormData({ ...formData, mrp: e.target.value })}
                  placeholder="285"
                  className={`w-full pl-7 pr-3 py-2 rounded-lg bg-white border text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-leaf ${
                    errors.mrp ? "border-rose-400 bg-rose-50/20" : "border-borderNeutral"
                  }`}
                />
              </div>
              {errors.mrp && <p className="text-[11px] text-rose-600 font-medium">{errors.mrp}</p>}
            </div>
          </div>

          {/* Row 4: Stock Quantity & Threshold */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-charcoal block">Current Stock Quantity</label>
              <input
                type="number"
                min="0"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                className={`w-full px-3 py-2 rounded-lg bg-white border text-xs text-charcoal font-semibold focus:outline-none focus:ring-2 focus:ring-leaf ${
                  errors.stock ? "border-rose-400" : "border-borderNeutral"
                }`}
              />
              {errors.stock && <p className="text-[11px] text-rose-600 font-medium">{errors.stock}</p>}
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-charcoal block">Minimum Stock Threshold</label>
              <input
                type="number"
                min="1"
                value={formData.minStock}
                onChange={(e) => setFormData({ ...formData, minStock: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-white border border-borderNeutral text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-leaf"
              />
              <span className="text-[10px] text-charcoal-light">Alert triggered when stock falls below this</span>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-charcoal block">Catalogue Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as "Active" | "Inactive" })}
                className="w-full px-3 py-2 rounded-lg bg-white border border-borderNeutral text-xs text-charcoal font-semibold focus:outline-none focus:ring-2 focus:ring-leaf cursor-pointer"
              >
                <option value="Active">Active (Visible in Store)</option>
                <option value="Inactive">Inactive (Hidden)</option>
              </select>
            </div>
          </div>

          {/* Row 5: Product Image URL & Presets */}
          <div className="space-y-1.5 pt-1">
            <label className="font-semibold text-charcoal block">Product Image URL</label>
            <input
              type="text"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              placeholder="Enter image URL or pick a verified preset below..."
              className="w-full px-3 py-2 rounded-lg bg-white border border-borderNeutral text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-leaf"
            />

            {/* Quick preset thumbnail chips */}
            <div>
              <span className="text-[10px] text-charcoal-muted font-medium block mb-1">
                Or select a preset supermarket grocery photo:
              </span>
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
                {PRESET_IMAGES.map((preset) => {
                  const isSelected = formData.image === preset.url;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setFormData({ ...formData, image: preset.url })}
                      className={`px-2 py-1 rounded text-[10px] font-semibold whitespace-nowrap transition border ${
                        isSelected
                          ? "bg-leaf text-white border-leaf"
                          : "bg-cream text-charcoal border-borderNeutral hover:bg-cream-200"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Row 6: Description */}
          <div className="space-y-1">
            <label className="font-semibold text-charcoal block">Description / Notes</label>
            <textarea
              rows={2}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Key product highlights, shelf life, or origin..."
              className="w-full px-3 py-2 rounded-lg bg-white border border-borderNeutral text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-leaf"
            />
          </div>

          {/* Footer Actions */}
          <div className="pt-3 border-t border-borderNeutral flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-borderNeutral text-charcoal hover:bg-cream text-xs font-semibold transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-leaf hover:bg-leaf-600 text-white text-xs font-bold transition shadow-sm active:scale-95"
            >
              {productToEdit ? "Save Changes" : "Add to Catalogue"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
