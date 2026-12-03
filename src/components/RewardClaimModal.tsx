"use client";

import React, { useState, useMemo } from "react";
import { PRODUCTS } from "@/data/mockData";
import { ClaimedRewardItem } from "@/types/admin";
import {
  useAdminCustomers,
  REWARD_CLAIM_VALUE,
  REWARD_MIN_ORDER_AMOUNT,
  REWARD_REQUIRED_ORDERS,
} from "@/hooks/useAdminCustomers";
import { X, Gift, Plus, Minus, CheckCircle2, ShoppingBag, User } from "lucide-react";

interface RewardClaimModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RewardClaimModal({ isOpen, onClose }: RewardClaimModalProps) {
  const { customers, claimReward } = useAdminCustomers();
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>("");
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [claimedSuccess, setClaimedSuccess] = useState(false);

  const activeCustomerId =
    selectedCustomerId ||
    customers.find((c) => c.isEligibleForReward && !c.claim)?.id ||
    customers[0]?.id ||
    "";

  const activeCustomer = useMemo(
    () => customers.find((c) => c.id === activeCustomerId) ?? null,
    [customers, activeCustomerId]
  );

  const eligibleProducts = useMemo(
    () =>
      PRODUCTS.filter((p) => p.sellingPrice <= REWARD_CLAIM_VALUE).sort(
        (a, b) => b.sellingPrice - a.sellingPrice
      ),
    []
  );

  const selectedItems: ClaimedRewardItem[] = useMemo(() => {
    const list: ClaimedRewardItem[] = [];
    for (const product of eligibleProducts) {
      const qty = quantities[product.id] ?? 0;
      if (qty > 0) {
        list.push({
          productId: product.id,
          productName: product.name,
          unit: product.unit,
          price: product.sellingPrice,
          quantity: qty,
        });
      }
    }
    return list;
  }, [eligibleProducts, quantities]);

  const selectedTotal = useMemo(
    () => selectedItems.reduce((sum, it) => sum + it.price * it.quantity, 0),
    [selectedItems]
  );

  if (!isOpen) return null;

  const remainingBudget = REWARD_CLAIM_VALUE - selectedTotal;

  const handleCustomerChange = (id: string) => {
    setSelectedCustomerId(id);
    setQuantities({});
    setClaimedSuccess(false);
  };

  const handleUpdateQty = (productId: string, price: number, delta: number) => {
    const current = quantities[productId] ?? 0;
    const next = current + delta;
    if (next < 0) return;
    if (delta > 0 && selectedTotal + price > REWARD_CLAIM_VALUE) return;
    setQuantities((prev) => ({ ...prev, [productId]: next }));
  };

