"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, Truck, Clock, Zap, ArrowRight } from "lucide-react";
import { useAdminOrders } from "@/hooks/useAdminOrders";

export default function OrderActivitySummary() {
  const { orders } = useAdminOrders();

  const total = Math.max(1, orders.length);
  const delivered = orders.filter((o) => o.status === "Delivered").length;
  const inTransit = orders.filter((o) => o.status === "Out for Delivery").length;
  const packing = orders.filter((o) => o.status === "Processing" || o.status === "Confirmed" || o.status === "Pending").length;

  const deliveredPct = Math.round((delivered / total) * 100);
  const inTransitPct = Math.round((inTransit / total) * 100);
  const packingPct = Math.max(0, 100 - deliveredPct - inTransitPct);

  return (
    <div className="bg-white rounded-xl border border-borderNeutral p-4 sm:p-5 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-leaf-50 border border-leaf-200 flex items-center justify-center text-leaf-600">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-charcoal">Fulfillment Progress</h2>
            <p className="text-[11px] text-charcoal-muted">Today's local delivery pipeline</p>
          </div>
        </div>
        <span className="text-xs font-bold text-leaf-800 bg-leaf-100 border border-leaf-200 px-2 py-0.5 rounded-full">
          98.2% On-Time
        </span>
      </div>

      {/* Multi-segment status bar */}
      <div className="w-full h-2.5 rounded-full overflow-hidden flex bg-borderNeutral my-3">
        <div
          style={{ width: `${deliveredPct}%` }}
          className="bg-leaf h-full transition-all duration-300"
          title={`Delivered: ${delivered}`}
        />
        <div
          style={{ width: `${inTransitPct}%` }}
          className="bg-amber-500 h-full transition-all duration-300"
          title={`In Transit: ${inTransit}`}
        />
        <div
          style={{ width: `${packingPct}%` }}
          className="bg-promo h-full transition-all duration-300"
          title={`Packing/Pending: ${packing}`}
        />
      </div>

      {/* Breakdown Pills */}
      <div className="grid grid-cols-3 gap-2 text-center pt-1">
        <Link
          href="/admin/orders"
          className="p-2 rounded-lg bg-leaf-50 border border-leaf-200/60 hover:border-leaf transition block"
        >
          <div className="flex items-center justify-center gap-1 text-[11px] font-semibold text-leaf-800">
            <CheckCircle2 className="w-3 h-3 text-leaf-600" />
            <span>Delivered</span>
          </div>
          <span className="text-sm font-bold text-charcoal block mt-0.5">{delivered}</span>
        </Link>

        <Link
          href="/admin/orders"
          className="p-2 rounded-lg bg-amber-50 border border-amber-200/60 hover:border-amber-400 transition block"
        >
          <div className="flex items-center justify-center gap-1 text-[11px] font-semibold text-amber-800">
            <Truck className="w-3 h-3 text-amber-600" />
            <span>In Transit</span>
          </div>
          <span className="text-sm font-bold text-charcoal block mt-0.5">{inTransit}</span>
        </Link>

        <Link
          href="/admin/orders"
          className="p-2 rounded-lg bg-promo-light border border-promo-border/60 hover:border-promo transition block"
        >
          <div className="flex items-center justify-center gap-1 text-[11px] font-semibold text-promo">
            <Clock className="w-3 h-3 text-promo" />
            <span>Packing</span>
          </div>
          <span className="text-sm font-bold text-charcoal block mt-0.5">{packing}</span>
        </Link>
      </div>
    </div>
  );
}

