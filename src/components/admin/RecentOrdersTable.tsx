"use client";

import React, { useState } from "react";
import Link from "next/link";
import { RecentOrder, OrderStatus } from "@/types/admin";
import { RECENT_ORDERS } from "@/data/adminMockData";
import { ClipboardList, ArrowUpRight, CheckCircle2, Clock, Truck, Eye, X } from "lucide-react";

export default function RecentOrdersTable() {
  const [filter, setFilter] = useState<string>("All");
  const [selectedOrder, setSelectedOrder] = useState<RecentOrder | null>(null);

  const filteredOrders = RECENT_ORDERS.filter((order) => {
    if (filter === "All") return true;
    if (filter === "Pending") return order.status === "Packing" || order.status === "Out for Delivery";
    return order.status === filter;
  });

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case "Packing":
        return (
          <span className="inline-flex items-center gap-1 bg-promo-light text-promo border border-promo-border text-[10px] font-bold px-2 py-0.5 rounded-full">
            <Clock className="w-3 h-3" />
            <span>Packing</span>
          </span>
        );
      case "Out for Delivery":
        return (
          <span className="inline-flex items-center gap-1 bg-[#f3e8df] text-[#6b3e26] border border-[#d9bfa9] text-[10px] font-bold px-2 py-0.5 rounded-full">
            <Truck className="w-3 h-3" />
            <span>Out for Delivery</span>
          </span>
        );
      case "Delivered":
        return (
          <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 border border-green-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
            <CheckCircle2 className="w-3 h-3" />
            <span>Delivered</span>
          </span>
        );
      default:
        return (
          <span className="bg-cream text-charcoal text-[10px] font-medium px-2 py-0.5 rounded-full border border-borderNeutral">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="bg-white rounded-xl border border-borderNeutral p-4 sm:p-5 shadow-sm">
      {/* Header and Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-leaf-50 border border-leaf-200 flex items-center justify-center text-leaf-600">
              <ClipboardList className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-charcoal">Recent Customer Orders</h2>
          </div>
          <p className="text-xs text-charcoal-muted mt-0.5">
            Showing latest orders for Anna Nagar & nearby delivery zones
          </p>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar bg-cream p-1 rounded-lg border border-borderNeutral text-xs self-start sm:self-auto">
          {["All", "Pending", "Delivered"].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-2.5 py-1 rounded-md font-semibold whitespace-nowrap transition text-xs ${
                filter === tab
                  ? "bg-white text-charcoal shadow-sm"
                  : "text-charcoal-muted hover:text-charcoal"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left text-xs text-charcoal">
          <thead>
            <tr className="border-b border-borderNeutral bg-cream-50 text-[11px] text-charcoal-light font-bold uppercase tracking-wider">
              <th className="py-2.5 px-3">Order ID</th>
              <th className="py-2.5 px-3">Customer & Area</th>
              <th className="py-2.5 px-3">Items</th>
              <th className="py-2.5 px-3">Amount</th>
              <th className="py-2.5 px-3">Status</th>
              <th className="py-2.5 px-3">Placed</th>
              <th className="py-2.5 px-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-borderNeutral/60">
            {filteredOrders.map((order) => (
              <tr key={order.id} className="hover:bg-cream-50/50 transition">
                <td className="py-3 px-3 font-mono font-bold text-charcoal">
                  {order.id}
                </td>
                <td className="py-3 px-3">
                  <div className="font-semibold text-charcoal">{order.customerName}</div>
                  <div className="text-[11px] text-charcoal-muted">{order.customerArea}</div>
                </td>
                <td className="py-3 px-3 font-medium text-charcoal-muted">
                  {order.itemsCount} items
                </td>
                <td className="py-3 px-3">
                  <span className="font-bold text-charcoal">₹{order.amount}</span>
                  <span className="block text-[10px] text-charcoal-light">{order.paymentMethod}</span>
                </td>
                <td className="py-3 px-3">
                  {getStatusBadge(order.status)}
                </td>
                <td className="py-3 px-3 text-charcoal-muted text-[11px]">
                  {order.time}
                </td>
                <td className="py-3 px-3 text-right">
                  <button
                    onClick={() => setSelectedOrder(order)}
                    className="inline-flex items-center gap-1 text-leaf-700 hover:text-leaf-800 font-semibold px-2 py-1 rounded hover:bg-leaf-50 transition"
                  >
                    <span>View</span>
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List View (< 768px) */}
      <div className="md:hidden space-y-2.5">
        {filteredOrders.map((order) => (
          <div
            key={order.id}
            onClick={() => setSelectedOrder(order)}
            className="p-3 rounded-lg border border-borderNeutral bg-white hover:border-leaf-300 transition cursor-pointer"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-mono font-bold text-xs text-charcoal">
                {order.id}
              </span>
              {getStatusBadge(order.status)}
            </div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-semibold text-charcoal">{order.customerName}</span>
              <span className="font-bold text-charcoal">₹{order.amount}</span>
            </div>
            <div className="flex items-center justify-between text-[11px] text-charcoal-muted pt-1 border-t border-borderNeutral/60">
              <span>{order.customerArea} • {order.itemsCount} items</span>
              <span>{order.time}</span>
            </div>
          </div>
        ))}
      </div>

      <Link
        href="/admin/orders"
        className="w-full mt-3 py-2 text-center text-xs font-semibold text-leaf-700 hover:text-leaf-800 bg-cream/60 hover:bg-cream border border-borderNeutral rounded-lg block transition"
      >
        View All Orders in Queue →
      </Link>

      {/* Demo Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/40 transition-opacity"
            onClick={() => setSelectedOrder(null)}
          />
          <div className="relative bg-white rounded-xl shadow-2xl max-w-sm w-full p-5 border border-borderNeutral z-10 text-xs text-charcoal">
            <div className="flex items-center justify-between border-b border-borderNeutral pb-3 mb-3">
              <div>
                <span className="font-mono font-bold text-sm text-charcoal block">
                  {selectedOrder.id}
                </span>
                <span className="text-[11px] text-charcoal-muted">{selectedOrder.time}</span>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1 rounded text-charcoal-light hover:text-charcoal hover:bg-cream"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 mb-4">
              <div className="bg-cream p-2.5 rounded-lg space-y-1">
                <div className="text-[11px] text-charcoal-light uppercase font-bold tracking-wider">
                  Customer Information
                </div>
                <div className="font-bold text-charcoal">{selectedOrder.customerName}</div>
                <div className="text-charcoal-muted">{selectedOrder.customerArea}, Chennai</div>
                <div className="text-[11px] text-charcoal-muted">Payment: {selectedOrder.paymentMethod} (Verified)</div>
              </div>

              <div className="border border-borderNeutral rounded-lg p-2.5">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-semibold text-charcoal">Order Status:</span>
                  {getStatusBadge(selectedOrder.status)}
                </div>
                <div className="flex justify-between items-center text-charcoal-muted text-[11px]">
                  <span>Items Count:</span>
                  <span>{selectedOrder.itemsCount} Products</span>
                </div>
                <div className="flex justify-between items-center font-bold text-charcoal pt-1.5 border-t border-borderNeutral mt-1.5">
                  <span>Total Bill:</span>
                  <span>₹{selectedOrder.amount}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedOrder(null)}
              className="w-full bg-leaf hover:bg-leaf-600 text-white font-bold py-2 rounded-lg transition shadow-sm text-xs"
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
