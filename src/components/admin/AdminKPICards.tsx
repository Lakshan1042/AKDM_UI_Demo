"use client";

import React from "react";
import Link from "next/link";
import { IndianRupee, ShoppingBag, Clock, AlertTriangle, ArrowRight } from "lucide-react";
import { useAdminProducts } from "@/hooks/useAdminProducts";
import { useAdminOrders } from "@/hooks/useAdminOrders";

export default function AdminKPICards() {
  const { products } = useAdminProducts();
  const { orders } = useAdminOrders();

  const lowStockCount = products.filter((p) => p.stock > 0 && p.stock <= p.minStock).length;
  const pendingOrdersCount = orders.filter((o) => o.status === "Pending").length;
  const deliveredOrdersCount = orders.filter((o) => o.status === "Delivered").length;

  const kpis = [
    {
      title: "Today's Sales",
      value: "₹24,850",
      subtitle: "+12.4% vs yesterday",
      badge: "On Target",
      badgeType: "success" as const,
      icon: <IndianRupee className="w-5 h-5 text-leaf-600" />,
      href: "/admin/orders",
    },
    {
      title: "Orders Today",
      value: `${orders.length}`,
      subtitle: `${deliveredOrdersCount} orders completed`,
      badge: `${orders.length} Active`,
      badgeType: "info" as const,
      icon: <ShoppingBag className="w-5 h-5 text-leaf-600" />,
      href: "/admin/orders",
    },
    {
      title: "Pending Orders",
      value: `${pendingOrdersCount}`,
      subtitle: pendingOrdersCount > 0 ? "Requires packing line attention" : "Queue all cleared",
      badge: pendingOrdersCount > 0 ? "Action Required" : "Cleared",
      badgeType: pendingOrdersCount > 0 ? ("warning" as const) : ("success" as const),
      icon: <Clock className="w-5 h-5 text-promo" />,
      href: "/admin/orders",
    },
    {
      title: "Low Stock Items",
      value: `${lowStockCount}`,
      subtitle: "Items below reorder threshold",
      badge: lowStockCount > 0 ? "Restock Needed" : "Optimal",
      badgeType: lowStockCount > 0 ? ("warning" as const) : ("success" as const),
      icon: <AlertTriangle className="w-5 h-5 text-promo" />,
      href: "/admin/inventory",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {kpis.map((kpi) => {
        const isWarning = kpi.badgeType === "warning";
        return (
          <Link
            key={kpi.title}
            href={kpi.href}
            className="bg-white rounded-xl border border-borderNeutral p-4 sm:p-5 shadow-sm hover:shadow hover:border-leaf/50 transition flex flex-col justify-between group cursor-pointer"
          >
            {/* Top row: Title and Icon */}
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-semibold text-charcoal-muted line-clamp-1 group-hover:text-charcoal transition">
                {kpi.title}
              </span>
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border ${
                  isWarning
                    ? "bg-promo-light border-promo-border"
                    : "bg-leaf-50 border-leaf-200"
                }`}
              >
                {kpi.icon}
              </div>
            </div>

            {/* Middle: Big Value */}
            <div className="my-1">
              <span className="text-xl sm:text-2xl font-black text-charcoal tracking-tight">
                {kpi.value}
              </span>
            </div>

            {/* Bottom: Subtitle and Badge */}
            <div className="flex items-center justify-between gap-1 pt-1 text-[11px] border-t border-borderNeutral/60 mt-2">
              <span className="text-charcoal-light truncate">{kpi.subtitle}</span>
              {kpi.badge && (
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                    isWarning
                      ? "bg-promo-light text-promo border border-promo-border"
                      : "bg-leaf-100 text-leaf-800 border border-leaf-200"
                  }`}
                >
                  {kpi.badge}
                </span>
              )}
            </div>
          </Link>
        );
      })}
    </div>
  );
}

