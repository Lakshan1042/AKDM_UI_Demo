"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Truck, X, SlidersHorizontal } from "lucide-react";

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-cream text-charcoal text-xs border-b border-borderNeutral relative z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row items-center justify-between gap-1 sm:gap-4">
        {/* Left message */}
        <div className="flex items-center gap-2 text-center sm:text-left font-normal text-charcoal">
          <Truck className="w-3.5 h-3.5 text-leaf-600 shrink-0" />
          <span>
            <strong className="font-semibold text-charcoal">Fresh groceries. Great prices.</strong> Delivered to your doorstep in 2 hours.
          </span>
        </div>

        {/* Right meta info */}
        <div className="hidden md:flex items-center gap-6 text-charcoal-muted text-xs">
          <div className="flex items-center gap-1.5 hover:text-charcoal transition cursor-pointer">
            <MapPin className="w-3.5 h-3.5 text-leaf-600" />
            <span>Delivering to: <strong className="text-charcoal font-medium">Chennai 600001</strong></span>
          </div>
          <div className="h-3 w-px bg-borderNeutral" />
          <div className="flex items-center gap-1.5 hover:text-charcoal transition">
            <Phone className="w-3.5 h-3.5 text-leaf-600" />
            <span>Store Help: <strong className="text-charcoal font-medium">1800-AKDM-MART</strong></span>
          </div>
          <div className="h-3 w-px bg-borderNeutral" />
          <Link
            href="/admin"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white hover:bg-cream-200 border border-borderNeutral text-charcoal font-bold text-[10px] transition"
          >
            <SlidersHorizontal className="w-2.5 h-2.5 text-leaf-600" />
            <span>Admin Portal</span>
          </Link>
          <button
            onClick={() => setDismissed(true)}
            aria-label="Dismiss announcement"
            className="text-charcoal-light hover:text-charcoal p-0.5 rounded transition"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
