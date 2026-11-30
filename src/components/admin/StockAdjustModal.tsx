"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { AdminProduct } from "@/types/admin";
import {
  X,
  Plus,
  Minus,
  AlertTriangle,
  ArrowRight,
  Package,
  Layers,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

interface StockAdjustModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: AdminProduct | null;
  onConfirm: (
    productId: string,
    adjustmentType: "Added" | "Removed",
    quantity: number,
    reason: string
  ) => void;
}

const ADD_REASONS = [
  "Supplier shipment / Morning delivery",
  "Warehouse / Backroom replenishment",
  "Physical inventory count correction (+)",
  "Customer return (unopened)",
  "Other / Custom intake",
];

const REMOVE_REASONS = [
  "Damaged packaging / Breakage",
  "Expired product / Past shelf-life",
  "Physical inventory count shortage (-)",
  "Store use / Sampling",
  "Customer return to vendor",
  "Other / Loss or write-off",
];

export default function StockAdjustModal({
  isOpen,
  onClose,
  product,
  onConfirm,
}: StockAdjustModalProps) {
  const [adjustmentType, setAdjustmentType] = useState<"Added" | "Removed">("Added");
  const [quantity, setQuantity] = useState<string>("10");
  const [selectedReason, setSelectedReason] = useState<string>(ADD_REASONS[0]);
  const [customReason, setCustomReason] = useState<string>("");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (isOpen) {
      setAdjustmentType("Added");
      setQuantity("10");
      setSelectedReason(ADD_REASONS[0]);
      setCustomReason("");
      setError("");
    }
  }, [isOpen, product]);

  // When switching between Add and Remove, update default reason
  const handleTypeChange = (type: "Added" | "Removed") => {
    setAdjustmentType(type);
    setSelectedReason(type === "Added" ? ADD_REASONS[0] : REMOVE_REASONS[0]);
    setError("");
  };

  if (!isOpen || !product) return null;

  const numQty = parseInt(quantity, 10);
  const isValidQty = !isNaN(numQty) && numQty > 0 && Number.isInteger(numQty);
  const currentStock = product.stock;
  const resultingStock = isValidQty
    ? adjustmentType === "Added"
      ? currentStock + numQty
      : currentStock - numQty
    : currentStock;

  const isNegative = resultingStock < 0;

  // Determine resulting stock status
  const getResultingStatus = () => {
    if (resultingStock <= 0) return { label: "Out of Stock", color: "text-rose-600 bg-rose-50 border-rose-200" };
    if (resultingStock <= product.minStock) return { label: "Low Stock", color: "text-promo bg-promo-light border-promo-border" };
    return { label: "In Stock", color: "text-leaf-800 bg-leaf-100 border-leaf-200" };
  };

  const statusInfo = getResultingStatus();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidQty) {
      setError("Please enter a valid whole number greater than 0.");
      return;
    }

    if (isNegative) {
      setError(`Cannot remove ${numQty} units. Current stock is only ${currentStock} units.`);
      return;
    }

    const finalReason = selectedReason.includes("Other") && customReason.trim()
      ? customReason.trim()
      : selectedReason;

    onConfirm(product.id, adjustmentType, numQty, finalReason);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/40 transition-opacity" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative bg-white rounded-xl shadow-2xl max-w-lg w-full border border-borderNeutral z-10 text-xs text-charcoal overflow-hidden animate-scale-up">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-borderNeutral bg-white">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-leaf-100 text-leaf border border-leaf-200 flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-charcoal">Stock Adjustment</h3>
              <p className="text-[11px] text-charcoal-muted">Update inventory levels & track movement reasons</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-charcoal-light hover:text-charcoal hover:bg-cream transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-4">
          {/* Product Overview Pill */}
          <div className="bg-cream/60 border border-borderNeutral rounded-lg p-3 flex items-center gap-3">
            <div className="relative w-12 h-12 bg-white rounded-md overflow-hidden shrink-0 border border-borderNeutral">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-grow">
              <h4 className="font-semibold text-charcoal text-xs truncate" title={product.name}>
                {product.name}
              </h4>
              <div className="flex items-center gap-2 text-[11px] text-charcoal-muted mt-0.5">
                <span className="font-mono text-[10px] font-bold text-leaf-700">{product.sku}</span>
                <span>•</span>
                <span>{product.category}</span>
                <span>•</span>
                <span>{product.unit}</span>
              </div>
            </div>
            <div className="text-right shrink-0">
              <span className="text-[10px] text-charcoal-light block">Current Stock</span>
              <span className="font-extrabold text-sm text-charcoal">{product.stock} units</span>
            </div>
          </div>

          {/* Adjustment Type Selector */}
          <div>
            <label className="block text-[11px] font-bold text-charcoal-muted uppercase tracking-wider mb-1.5">
              Adjustment Type <span className="text-rose-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleTypeChange("Added")}
                className={`py-2.5 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
                  adjustmentType === "Added"
                    ? "bg-leaf text-white border-leaf shadow-sm"
                    : "bg-cream-50 border-borderNeutral text-charcoal hover:bg-cream"
                }`}
              >
                <Plus className="w-4 h-4" />
                <span>Add Stock (+)</span>
              </button>

              <button
                type="button"
                onClick={() => handleTypeChange("Removed")}
                className={`py-2.5 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
                  adjustmentType === "Removed"
                    ? "bg-rose-600 text-white border-rose-600 shadow-sm"
                    : "bg-cream-50 border-borderNeutral text-charcoal hover:bg-cream"
                }`}
              >
                <Minus className="w-4 h-4" />
                <span>Remove Stock (-)</span>
              </button>
            </div>
          </div>

          {/* Quantity & Quick Chips */}
          <div>
            <label className="block text-[11px] font-bold text-charcoal-muted uppercase tracking-wider mb-1.5">
              Adjustment Quantity (Units) <span className="text-rose-500">*</span>
            </label>
            <div className="space-y-2">
              <input
                type="number"
                min="1"
                step="1"
                value={quantity}
                onChange={(e) => {
                  setQuantity(e.target.value);
                  setError("");
                }}
                placeholder="Enter unit count"
                className="w-full px-3 py-2 rounded-lg bg-cream-50 border border-borderNeutral text-xs text-charcoal font-semibold focus:outline-none focus:ring-2 focus:ring-leaf focus:bg-white transition"
              />

              {/* Quick Select Buttons */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[10px] text-charcoal-light mr-1">Quick pick:</span>
                {[5, 10, 25, 50].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => {
                      setQuantity(val.toString());
                      setError("");
                    }}
                    className="px-2 py-0.5 rounded border border-borderNeutral bg-white text-[11px] font-semibold text-charcoal hover:bg-cream transition"
                  >
                    {adjustmentType === "Added" ? `+${val}` : `-${val}`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Reason Selection */}
          <div>
            <label className="block text-[11px] font-bold text-charcoal-muted uppercase tracking-wider mb-1.5">
              Adjustment Reason <span className="text-rose-500">*</span>
            </label>
            <select
              value={selectedReason}
              onChange={(e) => setSelectedReason(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-cream-50 border border-borderNeutral text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-leaf cursor-pointer"
            >
              {(adjustmentType === "Added" ? ADD_REASONS : REMOVE_REASONS).map((reason) => (
                <option key={reason} value={reason}>
                  {reason}
                </option>
              ))}
            </select>

            {/* Custom reason input if "Other" is chosen */}
            {selectedReason.includes("Other") && (
              <input
                type="text"
                value={customReason}
                onChange={(e) => setCustomReason(e.target.value)}
                placeholder="Please specify custom reason..."
                className="mt-2 w-full px-3 py-1.5 rounded-lg bg-white border border-borderNeutral text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-leaf transition"
              />
            )}
          </div>

          {/* Resulting Stock Preview Box */}
          <div className="bg-cream/40 border border-borderNeutral rounded-lg p-3 space-y-2">
            <span className="text-[10px] font-bold text-charcoal-light uppercase tracking-wider block">
              Stock Calculation Preview
            </span>

            <div className="flex items-center justify-between text-xs">
              <div className="text-center">
                <span className="text-[10px] text-charcoal-light block">Current</span>
                <span className="font-bold text-charcoal">{currentStock}</span>
              </div>

              <div className="text-charcoal-light font-bold">
                {adjustmentType === "Added" ? "+" : "-"}
              </div>

              <div className="text-center">
                <span className="text-[10px] text-charcoal-light block">Change</span>
                <span
                  className={`font-bold ${
                    adjustmentType === "Added" ? "text-leaf-700" : "text-rose-600"
                  }`}
                >
                  {isValidQty ? numQty : 0}
                </span>
              </div>

              <ArrowRight className="w-4 h-4 text-charcoal-light" />

              <div className="text-center">
                <span className="text-[10px] text-charcoal-light block">New Balance</span>
                <span
                  className={`font-extrabold text-sm ${
                    isNegative ? "text-rose-600" : "text-charcoal"
                  }`}
                >
                  {resultingStock} units
                </span>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-charcoal-light block">Status</span>
                <span
                  className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusInfo.color}`}
                >
                  {statusInfo.label}
                </span>
              </div>
            </div>

            {/* Threshold reference */}
            <div className="text-[10px] text-charcoal-light pt-1 border-t border-borderNeutral/50 flex justify-between">
              <span>Min Stock Threshold: <strong>{product.minStock} units</strong></span>
              {resultingStock <= product.minStock && resultingStock > 0 && (
                <span className="text-promo font-semibold">⚠️ Will trigger Low Stock alert</span>
              )}
              {resultingStock === 0 && (
                <span className="text-rose-600 font-semibold">⚠️ Item will become Out of Stock</span>
              )}
            </div>
          </div>

          {/* Error Message Alert */}
          {(error || isNegative) && (
            <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>
                {error ||
                  `Cannot remove ${numQty} units. Maximum removable amount is ${currentStock} units.`}
              </span>
            </div>
          )}

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-borderNeutral">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-borderNeutral text-charcoal hover:bg-cream text-xs font-semibold transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isNegative || !isValidQty}
              className={`px-4 py-2 rounded-lg text-white text-xs font-bold transition shadow-sm flex items-center gap-1.5 active:scale-95 ${
                isNegative || !isValidQty
                  ? "bg-charcoal-light cursor-not-allowed opacity-50"
                  : adjustmentType === "Added"
                  ? "bg-leaf hover:bg-leaf-600"
                  : "bg-rose-600 hover:bg-rose-700"
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>
                Confirm {adjustmentType === "Added" ? "Stock Addition" : "Stock Removal"}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
