"use client";

import React, { useState } from "react";
import { Sparkles, Copy, Check, ShieldCheck, Truck } from "lucide-react";

export default function PromotionalBanner() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText("AKDM150");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-4 sm:py-6 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-cream border border-borderNeutral rounded-2xl p-5 sm:p-7 relative overflow-hidden">
          <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            {/* Banner info */}
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-1.5 bg-promo-light text-promo border border-promo-border px-2.5 py-0.5 rounded text-[11px] font-bold tracking-wide uppercase">
                <Sparkles className="w-3 h-3" />
                <span>Monthly Pantry Stock-Up</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-charcoal tracking-tight">
                Get Flat ₹150 OFF on Everyday Staples
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-muted">
                Stock up your monthly pantry with Aashirvaad Atta, India Gate Rice, Pure Ghee, Edible Oils and Dals. Valid on orders above ₹1,499.
              </p>
              <div className="flex items-center gap-4 text-[11px] text-charcoal-muted pt-1">
                <span className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-leaf-600" />
                  Free Home Delivery
                </span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-leaf-600" />
                  100% Quality Guarantee
                </span>
              </div>
            </div>

            {/* Coupon Code Pill */}
            <div className="bg-white border border-borderNeutral rounded-xl p-4 flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto shadow-sm">
              <div>
                <span className="text-[10px] text-charcoal-light block uppercase font-bold tracking-wider text-center sm:text-left">
                  Use Promo Code
                </span>
                <div className="font-mono text-base font-black tracking-widest text-charcoal text-center sm:text-left">
                  AKDM150
                </div>
              </div>
              <button
                onClick={handleCopy}
                className="w-full sm:w-auto bg-promo hover:bg-promo-hover text-white font-bold px-4 py-2 rounded-lg text-xs transition flex items-center justify-center gap-1.5 active:scale-95 shadow-sm"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
