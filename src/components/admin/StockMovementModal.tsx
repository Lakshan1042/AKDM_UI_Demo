"use client";

import React, { useState, useMemo } from "react";
import { StockMovement } from "@/types/admin";
import {
  X,
  History,
  ArrowUpRight,
  ArrowDownLeft,
  Search,
  Filter,
  Package,
  Layers,
  Calendar,
  UserCheck
} from "lucide-react";

interface StockMovementModalProps {
  isOpen: boolean;
  onClose: () => void;
  movements: StockMovement[];
}

export default function StockMovementModal({
  isOpen,
  onClose,
  movements,
}: StockMovementModalProps) {
  const [filterType, setFilterType] = useState<"All" | "Added" | "Removed">("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMovements = useMemo(() => {
    return movements.filter((m) => {
      if (filterType !== "All" && m.type !== filterType) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = m.productName.toLowerCase().includes(q);
        const matchSku = m.sku.toLowerCase().includes(q);
        const matchReason = m.reason.toLowerCase().includes(q);
        if (!matchName && !matchSku && !matchReason) return false;
      }
      return true;
    });
  }, [movements, filterType, searchQuery]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/40 transition-opacity" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative bg-white rounded-xl shadow-2xl max-w-2xl w-full border border-borderNeutral z-10 text-xs text-charcoal overflow-hidden animate-scale-up flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-borderNeutral bg-white shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-leaf-100 text-leaf border border-leaf-200 flex items-center justify-center">
              <History className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm text-charcoal">Stock Movement History</h3>
                <span className="bg-cream border border-borderNeutral px-2 py-0.2 rounded-full text-[10px] font-bold text-charcoal-muted">
                  {movements.length} logged
                </span>
              </div>
              <p className="text-[11px] text-charcoal-muted">Recent inventory adjustments, deliveries & write-offs</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-charcoal-light hover:text-charcoal hover:bg-cream transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="p-3 sm:p-4 bg-cream/30 border-b border-borderNeutral flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-between shrink-0">
          {/* Search */}
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-charcoal-light" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by product, SKU or reason..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white border border-borderNeutral text-xs text-charcoal placeholder:text-charcoal-light focus:outline-none focus:ring-1 focus:ring-leaf transition"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 shrink-0">
            {(["All", "Added", "Removed"] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${
                  filterType === type
                    ? "bg-leaf text-white border-leaf shadow-sm"
                    : "bg-white border-borderNeutral text-charcoal hover:bg-cream"
                }`}
              >
                {type === "Added" ? "+ Added" : type === "Removed" ? "- Removed" : "All"}
              </button>
            ))}
          </div>
        </div>

        {/* Movements Timeline / List */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-3 flex-grow">
          {filteredMovements.length === 0 ? (
            <div className="py-12 text-center text-charcoal-light">
              <History className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="font-semibold text-xs text-charcoal">No stock movements found</p>
              <p className="text-[11px] text-charcoal-muted mt-0.5">
                Adjust stock quantities on the inventory table to record new movements.
              </p>
            </div>
          ) : (
            filteredMovements.map((mov) => {
              const isAdded = mov.type === "Added";
              return (
                <div
                  key={mov.id}
                  className="bg-white border border-borderNeutral rounded-lg p-3 sm:p-3.5 hover:border-leaf/50 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border mt-0.5 ${
                        isAdded
                          ? "bg-leaf-100 text-leaf-800 border-leaf-200"
                          : "bg-rose-50 text-rose-700 border-rose-200"
                      }`}
                    >
                      {isAdded ? (
                        <ArrowDownLeft className="w-4 h-4" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4" />
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-bold text-xs text-charcoal leading-snug">
                          {mov.productName}
                        </h4>
                        <span className="font-mono text-[10px] text-charcoal-muted font-bold">
                          {mov.sku}
                        </span>
                      </div>

                      <p className="text-[11px] text-charcoal-muted mt-0.5">
                        <strong className="text-charcoal font-medium">Reason:</strong> {mov.reason}
                      </p>

                      <div className="flex items-center gap-2 text-[10px] text-charcoal-light mt-1 flex-wrap">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{mov.timestamp}</span>
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <UserCheck className="w-3 h-3" />
                          <span>{mov.adjustedBy}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Quantity & Balance Badge */}
                  <div className="text-left sm:text-right shrink-0 bg-cream/40 sm:bg-transparent p-2 sm:p-0 rounded border sm:border-0 border-borderNeutral/60">
                    <div
                      className={`font-black text-sm ${
                        isAdded ? "text-leaf-700" : "text-rose-600"
                      }`}
                    >
                      {isAdded ? `+${mov.quantity} units` : `-${mov.quantity} units`}
                    </div>
                    <div className="text-[11px] text-charcoal-muted mt-0.5">
                      Balance: <strong className="text-charcoal">{mov.resultingStock}</strong> (was{" "}
                      {mov.previousStock})
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-3 sm:p-4 border-t border-borderNeutral bg-white flex items-center justify-between shrink-0 text-[11px] text-charcoal-muted">
          <span>Showing {filteredMovements.length} of {movements.length} logged events</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg border border-borderNeutral bg-cream-50 text-charcoal hover:bg-cream font-semibold transition"
          >
            Close History
          </button>
        </div>
      </div>
    </div>
  );
}