  const handleClaimSubmit = () => {
    if (!activeCustomer || selectedItems.length === 0 || selectedTotal > REWARD_CLAIM_VALUE) return;
    const ok = claimReward(activeCustomer.id, selectedItems);
    if (ok) {
      setQuantities({});
      setClaimedSuccess(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-4">
      <div className="fixed inset-0 bg-black/40 transition-opacity" onClick={onClose} />

      <div className="relative bg-white rounded-xl shadow-2xl max-w-2xl w-full border border-borderNeutral z-10 text-xs text-charcoal overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-borderNeutral bg-cream flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-green-600 text-white flex items-center justify-center shadow-sm">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-charcoal">
                Claim ₹{REWARD_CLAIM_VALUE} Store Reward
              </h3>
              <p className="text-[11px] text-charcoal-muted">
                Complete {REWARD_REQUIRED_ORDERS}/{REWARD_REQUIRED_ORDERS} orders of ₹
                {REWARD_MIN_ORDER_AMOUNT}+ each to claim products up to ₹{REWARD_CLAIM_VALUE}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-charcoal-light hover:text-charcoal hover:bg-cream-200 transition"
            aria-label="Close reward modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Customer Selector */}
        <div className="px-4 sm:px-5 py-3 border-b border-borderNeutral bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0">
          <label className="flex items-center gap-1.5 font-semibold text-charcoal shrink-0">
            <User className="w-3.5 h-3.5 text-leaf-600" />
            <span>Customer Account:</span>
          </label>
          <select
            value={activeCustomerId}
            onChange={(e) => handleCustomerChange(e.target.value)}
            className="flex-grow px-3 py-1.5 rounded-lg bg-cream-50 border border-borderNeutral text-xs font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-leaf"
          >
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.qualifyingOrdersCount}/{REWARD_REQUIRED_ORDERS} ₹500+ orders)
                {c.claim ? " — Claimed" : c.isEligibleForReward ? " — Eligible!" : ""}
              </option>
            ))}
          </select>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-grow">
          {!activeCustomer ? null : activeCustomer.claim ? (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 text-blue-800 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
                <span>
                  {claimedSuccess
                    ? "Reward Claimed Successfully!"
                    : `Reward Already Claimed on ${activeCustomer.claim.claimedAt}`}
                </span>
              </div>

              <div className="bg-white rounded-lg border border-blue-200 divide-y divide-borderNeutral/60">
                {activeCustomer.claim.items.map((item) => (
                  <div
                    key={item.productId}
                    className="px-3 py-2 flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-semibold text-charcoal">{item.productName}</span>
                      <span className="text-charcoal-muted ml-1.5">
                        ({item.unit}) × {item.quantity}
                      </span>
                    </div>
                    <span className="font-bold text-charcoal">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}
                <div className="px-3 py-2 bg-blue-100/50 flex items-center justify-between text-xs font-bold text-blue-900">
                  <span>Total Claimed Value</span>
                  <span>
                    ₹{activeCustomer.claim.totalValue} / ₹{REWARD_CLAIM_VALUE}
                  </span>
                </div>
              </div>
            </div>
          ) : !activeCustomer.isEligibleForReward ? (
            <div className="bg-cream border border-borderNeutral rounded-xl p-5 text-center space-y-2">
              <ShoppingBag className="w-8 h-8 text-leaf-600 mx-auto" />
              <h4 className="font-bold text-sm text-charcoal">Not Eligible Yet</h4>
              <p className="text-xs text-charcoal-muted max-w-md mx-auto">
                <strong>{activeCustomer.name}</strong> has{" "}
                <strong>
                  {activeCustomer.qualifyingOrdersCount} / {REWARD_REQUIRED_ORDERS}
                </strong>{" "}
                qualifying orders of ₹{REWARD_MIN_ORDER_AMOUNT}+ each. Complete{" "}
                <strong>
                  {REWARD_REQUIRED_ORDERS - activeCustomer.qualifyingOrdersCount} more
                </strong>{" "}
                qualifying orders to unlock ₹{REWARD_CLAIM_VALUE} worth of free products.
              </p>
            </div>
          ) : (
            <>
              {/* Budget Tracker */}
              <div className="bg-green-50 border border-green-200 rounded-xl p-3 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-green-900">
                  <span>Select products up to ₹{REWARD_CLAIM_VALUE}</span>
                  <span>
                    Selected: ₹{selectedTotal} / ₹{REWARD_CLAIM_VALUE} (₹{remainingBudget} left)
                  </span>
                </div>
                <div className="w-full bg-green-200 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-green-600 h-full rounded-full transition-all duration-200"
                    style={{
                      width: `${Math.min(100, (selectedTotal / REWARD_CLAIM_VALUE) * 100)}%`,
                    }}
                  />
                </div>
              </div>

              {/* Product Picker */}
              <div className="divide-y divide-borderNeutral/60 border border-borderNeutral rounded-xl overflow-hidden">
                {eligibleProducts.map((product) => {
                  const qty = quantities[product.id] ?? 0;
                  const canAdd = selectedTotal + product.sellingPrice <= REWARD_CLAIM_VALUE;
                  return (
                    <div
                      key={product.id}
                      className="p-3 flex items-center justify-between gap-3 bg-white hover:bg-cream-50/50"
                    >
                      <div className="min-w-0">
                        <div className="font-semibold text-charcoal truncate">{product.name}</div>
                        <div className="text-[11px] text-charcoal-muted">
                          {product.unit} • <strong className="text-charcoal">₹{product.sellingPrice}</strong>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => handleUpdateQty(product.id, product.sellingPrice, -1)}
                          disabled={qty === 0}
                          className="p-1.5 rounded border border-borderNeutral bg-white disabled:opacity-40 hover:bg-cream transition"
                          aria-label={`Remove ${product.name}`}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="min-w-[20px] text-center font-bold">{qty}</span>
                        <button
                          onClick={() => handleUpdateQty(product.id, product.sellingPrice, 1)}
                          disabled={!canAdd}
                          className="p-1.5 rounded border border-green-600 bg-green-50 text-green-700 disabled:opacity-40 disabled:border-borderNeutral disabled:bg-cream disabled:text-charcoal-light hover:bg-green-600 hover:text-white transition"
                          aria-label={`Add ${product.name}`}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {activeCustomer?.isEligibleForReward && !activeCustomer.claim && (
          <div className="p-4 border-t border-borderNeutral bg-cream flex items-center justify-between gap-3 shrink-0">
            <div className="text-xs text-charcoal-muted">
              {selectedItems.length} product{selectedItems.length === 1 ? "" : "s"} selected (₹
              {selectedTotal})
            </div>
            <button
              onClick={handleClaimSubmit}
              disabled={selectedItems.length === 0 || selectedTotal > REWARD_CLAIM_VALUE}
              className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white font-bold text-xs transition shadow-sm flex items-center gap-1.5"
            >
              <Gift className="w-3.5 h-3.5" />
              <span>Claim Selected Products (₹{selectedTotal})</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
