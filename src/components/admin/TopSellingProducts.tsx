"use client";

import React from "react";
import Link from "next/link";
import { TOP_SELLING_PRODUCTS } from "@/data/adminMockData";
import { Award, ArrowRight } from "lucide-react";

export default function TopSellingProducts() {
  const maxUnits = Math.max(...TOP_SELLING_PRODUCTS.map((p) => p.unitsSold));

  return (
    <div className="bg-white rounded-xl border border-borderNeutral p-4 sm:p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-leaf-50 border border-leaf-200 flex items-center justify-center text-leaf-600">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-charcoal">Top Selling Products</h2>
            <p className="text-[11px] text-charcoal-muted">Highest grocery sales today</p>
          </div>
        </div>
      </div>

      {/* Product List */}
      <div className="space-y-3">
        {TOP_SELLING_PRODUCTS.map((product, index) => {
          const percent = Math.round((product.unitsSold / maxUnits) * 100);
          return (
            <div
              key={product.id}
              className="p-2.5 rounded-lg border border-borderNeutral/80 bg-cream-50/50 hover:bg-cream transition"
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-5 h-5 rounded-full bg-cream border border-borderNeutral text-charcoal font-bold text-[10px] flex items-center justify-center shrink-0">
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xs font-semibold text-charcoal truncate" title={product.name}>
                      {product.name}
                    </h3>
                    <span className="text-[10px] text-charcoal-muted">{product.category}</span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-charcoal block">
                    ₹{product.revenue.toLocaleString("en-IN")}
                  </span>
                  <span className="text-[10px] text-leaf-700 font-semibold">
                    {product.unitsSold} sold
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-borderNeutral h-1 rounded-full overflow-hidden mt-1.5">
                <div
                  className="bg-leaf h-full rounded-full transition-all duration-300"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <Link
        href="/admin/products"
        className="w-full mt-3 py-2 text-center text-xs font-semibold text-leaf-700 hover:text-leaf-800 bg-cream/60 hover:bg-cream border border-borderNeutral rounded-lg block transition"
      >
        View All Products in Catalogue →
      </Link>
    </div>
  );
}
