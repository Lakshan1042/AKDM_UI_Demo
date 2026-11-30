"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LOW_STOCK_ALERTS } from "@/data/adminMockData";
import { AlertTriangle, Plus, Check } from "lucide-react";
import { LowStockAlert } from "@/types/admin";

export default function LowStockAlerts() {
  const [items, setItems] = useState<LowStockAlert[]>(LOW_STOCK_ALERTS);
  const [restockedId, setRestockedId] = useState<string | null>(null);

  const handleRestock = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              currentStock: item.currentStock + 20,
              status: "Low Stock" as const,
            }
          : item
      )
    );
    setRestockedId(id);
    setTimeout(() => setRestockedId(null), 2500);
  };

  return (
    <div className="bg-white rounded-xl border border-borderNeutral p-4 sm:p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-promo-light border border-promo-border flex items-center justify-center text-promo">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-charcoal">Low Stock Alerts</h2>
            <p className="text-[11px] text-charcoal-muted">Items nearing minimum inventory threshold</p>
          </div>
        </div>
        <span className="bg-promo text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
          {items.length} items
        </span>
      </div>

      {/* Restock List */}
      <div className="space-y-2.5">
        {items.map((item) => {
          const isCritical = item.status === "Critical" && item.currentStock <= item.threshold / 2;
          const isJustRestocked = restockedId === item.id;

          return (
            <div
              key={item.id}
              className={`p-2.5 rounded-lg border transition flex items-center justify-between gap-3 ${
                isCritical
                  ? "bg-promo-light/40 border-promo-border"
                  : "bg-cream-50/50 border-borderNeutral"
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span
                    className={`text-[9px] font-bold uppercase px-1.5 py-0.2 rounded ${
                      isCritical
                        ? "bg-promo text-white"
                        : "bg-cream text-charcoal-muted border border-borderNeutral"
                    }`}
                  >
                    {isCritical ? "Critical" : "Low"}
                  </span>
                  <span className="text-[10px] text-charcoal-muted">{item.category}</span>
                </div>
                <h3 className="text-xs font-semibold text-charcoal truncate" title={item.name}>
                  {item.name}
                </h3>
                <div className="text-[11px] text-charcoal-muted mt-0.5">
                  Stock: <strong className="text-charcoal font-bold">{item.currentStock}</strong> / min {item.threshold} {item.unit}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handleRestock(item.id)}
                className={`shrink-0 flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded transition shadow-sm active:scale-95 ${
                  isJustRestocked
                    ? "bg-leaf text-white border border-leaf"
                    : "bg-white text-charcoal hover:border-leaf hover:bg-leaf-50 border border-borderNeutral"
                }`}
                title="Create Restock Purchase Order"
              >
                {isJustRestocked ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>+20 Added</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5 text-leaf-600" />
                    <span>Restock</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      <Link
        href="/admin/inventory"
        className="w-full mt-3 py-2 text-center text-xs font-semibold text-leaf-700 hover:text-leaf-800 bg-cream/60 hover:bg-cream border border-borderNeutral rounded-lg block transition"
      >
        Manage All Stock in Inventory →
      </Link>
    </div>
  );
}
