"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLoyalty } from "@/context/LoyaltyContext";
import {
  X,
  Package,
  MapPin,
  CreditCard,
  HelpCircle,
  Shield,
  LogOut,
  ArrowRight,
  LayoutDashboard,
  Award,
  Coins,
  ChevronDown,
  ChevronUp,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react";

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AccountModal({ isOpen, onClose }: AccountModalProps) {
  const { points, transactions, tier, nextTierTarget } = useLoyalty();
  const [showHistory, setShowHistory] = useState(false);

  if (!isOpen) return null;

  const progressPct = nextTierTarget
    ? Math.min(100, Math.round((points / nextTierTarget) * 100))
    : 100;
  const pointsToNext = nextTierTarget ? Math.max(0, nextTierTarget - points) : 0;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/40 transition-opacity" onClick={onClose} />

      <div className="relative bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden z-10 border border-borderNeutral max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-cream border-b border-borderNeutral p-5 relative shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-charcoal-light hover:text-charcoal p-1 rounded-full transition"
            aria-label="Close account modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-leaf text-white flex items-center justify-center font-bold text-lg shadow-sm shrink-0">
              RK
            </div>
            <div>
              <h3 className="font-bold text-base text-charcoal">Rajesh Kumar</h3>
              <p className="text-xs text-charcoal-muted">+91 98401 23456 • rajesh@example.com</p>
              <span className="inline-flex items-center gap-1 mt-1 text-[10px] bg-leaf-50 text-leaf-800 px-2 py-0.5 rounded font-semibold border border-leaf-200">
                <Award className="w-3 h-3 text-leaf-700" />
                <span>AKDM Fresh Club • {tier} Member</span>
              </span>
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-grow">
          {/* Loyalty Points Summary Card */}
          <div className="p-4 pb-2">
            <div className="bg-cream-50 border border-borderNeutral rounded-xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-promo-light border border-promo-border text-promo flex items-center justify-center shrink-0">
                    <Coins className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-charcoal-muted block">
                      Loyalty Points Balance
                    </span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-lg font-black text-charcoal">{points} pts</span>
                      <span className="text-[11px] font-semibold text-leaf-700">
                        (Worth ₹{points})
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowHistory((prev) => !prev)}
                  className="text-[11px] font-semibold text-charcoal bg-white hover:bg-cream border border-borderNeutral px-2.5 py-1.5 rounded-lg flex items-center gap-1 transition shrink-0"
                >
                  <span>{showHistory ? "Hide Log" : "History"}</span>
                  {showHistory ? (
                    <ChevronUp className="w-3 h-3" />
                  ) : (
                    <ChevronDown className="w-3 h-3" />
                  )}
                </button>
              </div>

              {/* Tier Progress Bar */}
              <div>
                <div className="flex items-center justify-between text-[11px] text-charcoal-muted mb-1">
                  <span>
                    {nextTierTarget ? (
                      <>
                        <strong className="text-charcoal">{pointsToNext} pts</strong> away from{" "}
                        <strong className="text-charcoal">
                          {tier === "Fresh" ? "Silver" : "Gold"} Tier
                        </strong>
                      </>
                    ) : (
                      <strong className="text-leaf-700">Gold Member perks unlocked!</strong>
                    )}
                  </span>
                  <span className="font-semibold text-charcoal">{progressPct}%</span>
                </div>
                <div className="w-full bg-borderNeutral h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-leaf h-full rounded-full transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <p className="text-[10px] text-charcoal-light mt-1.5">
                  Earn 1 point per ₹50 spent • Redeem 1 pt = ₹1 discount in cart
                </p>
              </div>

              {/* Expandable Points Activity History */}
              {showHistory && (
                <div className="pt-2 border-t border-borderNeutral space-y-1.5 max-h-40 overflow-y-auto">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-charcoal-light">
                    Recent Points Activity
                  </div>
                  {transactions.map((tx) => {
                    const isEarned = tx.type === "earned";
                    return (
                      <div
                        key={tx.id}
                        className="flex items-center justify-between bg-white border border-borderNeutral/80 rounded-lg px-2.5 py-1.5 text-[11px]"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          {isEarned ? (
                            <ArrowDownLeft className="w-3.5 h-3.5 text-leaf-600 shrink-0" />
                          ) : (
                            <ArrowUpRight className="w-3.5 h-3.5 text-promo shrink-0" />
                          )}
                          <div className="min-w-0">
                            <span className="font-medium text-charcoal block truncate">
                              {tx.title}
                            </span>
                            <span className="text-[10px] text-charcoal-light">{tx.date}</span>
                          </div>
                        </div>
                        <span
                          className={`font-bold shrink-0 ml-2 ${
                            isEarned ? "text-leaf-700" : "text-promo"
                          }`}
                        >
                          {isEarned ? `+${tx.points}` : tx.points} pts
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Menu list */}
          <div className="p-4 pt-2 space-y-1 text-xs text-charcoal">
            <div className="px-3 py-2 text-[11px] font-semibold text-charcoal-light uppercase tracking-wider">
              My Account
            </div>

            <Link
              href="/admin/orders"
              onClick={onClose}
              className="flex items-center justify-between p-2.5 rounded-lg hover:bg-cream cursor-pointer transition"
            >
              <div className="flex items-center gap-3">
                <Package className="w-4 h-4 text-leaf-600" />
                <div>
                  <span className="font-semibold text-charcoal block">Orders & Re-order</span>
                  <span className="text-[11px] text-charcoal-muted">Track live delivery & past orders</span>
                </div>
              </div>
              <span className="text-leaf-600 font-semibold text-[11px]">View Orders →</span>
            </Link>

            <div className="flex items-center justify-between p-2.5 rounded-lg hover:bg-cream cursor-pointer transition">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-leaf-600" />
                <div>
                  <span className="font-semibold text-charcoal block">Saved Addresses</span>
                  <span className="text-[11px] text-charcoal-muted">Anna Nagar East, Chennai</span>
                </div>
              </div>
              <span className="text-charcoal-light text-[11px]">Edit</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-lg hover:bg-cream cursor-pointer transition">
              <div className="flex items-center gap-3">
                <CreditCard className="w-4 h-4 text-leaf-600" />
                <div>
                  <span className="font-semibold text-charcoal block">Payment Methods</span>
                  <span className="text-[11px] text-charcoal-muted">Google Pay UPI • RuPay Card</span>
                </div>
              </div>
              <span className="text-charcoal-light text-[11px]">Manage</span>
            </div>

            <div className="border-t border-borderNeutral my-2 pt-2">
              <div className="px-3 py-1.5 text-[11px] font-semibold text-charcoal-light uppercase tracking-wider">
                Customer Support
              </div>

              <div className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-cream cursor-pointer transition">
                <HelpCircle className="w-4 h-4 text-leaf-600" />
                <span className="font-medium text-charcoal">Help Center & FAQs</span>
              </div>

              <div className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-cream cursor-pointer transition">
                <Shield className="w-4 h-4 text-leaf-600" />
                <span className="font-medium text-charcoal">Privacy & Terms</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer with Role Switcher */}
        <div className="p-3 bg-cream border-t border-borderNeutral space-y-2 shrink-0">
          <Link
            href="/admin"
            className="w-full bg-leaf hover:bg-leaf-600 text-white font-bold py-2 px-3 rounded-lg text-xs flex items-center justify-center gap-1.5 shadow-sm transition"
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Switch to Admin Portal (Manager View)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <div className="flex items-center justify-between text-[11px] pt-1">
            <span className="text-charcoal-muted">
              Current Role: <strong className="text-leaf-700">Customer Store</strong>
            </span>
            <button
              onClick={onClose}
              className="flex items-center gap-1 text-xs text-rose-600 hover:text-rose-700 font-semibold transition"
            >
              <LogOut className="w-3 h-3" />
              <span>Close</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
