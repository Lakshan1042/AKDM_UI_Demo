"use client";

import React from "react";
import { Product } from "@/types";
import ProductCard from "./ProductCard";
import { Zap, Clock, ArrowRight } from "lucide-react";

interface TodaysDealsProps {
  products: Product[];
  onViewAllDeals: () => void;
}

export default function TodaysDeals({ products, onViewAllDeals }: TodaysDealsProps) {
  const dealProducts = products.filter((p) => p.isDeal);

  if (dealProducts.length === 0) return null;

  return (
    <section id="todays-deals" className="py-6 sm:py-8 border-b border-borderNeutral bg-cream/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with timer and discount highlight */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 sm:mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-promo text-white flex items-center justify-center shadow-sm">
              <Zap className="w-4 h-4 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-charcoal tracking-tight">
                  Today's Super Deals
                </h2>
                <span className="bg-promo-light text-promo border border-promo-border text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Clock className="w-3 h-3 text-promo" />
                  <span>Ends in 06h 45m</span>
                </span>
              </div>
              <p className="text-xs text-charcoal-muted mt-0.5">
                Handpicked price drops on daily grocery essentials and fresh produce
              </p>
            </div>
          </div>

          <button
            onClick={onViewAllDeals}
            className="self-start sm:self-auto text-xs font-semibold text-leaf-600 hover:text-leaf-700 flex items-center gap-1 py-1 transition"
          >
            <span>View All Deals</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Product Grid - 2 cols on mobile, 3 on tablet, 5 on desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {dealProducts.slice(0, 5).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
