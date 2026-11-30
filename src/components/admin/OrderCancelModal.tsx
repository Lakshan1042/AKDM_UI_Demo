"use client";

import React, { useState } from "react";
import { AdminOrder } from "@/types/admin";
import { AlertTriangle, X, Ban } from "lucide-react";

interface OrderCancelModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: AdminOrder | null;
  onConfirmCancel: (orderId: string, reason: string) => void;
}

const CANCEL_REASONS = [
  "Customer requested cancellation",
  "Item out of stock / Unfulfillable",
  "Delivery address unreachable",
  "Duplicate order placed by customer",
  "Payment authorization failed",
  "Other store cancellation reason",
];

export default function OrderCancelModal({
  isOpen,
  onClose,
  order,
  onConfirmCancel,
}: OrderCancelModalProps) {
  const [selectedReason, setSelectedReason] = useState(CANCEL_REASONS[0]);
  const [customReason, setCustomReason] = useState("");

  if (!isOpen || !order) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalReason = selectedReason.includes("Other") && customReason.trim()
      ? customReason.trim()
      : selectedReason;
    onConfirmCancel(order.id, finalReason);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/40 transition-opacity" onClick={onClose} />

      {/* Modal Dialog */}
      <div className="relative bg-white rounded-xl shadow-2xl max-w-md w-full p-4 sm:p-5 border border-borderNeutral z-10 text-xs text-charcoal animate-scale-up">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-borderNeutral pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-sm text-charcoal">Cancel Customer Order</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-charcoal-light hover:text-charcoal hover:bg-cream transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Order Details Summary Box */}
        <div className="bg-cream/60 border border-borderNeutral rounded-lg p-3 mb-4 space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-mono font-bold text-xs text-charcoal">{order.id}</span>
            <span className="font-bold text-xs text-charcoal">₹{order.totalAmount}</span>
          </div>
          <div className="text-[11px] text-charcoal-muted">
            Customer: <strong className="text-charcoal">{order.customerName}</strong> • {order.customerArea}
          </div>
          <div className="text-[10px] text-charcoal-light">
            Items: {order.itemsCount} products • {order.paymentMethod} ({order.paymentStatus})
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-bold text-charcoal-muted uppercase tracking-wider mb-1.5">
              Reason for Cancellation <span className="text-rose-500">*</span>
            </label>
            <select
              value={selectedReason}
              onChange={(e) => setSelectedReason(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-cream-50 border border-borderNeutral text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-rose-500 cursor-pointer"
            >
              {CANCEL_REASONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>

            {selectedReason.includes("Other") && (
              <input
                type="text"
                value={customReason}
                onChange={(e) => setCustomReason(e.target.value)}
                placeholder="Specify reason..."
                className="mt-2 w-full px-3 py-1.5 rounded-lg bg-white border border-borderNeutral text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-rose-500 transition"
                required
              />
            )}
          </div>

          <p className="text-xs text-charcoal-muted leading-relaxed">
            Are you sure you want to cancel this order? This will halt fulfillment and mark the order as Cancelled in the management portal.
          </p>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-borderNeutral">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-borderNeutral text-charcoal hover:bg-cream text-xs font-semibold transition"
            >
              Back
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition shadow-sm flex items-center gap-1.5 active:scale-95"
            >
              <Ban className="w-3.5 h-3.5" />
              <span>Confirm Cancellation</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
