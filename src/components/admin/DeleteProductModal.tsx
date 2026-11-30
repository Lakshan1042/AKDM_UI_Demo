"use client";

import React from "react";
import { AdminProduct } from "@/types/admin";
import { Trash2, AlertTriangle, X } from "lucide-react";
import Image from "next/image";

interface DeleteProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (productId: string) => void;
  product: AdminProduct | null;
}

export default function DeleteProductModal({
  isOpen,
  onClose,
  onConfirm,
  product,
}: DeleteProductModalProps) {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/40 transition-opacity" onClick={onClose} />

      {/* Modal Dialog */}
      <div className="relative bg-white rounded-xl shadow-2xl max-w-md w-full p-5 border border-borderNeutral z-10 text-xs text-charcoal">
        <div className="flex items-center justify-between border-b border-borderNeutral pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-sm text-charcoal">Confirm Product Deletion</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-charcoal-light hover:text-charcoal hover:bg-cream transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Product Details Pill */}
        <div className="bg-cream/60 border border-borderNeutral rounded-lg p-3 flex items-center gap-3 mb-4">
          <div className="relative w-12 h-12 bg-white rounded overflow-hidden shrink-0 border border-borderNeutral">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0 flex-grow">
            <h4 className="font-semibold text-charcoal truncate" title={product.name}>
              {product.name}
            </h4>
            <div className="flex items-center gap-2 text-[11px] text-charcoal-muted mt-0.5">
              <span className="font-mono">{product.sku}</span>
              <span>•</span>
              <span>₹{product.sellingPrice}</span>
              <span>•</span>
              <span>Stock: {product.stock}</span>
            </div>
          </div>
        </div>

        <p className="text-xs text-charcoal-muted leading-relaxed mb-5">
          Are you sure you want to delete this product from the catalogue? This will remove it from the active inventory list and customer storefront.
        </p>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-borderNeutral text-charcoal hover:bg-cream text-xs font-semibold transition"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(product.id)}
            className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition shadow-sm flex items-center gap-1.5 active:scale-95"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete Product</span>
          </button>
        </div>
      </div>
    </div>
  );
}
