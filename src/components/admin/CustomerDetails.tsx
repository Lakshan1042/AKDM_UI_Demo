"use client";

import React, { useState, useMemo } from "react";
import {
  useAdminCustomers,
  REWARD_CLAIM_VALUE,
  REWARD_MIN_ORDER_AMOUNT,
  REWARD_REQUIRED_ORDERS,
} from "@/hooks/useAdminCustomers";
import CustomerDetailsModal from "./CustomerDetailsModal";
import {
  Users,
  Search,
  X,
  RotateCcw,
  Eye,
  Gift,
  ShoppingBag,
  IndianRupee,
  CheckCircle2,
  Phone,
  MapPin,
} from "lucide-react";

type RewardFilter = "All" | "Eligible" | "Claimed" | "InProgress";
type CustomerSort = "purchase-high" | "orders-high" | "qualifying-high" | "name-asc";

export default function CustomerDetails() {
  const { customers, claimReward } = useAdminCustomers();

  const [searchQuery, setSearchQuery] = useState("");
  const [rewardFilter, setRewardFilter] = useState<RewardFilter>("All");
  const [sortBy, setSortBy] = useState<CustomerSort>("purchase-high");
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const summary = useMemo(() => {
    const totalCustomers = customers.length;
    const totalOrders = customers.reduce((sum, c) => sum + c.totalOrders, 0);
    const totalPurchase = customers.reduce((sum, c) => sum + c.totalPurchaseAmount, 0);
    const eligibleCount = customers.filter((c) => c.isEligibleForReward && !c.claim).length;
    const claimedCount = customers.filter((c) => Boolean(c.claim)).length;
    return { totalCustomers, totalOrders, totalPurchase, eligibleCount, claimedCount };
  }, [customers]);

  const filteredCustomers = useMemo(() => {
    let list = customers.filter((c) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = c.name.toLowerCase().includes(q);
        const matchPhone = c.phone.toLowerCase().includes(q);
        const matchEmail = (c.email ?? "").toLowerCase().includes(q);
        const matchArea = c.customerArea.toLowerCase().includes(q);
        if (!matchName && !matchPhone && !matchEmail && !matchArea) return false;
      }

      if (rewardFilter === "Eligible" && !(c.isEligibleForReward && !c.claim)) return false;
      if (rewardFilter === "Claimed" && !c.claim) return false;
      if (rewardFilter === "InProgress" && (c.isEligibleForReward || c.claim)) return false;

      return true;
    });

    if (sortBy === "orders-high") {
      list = [...list].sort((a, b) => b.totalOrders - a.totalOrders);
    } else if (sortBy === "qualifying-high") {
      list = [...list].sort((a, b) => b.qualifyingOrdersCount - a.qualifyingOrdersCount);
    } else if (sortBy === "name-asc") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else {
      list = [...list].sort((a, b) => b.totalPurchaseAmount - a.totalPurchaseAmount);
    }

    return list;
  }, [customers, searchQuery, rewardFilter, sortBy]);

  const selectedCustomer = useMemo(
    () => customers.find((c) => c.id === selectedCustomerId) ?? null,
    [customers, selectedCustomerId]
  );

  const handleClaimReward = (
    customerId: string,
    productId: string,
    productName: string,
    productValue: number
  ) => {
    claimReward(customerId, productId, productName, productValue);
    const customerName = customers.find((c) => c.id === customerId)?.name ?? "Customer";
    showToast(`₹${REWARD_CLAIM_VALUE} reward claimed for ${customerName}: ${productName}`);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setRewardFilter("All");
    setSortBy("purchase-high");
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-16 right-4 z-50 bg-charcoal text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow-xl flex items-center gap-2 border border-borderNeutral/30 max-w-sm">
          <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Header */}
      <div className="bg-white rounded-xl border border-borderNeutral p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h2 className="text-lg sm:text-xl font-bold text-charcoal tracking-tight">
              Customer Details
            </h2>
            <span className="bg-leaf-100 text-leaf-800 border border-leaf-200 text-xs font-bold px-2.5 py-0.5 rounded-full">
              {summary.totalCustomers} Customers
            </span>
          </div>
          <p className="text-xs text-charcoal-muted mt-0.5">
            Track customer order frequency, total purchases, and ₹{REWARD_CLAIM_VALUE} product
            reward eligibility.
          </p>
        </div>

        {/* Reward Rule Pill */}
        <div className="flex items-center gap-2 text-xs text-green-800 bg-green-100 px-3 py-1.5 rounded-lg border border-green-200 self-start sm:self-auto">
          <Gift className="w-4 h-4 text-green-700 shrink-0" />
          <span className="font-semibold text-[11px]">
            {REWARD_REQUIRED_ORDERS}/{REWARD_REQUIRED_ORDERS} orders of ₹{REWARD_MIN_ORDER_AMOUNT}+
            each = Claim ₹{REWARD_CLAIM_VALUE} product
          </span>
        </div>
      </div>

      {/* 2. KPI Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white rounded-xl border border-borderNeutral p-3.5 sm:p-4 shadow-xs">
          <div className="flex items-center justify-between text-charcoal-muted mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Total Customers</span>
            <div className="w-7 h-7 rounded-lg bg-cream text-charcoal flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-charcoal">
            {summary.totalCustomers}
          </div>
          <div className="text-[10px] text-charcoal-muted mt-0.5">Active store buyers</div>
        </div>

        <div className="bg-white rounded-xl border border-borderNeutral p-3.5 sm:p-4 shadow-xs">
          <div className="flex items-center justify-between text-charcoal-muted mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Total Orders</span>
            <div className="w-7 h-7 rounded-lg bg-leaf-100 text-leaf-800 border border-leaf-200 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-charcoal">{summary.totalOrders}</div>
          <div className="text-[10px] text-charcoal-muted mt-0.5">
            Cumulative customer orders
          </div>
        </div>

        <div className="bg-white rounded-xl border border-borderNeutral p-3.5 sm:p-4 shadow-xs">
          <div className="flex items-center justify-between text-charcoal-muted mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Total Purchases</span>
            <div className="w-7 h-7 rounded-lg bg-leaf-100 text-leaf-800 border border-leaf-200 flex items-center justify-center">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-charcoal">
            ₹{summary.totalPurchase.toLocaleString("en-IN")}
          </div>
          <div className="text-[10px] text-charcoal-muted mt-0.5">Lifetime store spend</div>
        </div>

        <div className="bg-white rounded-xl border border-borderNeutral p-3.5 sm:p-4 shadow-xs">
          <div className="flex items-center justify-between text-charcoal-muted mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-green-800">
              ₹{REWARD_CLAIM_VALUE} Reward Eligible
            </span>
            <div className="w-7 h-7 rounded-lg bg-green-100 text-green-800 border border-green-200 flex items-center justify-center">
              <Gift className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-green-800">
            {summary.eligibleCount}
          </div>
          <div className="text-[10px] text-charcoal-muted mt-0.5">
            {summary.claimedCount} already claimed
          </div>
        </div>
      </div>

      {/* 3. Search & Filters */}
      <div className="bg-white rounded-xl border border-borderNeutral p-3.5 sm:p-4 shadow-sm space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          <div className="sm:col-span-5 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal-light" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by customer name, phone, email, or area..."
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

          <div className="sm:col-span-4">
            <select
              value={rewardFilter}
              onChange={(e) => setRewardFilter(e.target.value as RewardFilter)}
              className="w-full px-3 py-2 rounded-lg bg-cream-50 border border-borderNeutral text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-leaf cursor-pointer"
            >
              <option value="All">All Customers ({customers.length})</option>
              <option value="Eligible">
                Eligible for ₹{REWARD_CLAIM_VALUE} Claim ({summary.eligibleCount})
              </option>
              <option value="Claimed">Reward Claimed ({summary.claimedCount})</option>
              <option value="InProgress">
                In Progress (&lt;{REWARD_REQUIRED_ORDERS}/{REWARD_REQUIRED_ORDERS})
              </option>
            </select>
          </div>

          <div className="sm:col-span-3 flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as CustomerSort)}
              className="w-full px-2.5 py-2 rounded-lg bg-cream-50 border border-borderNeutral text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-leaf cursor-pointer"
            >
              <option value="purchase-high">Sort: Highest Purchase</option>
              <option value="orders-high">Sort: Most Orders</option>
              <option value="qualifying-high">Sort: 15/15 Progress</option>
              <option value="name-asc">Sort: Name (A–Z)</option>
            </select>

            {(searchQuery || rewardFilter !== "All" || sortBy !== "purchase-high") && (
              <button
                onClick={handleResetFilters}
                className="p-2 rounded-lg border border-borderNeutral text-charcoal-light hover:text-charcoal hover:bg-cream transition shrink-0"
                title="Reset filters"
                aria-label="Reset filters"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="text-xs text-charcoal-muted pt-1 border-t border-borderNeutral/60">
          Showing <strong className="text-charcoal">{filteredCustomers.length}</strong> of{" "}
          {customers.length} customers
        </div>
      </div>

      {/* 4. Customer Table & Mobile View */}
      <div className="bg-white rounded-xl border border-borderNeutral overflow-hidden shadow-sm">
        {filteredCustomers.length === 0 ? (
          <div className="p-8 sm:p-12 text-center text-charcoal">
            <div className="w-12 h-12 rounded-full bg-cream border border-borderNeutral flex items-center justify-center mx-auto mb-3 text-charcoal-light">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base mb-1">No matching customers</h3>
            <p className="text-xs text-charcoal-muted max-w-sm mx-auto mb-4">
              Try adjusting your search query or reward eligibility filter.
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
            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs text-charcoal">
                <thead>
                  <tr className="border-b border-borderNeutral bg-cream-50 text-[11px] text-charcoal-light font-bold uppercase tracking-wider">
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-3">Area &amp; Address</th>
                    <th className="py-3 px-3">Orders Count</th>
                    <th className="py-3 px-3">Total Purchase</th>
                    <th className="py-3 px-3">
                      ₹{REWARD_MIN_ORDER_AMOUNT}+ Progress ({REWARD_REQUIRED_ORDERS}/
                      {REWARD_REQUIRED_ORDERS})
                    </th>
                    <th className="py-3 px-3">₹{REWARD_CLAIM_VALUE} Claim Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-borderNeutral/60">
                  {filteredCustomers.map((customer) => {
                    const progressPct = Math.min(
                      100,
                      Math.round(
                        (customer.qualifyingOrdersCount / REWARD_REQUIRED_ORDERS) * 100
                      )
                    );
                    return (
                      <tr
                        key={customer.id}
                        onClick={() => setSelectedCustomerId(customer.id)}
                        className="hover:bg-cream-50/50 transition cursor-pointer"
                      >
                        {/* Customer */}
                        <td className="py-3 px-4">
                          <div className="font-bold text-charcoal">{customer.name}</div>
                          <div className="text-[11px] text-charcoal-muted flex items-center gap-1 mt-0.5">
                            <Phone className="w-3 h-3 text-charcoal-light" />
                            <span>{customer.phone}</span>
                          </div>
                          {customer.email && (
                            <div className="text-[10px] text-charcoal-light truncate max-w-[190px]">
                              {customer.email}
                            </div>
                          )}
                        </td>

                        {/* Area */}
                        <td className="py-3 px-3">
                          <div className="font-medium text-charcoal truncate max-w-[180px]">
                            {customer.customerArea}
                          </div>
                          <div className="text-[11px] text-charcoal-muted truncate max-w-[180px]">
                            {customer.deliveryAddress}
                          </div>
                        </td>

                        {/* Total Orders */}
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span className="font-black text-sm text-charcoal">
                            {customer.totalOrders}
                          </span>
                          <span className="text-[11px] text-charcoal-muted ml-1">
                            {customer.totalOrders === 1 ? "order" : "orders"}
                          </span>
                        </td>

                        {/* Total Purchase */}
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span className="font-black text-sm text-charcoal">
                            ₹{customer.totalPurchaseAmount.toLocaleString("en-IN")}
                          </span>
                        </td>

                        {/* 15/15 Progress */}
                        <td className="py-3 px-3 whitespace-nowrap">
                          <div className="w-32">
                            <div className="flex items-center justify-between text-[11px] font-bold mb-1">
                              <span
                                className={
                                  customer.isEligibleForReward ? "text-green-700" : "text-charcoal"
                                }
                              >
                                {customer.qualifyingOrdersCount} / {REWARD_REQUIRED_ORDERS}
                              </span>
                              <span className="text-[10px] text-charcoal-muted">
                                {progressPct}%
                              </span>
                            </div>
                            <div className="w-full bg-borderNeutral h-1.5 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  customer.isEligibleForReward ? "bg-green-600" : "bg-leaf"
                                }`}
                                style={{ width: `${progressPct}%` }}
                              />
                            </div>
                          </div>
                        </td>

                        {/* Claim Status */}
                        <td className="py-3 px-3 whitespace-nowrap">
                          {customer.claim ? (
                            <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 border border-blue-200 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                              <CheckCircle2 className="w-3 h-3" />
                              <span>Claimed (₹{customer.claim.productValue})</span>
                            </span>
                          ) : customer.isEligibleForReward ? (
                            <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 border border-green-200 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                              <Gift className="w-3 h-3" />
                              <span>Eligible — ₹{REWARD_CLAIM_VALUE}</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center bg-cream text-charcoal-muted border border-borderNeutral text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                              {REWARD_REQUIRED_ORDERS - customer.qualifyingOrdersCount} more needed
                            </span>
                          )}
                        </td>

                        {/* Actions */}
                        <td
                          className="py-3 px-4 text-right whitespace-nowrap"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            onClick={() => setSelectedCustomerId(customer.id)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition active:scale-95 shadow-2xs ${
                              customer.isEligibleForReward && !customer.claim
                                ? "bg-green-600 hover:bg-green-700 text-white"
                                : "border border-borderNeutral bg-white hover:bg-leaf hover:border-leaf hover:text-white text-charcoal"
                            }`}
                          >
                            {customer.isEligibleForReward && !customer.claim ? (
                              <>
                                <Gift className="w-3.5 h-3.5" />
                                <span>Claim ₹{REWARD_CLAIM_VALUE}</span>
                              </>
                            ) : (
                              <>
                                <Eye className="w-3.5 h-3.5" />
                                <span>View Details</span>
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards View */}
            <div className="md:hidden divide-y divide-borderNeutral/60">
              {filteredCustomers.map((customer) => (
                <div
                  key={customer.id}
                  onClick={() => setSelectedCustomerId(customer.id)}
                  className="p-3.5 space-y-2.5 hover:bg-cream-50/40 transition"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-xs text-charcoal">{customer.name}</h4>
                      <div className="text-[11px] text-charcoal-muted">{customer.phone}</div>
                    </div>
                    {customer.claim ? (
                      <span className="bg-blue-100 text-blue-800 border border-blue-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Claimed ₹{customer.claim.productValue}
                      </span>
                    ) : customer.isEligibleForReward ? (
                      <span className="bg-green-100 text-green-800 border border-green-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Eligible ₹{REWARD_CLAIM_VALUE}
                      </span>
                    ) : (
                      <span className="bg-cream text-charcoal-muted border border-borderNeutral text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {customer.qualifyingOrdersCount}/{REWARD_REQUIRED_ORDERS} ₹500+
                      </span>
                    )}
                  </div>

                  <div className="text-[11px] text-charcoal-muted flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-charcoal-light shrink-0" />
                    <span className="truncate">{customer.customerArea}</span>
                  </div>

                  <div className="flex items-center justify-between bg-cream/50 p-2 rounded-lg border border-borderNeutral/80 text-xs">
                    <div>
                      <span className="text-[10px] text-charcoal-light block">Orders</span>
                      <span className="font-bold text-charcoal">{customer.totalOrders}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-charcoal-light block">₹500+ Qualified</span>
                      <span className="font-bold text-charcoal">
                        {customer.qualifyingOrdersCount}/{REWARD_REQUIRED_ORDERS}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-charcoal-light block">Total Purchase</span>
                      <span className="font-black text-charcoal">
                        ₹{customer.totalPurchaseAmount.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Customer Details & Reward Claim Modal */}
      <CustomerDetailsModal
        isOpen={Boolean(selectedCustomer)}
        onClose={() => setSelectedCustomerId(null)}
        customer={selectedCustomer}
        onClaimReward={handleClaimReward}
      />
    </div>
  );
}
