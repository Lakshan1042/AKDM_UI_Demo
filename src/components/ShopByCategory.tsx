"use client";

import React from "react";
import Image from "next/image";
import { CATEGORIES } from "@/data/mockData";
import { ArrowRight } from "lucide-react";

interface ShopByCategoryProps {
  selectedCategory: string | null;
  onSelectCategory: (categoryName: string) => void;
}

export default function ShopByCategory({
  selectedCategory,
  onSelectCategory,
}: ShopByCategoryProps) {
  return (
    <section className="py-6 sm:py-8 border-b border-borderNeutral bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-charcoal tracking-tight">
              Shop by Category
            </h2>
            <p className="text-xs text-charcoal-muted mt-0.5">
              Explore authentic essentials, farm-fresh produce and daily household items
            </p>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
          {CATEGORIES.slice(0, 6).map((cat) => {
            const isSelected = selectedCategory === cat.name;
            return (
              <div
                key={cat.id}
                onClick={() => onSelectCategory(cat.name)}
                className={`group cursor-pointer rounded-xl p-3 bg-white border transition duration-200 flex flex-col items-center text-center ${
                  isSelected
                    ? "border-leaf ring-2 ring-leaf/20 shadow-sm bg-leaf-50/50"
                    : "border-borderNeutral hover:border-leaf-400 hover:shadow-sm"
                }`}
              >
                {/* Image circle/rounded */}
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden mb-2.5 bg-cream border border-borderNeutral group-hover:scale-105 transition duration-300">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>

                {/* Name */}
                <h3 className="font-semibold text-xs sm:text-sm text-charcoal leading-snug group-hover:text-leaf-600 transition line-clamp-1">
                  {cat.name}
                </h3>

                {/* Items count */}
                <span className="text-[10px] sm:text-[11px] text-charcoal-light mt-0.5 font-medium">
                  {cat.itemCount}
                </span>

                {/* Explore link on hover */}
                <span className="text-[10px] text-leaf-600 font-semibold mt-1.5 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition">
                  <span>Browse</span>
                  <ArrowRight className="w-2.5 h-2.5" />
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
