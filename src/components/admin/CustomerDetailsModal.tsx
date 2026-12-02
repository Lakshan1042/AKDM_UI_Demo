"use client";

import React, { useState, useMemo } from "react";
import { CustomerSummary } from "@/types/admin";
import { useAdminProducts } from "@/hooks/useAdminProducts";
import {
  REWARD_CLAIM_VALUE,
  REWARD_MIN_ORDER_AMOUNT,
  REWARD_REQUIRED_ORDERS,
} from "@/hooks/useAdminCustomers";
import { getAdminOrderStatusBadge, getPaymentStatusBadge } from "./orderStatusStyles";
import {
  X,
  User,
  Phone,
  Mail,
  MapPin,
  ShoppingBag,
  IndianRupee,
  Gift,
  CheckCircle2,
  Award,
} from "lucide-react";

interface CustomerDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  customer: CustomerSummary | null;
  onClaimReward: (
    customerId: string,
    productId: string,
    productName: string,
    productValue: number
  ) => void;
}

export default function CustomerDetailsModal({
  isOpen,
  onClose,
  customer,
  onClaimReward,
}: CustomerDetailsModalProps) {
  const { products } = useAdminProducts();
  const [selectedProductId, setSelectedProductId] = useState<string>("");

  const rewardProducts = useMemo(() => {
    return products
      .filter((p) => p.status === "Active" && p.sellingPrice <= REWARD_CLAIM_VALUE)
      .sort((a, b) => b.sellingPrice - a.sellingPrice);
  }, [products]);

  if (!isOpen || !customer) return null;

  const progressPct = Math.min(
    100,
    Math.round((customer.qualifyingOrdersCount / REWARD_REQUIRED_ORDERS) * 100)
  );
  const remainingOrders = Math.max(0, REWARD_REQUIRED_ORDERS - customer.qualifyingOrdersCount);
  const activeSelectionId = selectedProductId || rewardProducts[0]?.id || "";
  const selectedProduct = rewardProducts.find((p) => p.id === activeSelectionId);

  const handleClaim = () => {
    if (!selectedProduct) return;
    onClaimReward(
      customer.id,
      selectedProduct.id,
      `${selectedProduct.name} (${selectedProduct.unit})`,
      selectedProduct.sellingPrice
    );
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-4">
      <div className="fixed inset-0 bg-black/40 transition-opacity" onClick={onClose} />

      <div className="relative bg-white rounded-xl shadow-2xl max-w-3xl w-full border border-borderNeutral z-10 text-xs text-charcoal overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-borderNeutral bg-white shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-leaf-100 text-leaf-700 border border-leaf-200 flex items-center justify-center font-bold text-sm shrink-0">
              {customer.name
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-bold text-sm sm:text-base text-charcoal truncate">
                  {customer.name}
                </h3>
                {customer.claim ? (
                  <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 border border-blue-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>₹{REWARD_CLAIM_VALUE} Reward Claimed</span>
                  </span>
                ) : customer.isEligibleForReward ? (
                  <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 border border-green-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
                    <Gift className="w-3 h-3" />
                    <span>Eligible for ₹{REWARD_CLAIM_VALUE} Product</span>
                  </span>
                ) : (
                  <span className="bg-cream text-charcoal-muted border border-borderNeutral text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {customer.qualifyingOrdersCount}/{REWARD_REQUIRED_ORDERS} Qualifying Orders
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 text-[11px] text-charcoal-muted mt-0.5 flex-wrap">
                <span className="flex items-center gap-1">
                  <Phone className="w-3 h-3 text-charcoal-light" />
                  <span>{customer.phone}</span>
                </span>
                {customer.email && (
                  <span className="flex items-center gap-1">
                    <Mail className="w-3 h-3 text-charcoal-light" />
                    <span>{customer.email}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-charcoal-light hover:text-charcoal hover:bg-cream transition shrink-0"
            aria-label="Close customer details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-grow">
          {/* Contact & Address */}
          <div className="bg-cream-50 border border-borderNeutral rounded-xl p-3 flex items-start gap-2.5 text-xs">
            <MapPin className="w-4 h-4 text-leaf-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-charcoal">Delivery Address</div>
              <div className="text-charcoal-muted mt-0.5">
                {customer.deliveryAddress}, {customer.customerArea}
              </div>
            </div>
          </div>

          {/* Purchase Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-white border border-borderNeutral rounded-xl p-3">
              <div className="flex items-center justify-between text-charcoal-muted mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider">Total Orders</span>
                <ShoppingBag className="w-4 h-4 text-leaf-600" />
              </div>
              <div className="text-xl font-black text-charcoal">{customer.totalOrders}</div>
              <div className="text-[10px] text-charcoal-muted mt-0.5">
                {customer.cancelledOrders > 0
                  ? `${customer.cancelledOrders} cancelled excluded`
                  : "Completed & active orders"}
              </div>
            </div>

            <div className="bg-white border border-borderNeutral rounded-xl p-3">
              <div className="flex items-center justify-between text-charcoal-muted mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider">Total Purchase</span>
                <IndianRupee className="w-4 h-4 text-leaf-600" />
              </div>
              <div className="text-xl font-black text-charcoal">
                ₹{customer.totalPurchaseAmount.toLocaleString("en-IN")}
              </div>
              <div className="text-[10px] text-charcoal-muted mt-0.5">
                Avg ₹
                {customer.totalOrders > 0
                  ? Math.round(customer.totalPurchaseAmount / customer.totalOrders).toLocaleString(
                      "en-IN"
                    )
                  : 0}{" "}
                / order
              </div>
            </div>

            <div className="bg-white border border-borderNeutral rounded-xl p-3">
              <div className="flex items-center justify-between text-charcoal-muted mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider">
                  ₹{REWARD_MIN_ORDER_AMOUNT}+ Orders
                </span>
                <Award className="w-4 h-4 text-leaf-600" />
              </div>
              <div className="text-xl font-black text-charcoal">
                {customer.qualifyingOrdersCount} / {REWARD_REQUIRED_ORDERS}
              </div>
              <div className="w-full bg-borderNeutral h-1.5 rounded-full overflow-hidden mt-1.5">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    customer.isEligibleForReward ? "bg-green-600" : "bg-leaf"
                  }`}
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* ₹300 Reward Claim Panel */}
          <div
            className={`rounded-xl border p-4 ${
              customer.claim
                ? "bg-blue-50 border-blue-200"
                : customer.isEligibleForReward
                ? "bg-green-50 border-green-200"
                : "bg-cream border-borderNeutral"
            }`}
          >
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div className="flex items-start gap-2.5">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    customer.claim
                      ? "bg-blue-100 text-blue-700"
                      : customer.isEligibleForReward
                      ? "bg-green-100 text-green-700"
                      : "bg-white text-charcoal-muted border border-borderNeutral"
                  }`}
                >
                  <Gift className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-charcoal">
                    ₹{REWARD_CLAIM_VALUE} Store Product Reward Eligibility
                  </h4>
                  {customer.claim ? (
                    <p className="text-xs text-blue-800 mt-0.5">
                      Claimed <strong>{customer.claim.productName}</strong> (Value: ₹
                      {customer.claim.productValue}) on {customer.claim.claimedAt}.
                    </p>
                  ) : customer.isEligibleForReward ? (
                    <p className="text-xs text-green-800 mt-0.5">
                      Customer completed <strong>{customer.qualifyingOrdersCount} orders</strong> of
                      ₹{REWARD_MIN_ORDER_AMOUNT}+ each (≥ {REWARD_REQUIRED_ORDERS}/{REWARD_REQUIRED_ORDERS}
                      ) and is eligible to claim a product up to ₹{REWARD_CLAIM_VALUE}.
                    </p>
                  ) : (
                    <p className="text-xs text-charcoal-muted mt-0.5">
                      Requires {REWARD_REQUIRED_ORDERS} orders of ₹{REWARD_MIN_ORDER_AMOUNT}+ each.{" "}
                      <strong>{remainingOrders}</strong> more qualifying order
                      {remainingOrders === 1 ? "" : "s"} needed to unlock ₹{REWARD_CLAIM_VALUE}{" "}
                      reward.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {customer.isEligibleForReward && !customer.claim && rewardProducts.length > 0 && (
              <div className="mt-3 pt-3 border-t border-green-200 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <select
                  value={activeSelectionId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className="flex-grow px-3 py-2 rounded-lg bg-white border border-green-300 text-xs text-charcoal font-medium focus:outline-none focus:ring-2 focus:ring-green-500"
                  aria-label="Select product up to ₹300 to claim"
                >
                  {rewardProducts.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name} ({product.unit}) — ₹{product.sellingPrice}
                    </option>
                  ))}
                </select>
                <button
                  onClick={handleClaim}
                  className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-bold text-xs transition shadow-sm flex items-center justify-center gap-1.5 shrink-0 active:scale-95"
                >
                  <Gift className="w-3.5 h-3.5" />
                  <span>Claim ₹{REWARD_CLAIM_VALUE} Product</span>
                </button>
              </div>
            )}
          </div>

          {/* Customer Orders History */}
          <div className="bg-white border border-borderNeutral rounded-xl overflow-hidden">
            <div className="p-3 bg-cream-50 border-b border-borderNeutral flex items-center justify-between">
              <span className="text-[11px] font-bold text-charcoal uppercase tracking-wider flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-leaf-600" />
                <span>Order History ({customer.orders.length})</span>
              </span>
              <span className="text-[10px] text-charcoal-muted">
                Orders ≥ ₹{REWARD_MIN_ORDER_AMOUNT} count toward {REWARD_REQUIRED_ORDERS}/
                {REWARD_REQUIRED_ORDERS} reward
              </span>
            </div>

            <div className="overflow-x-auto max-h-64">
              <table className="w-full text-left text-xs text-charcoal">
                <thead className="sticky top-0 bg-white border-b border-borderNeutral text-[10px] text-charcoal-light uppercase font-bold">
                  <tr>
                    <th className="py-2 px-3">Order ID</th>
                    <th className="py-2 px-3">Date</th>
                    <th className="py-2 px-3">Items</th>
                    <th className="py-2 px-3">Amount</th>
                    <th className="py-2 px-3">Payment</th>
                    <th className="py-2 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-borderNeutral/60">
                  {customer.orders.map((order) => {
                    const qualifies =
                      order.status !== "Cancelled" &&
                      order.totalAmount >= REWARD_MIN_ORDER_AMOUNT;
                    return (
                      <tr key={order.id} className="hover:bg-cream-50/50">
                        <td className="py-2 px-3 font-mono font-bold text-leaf-800 whitespace-nowrap">
                          {order.id}
                        </td>
                        <td className="py-2 px-3 text-charcoal-muted whitespace-nowrap">
                          {order.orderDate}
                        </td>
                        <td className="py-2 px-3 whitespace-nowrap">{order.itemsCount} items</td>
                        <td className="py-2 px-3 whitespace-nowrap">
                          <span className="font-bold text-charcoal">₹{order.totalAmount}</span>
                          {qualifies && (
                            <span className="ml-1.5 text-[9px] font-bold bg-green-100 text-green-800 border border-green-200 px-1.5 py-0.2 rounded">
                              ₹500+
                            </span>
                          )}
                        </td>
                        <td className="py-2 px-3 whitespace-nowrap">
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${getPaymentStatusBadge(
                              order.paymentStatus
                            )}`}
                          >
                            {order.paymentStatus}
                          </span>
                        </td>
                        <td className="py-2 px-3 whitespace-nowrap">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getAdminOrderStatusBadge(
                              order.status
                            )}`}
                          >
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
