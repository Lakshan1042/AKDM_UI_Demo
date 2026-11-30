"use client";

import React from "react";
import Link from "next/link";
import { X, Package, MapPin, CreditCard, HelpCircle, Shield, LogOut, ArrowRight, LayoutDashboard } from "lucide-react";

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AccountModal({ isOpen, onClose }: AccountModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/40 transition-opacity" onClick={onClose} />

      <div className="relative bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden z-10 border border-borderNeutral">
        {/* Header */}
        <div className="bg-cream border-b border-borderNeutral p-5 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-charcoal-light hover:text-charcoal p-1 rounded-full transition"
            aria-label="Close account modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-leaf text-white flex items-center justify-center font-bold text-lg shadow-sm">
              RK
            </div>
            <div>
              <h3 className="font-bold text-base text-charcoal">Rajesh Kumar</h3>
              <p className="text-xs text-charcoal-muted">+91 98401 23456 • rajesh@example.com</p>
              <span className="inline-block mt-1 text-[10px] bg-leaf-50 text-leaf-800 px-2 py-0.5 rounded font-semibold border border-leaf-200">
                AKDM Club Member (240 Savings Pts)
              </span>
            </div>
          </div>
        </div>

        {/* Menu list */}
        <div className="p-4 space-y-1 text-xs text-charcoal">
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

        {/* Footer with Role Switcher */}
        <div className="p-3 bg-cream border-t border-borderNeutral space-y-2">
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
