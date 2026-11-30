"use client";

import React from "react";
import Image from "next/image";
import { AdminOrder, AdminOrderStatus } from "@/types/admin";
import {
  X,
  Package,
  Calendar,
  Clock,
  Phone,
  Mail,
  MapPin,
  CreditCard,
  Truck,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  RotateCcw,
  Ban,
  FileText,
  User,
  ShoppingBag
} from "lucide-react";

interface OrderDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: AdminOrder | null;
  onUpdateStatus: (orderId: string, nextStatus: AdminOrderStatus) => void;
  onRequestCancel: (order: AdminOrder) => void;
}

const LIFECYCLE_STEPS: AdminOrderStatus[] = [
  "Pending",
  "Confirmed",
  "Processing",
  "Out for Delivery",
  "Delivered",
];

export default function OrderDetailsModal({
  isOpen,
  onClose,
  order,
  onUpdateStatus,
  onRequestCancel,
}: OrderDetailsModalProps) {
  if (!isOpen || !order) return null;

  const currentStepIndex = LIFECYCLE_STEPS.indexOf(order.status);
  const isCancelled = order.status === "Cancelled";

  // Next status in lifecycle
  const getNextStatus = (): AdminOrderStatus | null => {
    switch (order.status) {
      case "Pending":
        return "Confirmed";
      case "Confirmed":
        return "Processing";
      case "Processing":
        return "Out for Delivery";
      case "Out for Delivery":
        return "Delivered";
      default:
        return null;
    }
  };

  const nextStatus = getNextStatus();

  // Status badge styling helper
  const getStatusBadge = (status: AdminOrderStatus) => {
    switch (status) {
      case "Delivered":
        return "bg-leaf-100 text-leaf-800 border-leaf-200";
      case "Out for Delivery":
        return "bg-amber-100 text-amber-800 border-amber-200";
      case "Processing":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "Confirmed":
        return "bg-cream text-charcoal border-borderNeutral";
      case "Pending":
        return "bg-promo-light text-promo border-promo-border";
      case "Cancelled":
        return "bg-rose-50 text-rose-700 border-rose-200";
      default:
        return "bg-cream text-charcoal border-borderNeutral";
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/40 transition-opacity" onClick={onClose} />

      {/* Modal Dialog */}
      <div className="relative bg-white rounded-xl shadow-2xl max-w-3xl w-full border border-borderNeutral z-10 text-xs text-charcoal overflow-hidden animate-scale-up flex flex-col max-h-[92vh]">
        {/* 1. Modal Top Bar */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-borderNeutral bg-white shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-leaf-100 text-leaf border border-leaf-200 flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm sm:text-base text-charcoal tracking-tight">
                  {order.id}
                </h3>
                <span
                  className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${getStatusBadge(
                    order.status
                  )}`}
                >
                  {order.status}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-charcoal-muted mt-0.5">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-charcoal-light" />
                  <span>{order.orderDate}</span>
                </span>
                <span>•</span>
                <span>{order.itemsCount} Items</span>
                <span>•</span>
                <span className="font-bold text-charcoal">₹{order.totalAmount}</span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-charcoal-light hover:text-charcoal hover:bg-cream transition"
            aria-label="Close details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 2. Status Lifecycle Controller Strip */}
        <div className="bg-cream/40 px-4 sm:px-5 py-3 border-b border-borderNeutral flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-bold text-charcoal-muted uppercase tracking-wider">
              Update Status:
            </span>
            <select
              value={order.status}
              onChange={(e) => onUpdateStatus(order.id, e.target.value as AdminOrderStatus)}
              className="px-2.5 py-1.5 rounded-lg bg-white border border-borderNeutral text-xs font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-leaf cursor-pointer"
            >
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Processing">Processing</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          {/* Quick Action Progression Buttons */}
          <div className="flex items-center gap-2">
            {!isCancelled && nextStatus && (
              <button
                onClick={() => onUpdateStatus(order.id, nextStatus)}
                className="bg-leaf hover:bg-leaf-600 text-white font-bold px-3.5 py-1.5 rounded-lg text-xs transition shadow-sm flex items-center gap-1.5 active:scale-95"
              >
                <span>Advance to {nextStatus}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}

            {!isCancelled && order.status !== "Delivered" && (
              <button
                onClick={() => onRequestCancel(order)}
                className="bg-white hover:bg-rose-50 border border-borderNeutral hover:border-rose-300 text-rose-600 font-semibold px-3 py-1.5 rounded-lg text-xs transition flex items-center gap-1"
                title="Cancel this order"
              >
                <Ban className="w-3 h-3" />
                <span>Cancel Order</span>
              </button>
            )}

            {order.status === "Delivered" && (
              <span className="inline-flex items-center gap-1 text-leaf-800 font-bold bg-leaf-100 border border-leaf-200 px-3 py-1.5 rounded-lg text-xs">
                <CheckCircle2 className="w-3.5 h-3.5 text-leaf" />
                <span>Fulfillment Completed</span>
              </span>
            )}
          </div>
        </div>

        {/* 3. Modal Body (Scrollable) */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-grow">
          {/* Order Lifecycle Visual Timeline */}
          <div className="bg-white border border-borderNeutral rounded-xl p-3.5 sm:p-4 shadow-2xs">
            <span className="text-[10px] font-bold text-charcoal-muted uppercase tracking-wider block mb-3">
              Fulfillment Timeline
            </span>

            {isCancelled ? (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg flex items-center gap-2.5 text-rose-800">
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-xs">Order Cancelled</h4>
                  <p className="text-[11px] text-rose-700 mt-0.5">
                    This order was cancelled and removed from active fulfillment pipeline.
                  </p>
                </div>
              </div>
            ) : (
              <div className="relative flex items-center justify-between">
                {/* Connecting Line */}
                <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-0.5 bg-borderNeutral -z-0" />
                <div
                  className="absolute left-4 top-1/2 -translate-y-1/2 h-0.5 bg-leaf transition-all duration-300 -z-0"
                  style={{
                    width: `${Math.max(0, (currentStepIndex / (LIFECYCLE_STEPS.length - 1)) * 100)}%`,
                  }}
                />

                {/* Steps */}
                {LIFECYCLE_STEPS.map((step, idx) => {
                  const isCompleted = idx <= currentStepIndex;
                  const isCurrent = idx === currentStepIndex;

                  return (
                    <div key={step} className="flex flex-col items-center relative z-10">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-[11px] transition ${
                          isCurrent
                            ? "bg-leaf text-white ring-4 ring-leaf-100 shadow-sm"
                            : isCompleted
                            ? "bg-leaf text-white"
                            : "bg-white border-2 border-borderNeutral text-charcoal-light"
                        }`}
                      >
                        {isCompleted && !isCurrent ? (
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        ) : (
                          idx + 1
                        )}
                      </div>
                      <span
                        className={`text-[10px] mt-1.5 text-center font-medium ${
                          isCurrent
                            ? "font-bold text-charcoal"
                            : isCompleted
                            ? "text-charcoal"
                            : "text-charcoal-light"
                        }`}
                      >
                        {step}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Two-Column Grid: Customer & Delivery Info + Bill Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Customer & Delivery Card */}
            <div className="bg-cream/40 border border-borderNeutral rounded-xl p-3.5 space-y-2.5">
              <span className="text-[10px] font-bold text-charcoal-muted uppercase tracking-wider block">
                Customer & Delivery Information
              </span>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-leaf-700 shrink-0" />
                  <span className="font-bold text-xs text-charcoal">{order.customerName}</span>
                </div>

                <div className="flex items-center gap-2 text-charcoal-muted">
                  <Phone className="w-3.5 h-3.5 text-charcoal-light shrink-0" />
                  <span>{order.customerPhone}</span>
                </div>

                {order.customerEmail && (
                  <div className="flex items-center gap-2 text-charcoal-muted">
                    <Mail className="w-3.5 h-3.5 text-charcoal-light shrink-0" />
                    <span>{order.customerEmail}</span>
                  </div>
                )}

                <div className="flex items-start gap-2 text-charcoal-muted pt-1">
                  <MapPin className="w-3.5 h-3.5 text-leaf-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-charcoal font-medium">{order.deliveryAddress}</span>
                    <span className="text-[11px] text-charcoal-light">{order.customerArea}</span>
                  </div>
                </div>

                {order.deliverySlot && (
                  <div className="flex items-center gap-2 text-charcoal pt-1">
                    <Clock className="w-3.5 h-3.5 text-promo shrink-0" />
                    <span className="text-[11px] font-semibold">Slot: {order.deliverySlot}</span>
                  </div>
                )}

                {order.notes && (
                  <div className="bg-white p-2 rounded border border-borderNeutral text-[11px] text-charcoal-muted mt-2">
                    <strong className="text-charcoal font-medium">Customer Note:</strong> {order.notes}
                  </div>
                )}
              </div>
            </div>

            {/* Billing & Payment Card */}
            <div className="bg-cream/40 border border-borderNeutral rounded-xl p-3.5 space-y-2.5">
              <span className="text-[10px] font-bold text-charcoal-muted uppercase tracking-wider block">
                Billing & Payment Summary
              </span>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-charcoal-muted">
                  <span>Subtotal ({order.itemsCount} items)</span>
                  <span className="font-semibold text-charcoal">₹{order.subtotal}</span>
                </div>

                <div className="flex items-center justify-between text-xs text-charcoal-muted">
                  <span>Delivery Charges</span>
                  <span className="font-semibold text-charcoal">
                    {order.deliveryFee === 0 ? (
                      <span className="text-leaf-700 font-bold">FREE</span>
                    ) : (
                      `₹${order.deliveryFee}`
                    )}
                  </span>
                </div>

                {order.discount > 0 && (
                  <div className="flex items-center justify-between text-xs text-promo">
                    <span>Promotional Discount</span>
                    <span className="font-semibold">-₹{order.discount}</span>
                  </div>
                )}

                <div className="pt-2 border-t border-borderNeutral flex items-center justify-between text-sm font-bold text-charcoal">
                  <span>Final Order Total</span>
                  <span className="text-base font-black text-charcoal">₹{order.totalAmount}</span>
                </div>

                {/* Payment Badge Strip */}
                <div className="pt-2 border-t border-borderNeutral/60 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-charcoal font-medium">
                    <CreditCard className="w-3.5 h-3.5 text-charcoal-light" />
                    <span>{order.paymentMethod}</span>
                  </div>

                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                      order.paymentStatus === "Paid"
                        ? "bg-leaf-100 text-leaf-800 border-leaf-200"
                        : "bg-promo-light text-promo border-promo-border"
                    }`}
                  >
                    Payment: {order.paymentStatus}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4. Items Ordered Table */}
          <div className="bg-white border border-borderNeutral rounded-xl overflow-hidden shadow-2xs">
            <div className="p-3 bg-cream-50 border-b border-borderNeutral flex items-center justify-between">
              <span className="text-[11px] font-bold text-charcoal uppercase tracking-wider">
                Items Ordered ({order.items.length})
              </span>
              <span className="text-[10px] text-charcoal-light">Unit Prices in INR</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-charcoal">
                <thead>
                  <tr className="border-b border-borderNeutral/60 text-[10px] text-charcoal-light uppercase font-bold">
                    <th className="py-2.5 px-3">Product</th>
                    <th className="py-2.5 px-2">Unit</th>
                    <th className="py-2.5 px-2 text-center">Qty</th>
                    <th className="py-2.5 px-3 text-right">Price</th>
                    <th className="py-2.5 px-3 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-borderNeutral/40">
                  {order.items.map((item) => (
                    <tr key={item.id} className="hover:bg-cream-50/40">
                      <td className="py-2.5 px-3">
                        <div className="flex items-center gap-2.5">
                          {item.image && (
                            <div className="relative w-8 h-8 rounded bg-cream overflow-hidden shrink-0 border border-borderNeutral">
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                sizes="32px"
                                className="object-cover"
                              />
                            </div>
                          )}
                          <span className="font-semibold text-charcoal line-clamp-1">{item.name}</span>
                        </div>
                      </td>
                      <td className="py-2.5 px-2 text-charcoal-muted whitespace-nowrap">{item.unit}</td>
                      <td className="py-2.5 px-2 text-center font-bold text-charcoal whitespace-nowrap">
                        {item.quantity}
                      </td>
                      <td className="py-2.5 px-3 text-right text-charcoal-muted whitespace-nowrap">
                        ₹{item.price}
                      </td>
                      <td className="py-2.5 px-3 text-right font-bold text-charcoal whitespace-nowrap">
                        ₹{item.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 5. Footer */}
        <div className="p-3 sm:p-4 border-t border-borderNeutral bg-white flex items-center justify-between shrink-0">
          <span className="text-[11px] text-charcoal-muted">
            Order ID: <strong className="text-charcoal font-mono">{order.id}</strong>
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-borderNeutral bg-cream-50 hover:bg-cream text-charcoal text-xs font-semibold transition"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
}
