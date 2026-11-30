"use client";

import React, { useState, useMemo } from "react";
import { AdminOrder, AdminOrderStatus } from "@/types/admin";
import { useAdminOrders } from "@/hooks/useAdminOrders";
import OrderDetailsModal from "./OrderDetailsModal";
import OrderCancelModal from "./OrderCancelModal";
import {
  ClipboardList,
  Search,
  Filter,
  X,
  RotateCcw,
  Eye,
  CheckCircle2,
  AlertCircle,
  Clock,
  Truck,
  Package,
  IndianRupee,
  CreditCard,
  Ban,
  ArrowUpDown,
  ShoppingBag
} from "lucide-react";

export default function OrderManagement() {
  const { orders, updateOrderStatus } = useAdminOrders();

  // Search & Filters state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const [selectedPaymentStatus, setSelectedPaymentStatus] = useState<string>("All");
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "amount-high" | "amount-low">("newest");

  // Modal states
  const [selectedOrderForDetails, setSelectedOrderForDetails] = useState<AdminOrder | null>(null);
  const [selectedOrderForCancel, setSelectedOrderForCancel] = useState<AdminOrder | null>(null);

  // Toast message
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Dynamic summary calculations
  const summary = useMemo(() => {
    const total = orders.length;
    let pending = 0;
    let processing = 0;
    let delivered = 0;
    let cancelled = 0;
    let totalRevenue = 0;

    orders.forEach((o) => {
      if (o.status === "Pending") pending++;
      else if (o.status === "Processing" || o.status === "Confirmed") processing++;
      else if (o.status === "Delivered") delivered++;
      else if (o.status === "Cancelled") cancelled++;

      if (o.status !== "Cancelled") {
        totalRevenue += o.totalAmount;
      }
    });

    return {
      total,
      pending,
      processing,
      delivered,
      cancelled,
      totalRevenue,
    };
  }, [orders]);

  // Filtered and sorted orders
  const filteredOrders = useMemo(() => {
    let result = orders.filter((o) => {
      // 1. Search by Order ID or customer name
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchId = o.id.toLowerCase().includes(q);
        const matchName = o.customerName.toLowerCase().includes(q);
        const matchPhone = o.customerPhone.includes(q);
        const matchArea = o.customerArea.toLowerCase().includes(q);
        if (!matchId && !matchName && !matchPhone && !matchArea) return false;
      }

      // 2. Order status filter
      if (selectedStatus !== "All" && o.status !== selectedStatus) {
        return false;
      }

      // 3. Payment status filter
      if (selectedPaymentStatus !== "All" && o.paymentStatus !== selectedPaymentStatus) {
        return false;
      }

      // 4. Payment method filter
      if (selectedPaymentMethod !== "All" && o.paymentMethod !== selectedPaymentMethod) {
        return false;
      }

      return true;
    });

    // Sorting
    if (sortBy === "amount-high") {
      result = [...result].sort((a, b) => b.totalAmount - a.totalAmount);
    } else if (sortBy === "amount-low") {
      result = [...result].sort((a, b) => a.totalAmount - b.totalAmount);
    } else if (sortBy === "oldest") {
      result = [...result].reverse();
    }

    return result;
  }, [orders, searchQuery, selectedStatus, selectedPaymentStatus, selectedPaymentMethod, sortBy]);

  // Status update handler
  const handleUpdateStatus = (orderId: string, nextStatus: AdminOrderStatus) => {
    const updated = updateOrderStatus(orderId, nextStatus);
    if (updated) {
      showToast(`Order ${orderId} status changed to ${nextStatus}.`);
      if (selectedOrderForDetails && selectedOrderForDetails.id === orderId) {
        setSelectedOrderForDetails(updated);
      }
    }
  };

  // Cancel order handler
  const handleConfirmCancel = (orderId: string, reason: string) => {
    const updated = updateOrderStatus(orderId, "Cancelled");
    if (updated) {
      showToast(`Order ${orderId} has been cancelled.`);
      setSelectedOrderForCancel(null);
      if (selectedOrderForDetails && selectedOrderForDetails.id === orderId) {
        setSelectedOrderForDetails(updated);
      }
    }
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedStatus("All");
    setSelectedPaymentStatus("All");
    setSelectedPaymentMethod("All");
    setSortBy("newest");
  };

  // Helper for status badge styling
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
    <div className="space-y-4 sm:space-y-5">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-16 right-4 z-50 bg-charcoal text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow-xl flex items-center gap-2 border border-borderNeutral/30 animate-fade-in max-w-sm">
          <CheckCircle2 className="w-4 h-4 text-leaf shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Header */}
      <div className="bg-white rounded-xl border border-borderNeutral p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-charcoal tracking-tight">Orders</h2>
            <span className="bg-leaf-100 text-leaf-800 border border-leaf-200 text-xs font-bold px-2.5 py-0.5 rounded-full">
              {summary.total} Total Orders
            </span>
          </div>
          <p className="text-xs text-charcoal-muted mt-0.5">
            Manage customer orders and fulfillment.
          </p>
        </div>

        {/* Live Status indicator */}
        <div className="flex items-center gap-2 text-xs text-charcoal self-start sm:self-auto bg-cream-50 px-3 py-1.5 rounded-lg border border-borderNeutral">
          <span className="w-2 h-2 rounded-full bg-leaf animate-pulse" />
          <span className="font-semibold text-[11px]">Chennai Anna Nagar Fulfillment Hub</span>
        </div>
      </div>

      {/* 2. Order Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {/* Card 1: Total Orders */}
        <div className="bg-white rounded-xl border border-borderNeutral p-3.5 sm:p-4 shadow-xs">
          <div className="flex items-center justify-between text-charcoal-muted mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Total Orders</span>
            <div className="w-7 h-7 rounded-lg bg-cream text-charcoal flex items-center justify-center">
              <ClipboardList className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-charcoal">{summary.total}</div>
          <div className="text-[10px] text-charcoal-muted mt-0.5">All customer orders</div>
        </div>

        {/* Card 2: Pending Orders */}
        <div className="bg-white rounded-xl border border-borderNeutral p-3.5 sm:p-4 shadow-xs">
          <div className="flex items-center justify-between text-charcoal-muted mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-promo">Pending</span>
            <div className="w-7 h-7 rounded-lg bg-promo-light text-promo border border-promo-border flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-promo">{summary.pending}</div>
          <div className="text-[10px] text-charcoal-muted mt-0.5">Needs confirmation</div>
        </div>

        {/* Card 3: Processing / Packing */}
        <div className="bg-white rounded-xl border border-borderNeutral p-3.5 sm:p-4 shadow-xs">
          <div className="flex items-center justify-between text-charcoal-muted mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700">Processing</span>
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-blue-700">{summary.processing}</div>
          <div className="text-[10px] text-charcoal-muted mt-0.5">Packing &amp; in-transit</div>
        </div>

        {/* Card 4: Delivered */}
        <div className="bg-white rounded-xl border border-borderNeutral p-3.5 sm:p-4 shadow-xs">
          <div className="flex items-center justify-between text-charcoal-muted mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-leaf-800">Delivered</span>
            <div className="w-7 h-7 rounded-lg bg-leaf-100 text-leaf-800 border border-leaf-200 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-leaf-800">{summary.delivered}</div>
          <div className="text-[10px] text-charcoal-muted mt-0.5">Completed deliveries</div>
        </div>

        {/* Card 5: Order Total / Revenue */}
        <div className="bg-white rounded-xl border border-borderNeutral p-3.5 sm:p-4 shadow-xs col-span-2 sm:col-span-1">
          <div className="flex items-center justify-between text-charcoal-muted mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-charcoal">Order Revenue</span>
            <div className="w-7 h-7 rounded-lg bg-leaf-100 text-leaf-800 border border-leaf-200 flex items-center justify-center">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-charcoal">
            ₹{summary.totalRevenue.toLocaleString("en-IN")}
          </div>
          <div className="text-[10px] text-charcoal-muted mt-0.5">Active gross orders</div>
        </div>
      </div>

      {/* 3. Search & Filters Bar */}
      <div className="bg-white rounded-xl border border-borderNeutral p-3.5 sm:p-4 shadow-sm space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          {/* Search Input (4 cols) */}
          <div className="sm:col-span-4 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal-light" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Order ID or customer name..."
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

          {/* Order Status Filter (3 cols) */}
          <div className="sm:col-span-3">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-cream-50 border border-borderNeutral text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-leaf cursor-pointer"
            >
              <option value="All">All Order Statuses</option>
              <option value="Pending">Pending ({summary.pending})</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Processing">Processing</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered ({summary.delivered})</option>
              <option value="Cancelled">Cancelled ({summary.cancelled})</option>
            </select>
          </div>

          {/* Payment Status Filter (2 cols) */}
          <div className="sm:col-span-2">
            <select
              value={selectedPaymentStatus}
              onChange={(e) => setSelectedPaymentStatus(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-cream-50 border border-borderNeutral text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-leaf cursor-pointer"
            >
              <option value="All">All Payments</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
            </select>
          </div>

          {/* Sort Selector & Reset (3 cols) */}
          <div className="sm:col-span-3 flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-2.5 py-2 rounded-lg bg-cream-50 border border-borderNeutral text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-leaf cursor-pointer"
            >
              <option value="newest">Sort: Newest First</option>
              <option value="oldest">Sort: Oldest First</option>
              <option value="amount-high">Amount: High → Low</option>
              <option value="amount-low">Amount: Low → High</option>
            </select>

            {(searchQuery || selectedStatus !== "All" || selectedPaymentStatus !== "All" || sortBy !== "newest") && (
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
              Showing: <strong className="text-charcoal">{filteredOrders.length}</strong> of {orders.length} orders
            </span>
            {selectedStatus !== "All" && (
              <span className="inline-flex items-center gap-1 bg-cream border border-borderNeutral px-2 py-0.5 rounded text-[11px] font-semibold text-charcoal">
                Status: {selectedStatus}
                <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedStatus("All")} />
              </span>
            )}
            {selectedPaymentStatus !== "All" && (
              <span className="inline-flex items-center gap-1 bg-cream border border-borderNeutral px-2 py-0.5 rounded text-[11px] font-semibold text-charcoal">
                Payment: {selectedPaymentStatus}
                <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedPaymentStatus("All")} />
              </span>
            )}
            {sortBy !== "newest" && (
              <span className="inline-flex items-center gap-1 bg-cream border border-borderNeutral px-2 py-0.5 rounded text-[11px] font-semibold text-charcoal">
                Sorted
                <X className="w-3 h-3 cursor-pointer" onClick={() => setSortBy("newest")} />
              </span>
            )}
          </div>

          {(searchQuery || selectedStatus !== "All" || selectedPaymentStatus !== "All" || sortBy !== "newest") && (
            <button
              onClick={handleResetFilters}
              className="text-xs text-rose-600 hover:text-rose-700 font-semibold underline underline-offset-2"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* 4. Orders Table / Empty State */}
      <div className="bg-white rounded-xl border border-borderNeutral overflow-hidden shadow-sm">
        {filteredOrders.length === 0 ? (
          <div className="p-8 sm:p-12 text-center text-charcoal">
            <div className="w-12 h-12 rounded-full bg-cream border border-borderNeutral flex items-center justify-center mx-auto mb-3 text-charcoal-light">
              <ClipboardList className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base mb-1">No orders found</h3>
            <p className="text-xs text-charcoal-muted max-w-sm mx-auto mb-4">
              We couldn't find any customer orders matching your search or filter parameters.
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
                    <th className="py-3 px-4">Order ID</th>
                    <th className="py-3 px-3">Customer</th>
                    <th className="py-3 px-3">Date &amp; Time</th>
                    <th className="py-3 px-3">Items</th>
                    <th className="py-3 px-3">Total</th>
                    <th className="py-3 px-3">Payment</th>
                    <th className="py-3 px-3">Order Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-borderNeutral/60">
                  {filteredOrders.map((order) => {
                    return (
                      <tr
                        key={order.id}
                        className="hover:bg-cream-50/50 transition cursor-pointer"
                        onClick={() => setSelectedOrderForDetails(order)}
                      >
                        {/* Order ID */}
                        <td className="py-3 px-4 font-mono font-bold text-xs text-leaf-800 whitespace-nowrap">
                          {order.id}
                        </td>

                        {/* Customer */}
                        <td className="py-3 px-3">
                          <div className="font-semibold text-charcoal">{order.customerName}</div>
                          <div className="text-[11px] text-charcoal-muted truncate max-w-[180px]">
                            {order.customerArea}
                          </div>
                        </td>

                        {/* Date & Time */}
                        <td className="py-3 px-3 text-charcoal-muted whitespace-nowrap text-[11px]">
                          {order.orderDate}
                        </td>

                        {/* Items */}
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span className="font-semibold text-charcoal">{order.itemsCount} items</span>
                        </td>

                        {/* Total */}
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span className="font-black text-charcoal text-sm">
                            ₹{order.totalAmount}
                          </span>
                        </td>

                        {/* Payment */}
                        <td className="py-3 px-3 whitespace-nowrap">
                          <div className="text-[11px] font-medium text-charcoal">
                            {order.paymentMethod}
                          </div>
                          <span
                            className={`inline-block text-[10px] font-bold px-1.5 py-0.2 rounded ${
                              order.paymentStatus === "Paid"
                                ? "bg-leaf-100 text-leaf-800"
                                : "bg-promo-light text-promo"
                            }`}
                          >
                            {order.paymentStatus}
                          </span>
                        </td>

                        {/* Order Status */}
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${getStatusBadge(
                              order.status
                            )}`}
                          >
                            <span>{order.status}</span>
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="py-3 px-4 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => setSelectedOrderForDetails(order)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-borderNeutral bg-white hover:bg-leaf hover:border-leaf hover:text-white text-charcoal text-xs font-semibold transition active:scale-95 shadow-2xs"
                            title="View order details and timeline"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View Details</span>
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
              {filteredOrders.map((order) => {
                return (
                  <div
                    key={order.id}
                    className="p-3.5 space-y-2.5 hover:bg-cream-50/40 transition"
                    onClick={() => setSelectedOrderForDetails(order)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-xs text-leaf-800">{order.id}</span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusBadge(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-bold text-xs text-charcoal leading-snug">
                        {order.customerName}
                      </h4>
                      <p className="text-[11px] text-charcoal-muted mt-0.5">{order.customerArea}</p>
                    </div>

                    {/* Quick Metric Bar */}
                    <div className="flex items-center justify-between bg-cream/50 p-2 rounded-lg border border-borderNeutral/80 text-xs">
                      <div>
                        <span className="text-[10px] text-charcoal-light block">Items &amp; Date</span>
                        <span className="font-semibold text-charcoal">
                          {order.itemsCount} items • {order.orderDate.split(", ")[0]}
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] text-charcoal-light block">Order Amount</span>
                        <span className="font-black text-sm text-charcoal">₹{order.totalAmount}</span>
                      </div>
                    </div>

                    {/* Action */}
                    <div className="flex items-center justify-between pt-1" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center gap-1 text-[11px] text-charcoal-muted">
                        <span className="font-medium text-charcoal">{order.paymentMethod}</span>
                        <span>•</span>
                        <span
                          className={`font-bold ${
                            order.paymentStatus === "Paid" ? "text-leaf-700" : "text-promo"
                          }`}
                        >
                          {order.paymentStatus}
                        </span>
                      </div>

                      <button
                        onClick={() => setSelectedOrderForDetails(order)}
                        className="py-1.5 px-3 rounded-lg border border-borderNeutral bg-white hover:bg-cream text-charcoal text-xs font-semibold flex items-center gap-1 shadow-2xs"
                      >
                        <Eye className="w-3.5 h-3.5 text-leaf-700" />
                        <span>Details</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Order Details Modal */}
      <OrderDetailsModal
        isOpen={Boolean(selectedOrderForDetails)}
        onClose={() => setSelectedOrderForDetails(null)}
        order={selectedOrderForDetails}
        onUpdateStatus={handleUpdateStatus}
        onRequestCancel={(order) => setSelectedOrderForCancel(order)}
      />

      {/* Cancel Order Confirmation Modal */}
      <OrderCancelModal
        isOpen={Boolean(selectedOrderForCancel)}
        onClose={() => setSelectedOrderForCancel(null)}
        order={selectedOrderForCancel}
        onConfirmCancel={handleConfirmCancel}
      />
    </div>
  );
}
