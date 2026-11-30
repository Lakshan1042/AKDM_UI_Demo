"use client";

import React, { useState } from "react";
import { WEEKLY_SALES_DATA } from "@/data/adminMockData";
import { TrendingUp, BarChart2, Calendar } from "lucide-react";

export default function SalesOverviewChart() {
  const [activeDayIndex, setActiveDayIndex] = useState<number>(6); // Default: Sun (Today)
  const [viewMode, setViewMode] = useState<"sales" | "orders">("sales");

  const maxSales = Math.max(...WEEKLY_SALES_DATA.map((d) => d.sales));
  const maxOrders = Math.max(...WEEKLY_SALES_DATA.map((d) => d.orders));

  const totalWeeklySales = WEEKLY_SALES_DATA.reduce((sum, d) => sum + d.sales, 0);
  const totalWeeklyOrders = WEEKLY_SALES_DATA.reduce((sum, d) => sum + d.orders, 0);

  const activeData = WEEKLY_SALES_DATA[activeDayIndex];

  return (
    <div className="bg-white rounded-xl border border-borderNeutral p-4 sm:p-5 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-leaf-50 border border-leaf-200 flex items-center justify-center text-leaf-600">
              <TrendingUp className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-charcoal">Weekly Sales Overview</h2>
          </div>
          <p className="text-xs text-charcoal-muted mt-0.5">
            Total this week: <strong className="text-charcoal font-bold">₹{totalWeeklySales.toLocaleString("en-IN")}</strong> ({totalWeeklyOrders} orders)
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex items-center bg-cream p-1 rounded-lg border border-borderNeutral text-xs self-start sm:self-auto">
          <button
            onClick={() => setViewMode("sales")}
            className={`px-3 py-1 rounded-md font-semibold transition ${
              viewMode === "sales"
                ? "bg-white text-charcoal shadow-sm"
                : "text-charcoal-muted hover:text-charcoal"
            }`}
          >
            Revenue (₹)
          </button>
          <button
            onClick={() => setViewMode("orders")}
            className={`px-3 py-1 rounded-md font-semibold transition ${
              viewMode === "orders"
                ? "bg-white text-charcoal shadow-sm"
                : "text-charcoal-muted hover:text-charcoal"
            }`}
          >
            Orders Count
          </button>
        </div>
      </div>

      {/* Selected Day Quick Callout */}
      <div className="bg-cream/60 border border-borderNeutral rounded-lg p-3 mb-6 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-leaf-600" />
          <span className="font-semibold text-charcoal">
            {activeData.day} ({activeData.date}):
          </span>
          <span className="text-leaf-800 font-bold bg-leaf-100 border border-leaf-200 px-2 py-0.5 rounded text-[11px]">
            ₹{activeData.sales.toLocaleString("en-IN")} Revenue
          </span>
          <span className="text-charcoal-muted">
            • {activeData.orders} Orders placed
          </span>
        </div>
        <span className="text-[11px] text-charcoal-light">
          {activeDayIndex === 5
            ? "⭐ Peak Weekend Volume"
            : activeDayIndex === 6
            ? "⚡ Today (Ongoing)"
            : "Regular Mandi Day"}
        </span>
      </div>

      {/* Bar Chart Visualization */}
      <div className="relative pt-6 pb-2">
        {/* Y-axis guidelines */}
        <div className="absolute inset-x-0 top-6 bottom-8 flex flex-col justify-between pointer-events-none opacity-20">
          <div className="border-b border-charcoal w-full" />
          <div className="border-b border-charcoal w-full" />
          <div className="border-b border-charcoal w-full" />
        </div>

        {/* Chart Bars */}
        <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-44 sm:h-52 relative z-10 px-1">
          {WEEKLY_SALES_DATA.map((item, index) => {
            const isSelected = activeDayIndex === index;
            const heightPercent =
              viewMode === "sales"
                ? Math.round((item.sales / maxSales) * 100)
                : Math.round((item.orders / maxOrders) * 100);

            return (
              <div
                key={item.day}
                onClick={() => setActiveDayIndex(index)}
                className="flex flex-col items-center h-full justify-end cursor-pointer group"
              >
                {/* Value tooltip above bar on hover or select */}
                <span
                  className={`text-[10px] font-bold mb-1.5 transition ${
                    isSelected
                      ? "text-leaf-700 scale-105"
                      : "text-charcoal-light group-hover:text-charcoal"
                  }`}
                >
                  {viewMode === "sales"
                    ? `₹${Math.round(item.sales / 1000)}k`
                    : item.orders}
                </span>

                {/* Bar */}
                <div className="w-full max-w-[42px] bg-cream-200 rounded-t-md overflow-hidden relative transition-all duration-300">
                  <div
                    className={`w-full rounded-t-md transition-all duration-300 ${
                      isSelected
                        ? "bg-leaf shadow-md"
                        : "bg-leaf-300 group-hover:bg-leaf-400"
                    }`}
                    style={{ height: `${heightPercent}%` }}
                  />
                </div>

                {/* X-axis label */}
                <div className="mt-2 text-center">
                  <span
                    className={`block text-[11px] font-semibold leading-tight ${
                      isSelected ? "text-leaf-800" : "text-charcoal-muted"
                    }`}
                  >
                    {item.day.split(" ")[0]}
                  </span>
                  <span className="block text-[9px] text-charcoal-light">
                    {item.date.split(" ")[0]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
