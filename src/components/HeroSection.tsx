"use client";

import React from "react";
import Image from "next/image";
import { ShoppingBag, Tag, Clock, ShieldCheck, Sparkles, ArrowRight } from "lucide-react";

interface HeroSectionProps {
  onShopNow: () => void;
  onExploreOffers: () => void;
}

export default function HeroSection({ onShopNow, onExploreOffers }: HeroSectionProps) {
  return (
    <section className="bg-white py-4 sm:py-6 border-b border-borderNeutral">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-cream border border-borderNeutral rounded-2xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center p-6 sm:p-8 lg:p-10">
            {/* Content Left (7 cols) */}
            <div className="md:col-span-7 space-y-4">
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-1.5 bg-white border border-borderNeutral text-charcoal px-3 py-1 rounded-full text-xs font-medium">
                <Sparkles className="w-3.5 h-3.5 text-leaf-600" />
                <span>AKDM Neighborhood Supermarket • Express 2-Hour Delivery</span>
              </div>

              {/* Headline */}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-charcoal leading-tight tracking-tight">
                Your everyday groceries, <br className="hidden sm:inline" />
                <span className="text-leaf-600">all in one place.</span>
              </h1>

              {/* Supporting text */}
              <p className="text-xs sm:text-sm text-charcoal-muted max-w-lg leading-relaxed">
                Shop fresh produce, pantry essentials and everyday favourites at great prices. Direct from trusted mandis and top household brands.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={onShopNow}
                  className="bg-leaf hover:bg-leaf-600 text-white font-bold px-5 py-2.5 rounded-lg text-xs sm:text-sm shadow-sm transition flex items-center gap-2 active:scale-95"
                >
                  <ShoppingBag className="w-4 h-4 text-white" />
                  <span>Shop Now</span>
                </button>

                <button
                  onClick={onExploreOffers}
                  className="bg-white hover:bg-cream-50 text-charcoal font-semibold px-4 py-2.5 rounded-lg text-xs sm:text-sm border border-borderNeutral hover:border-promo transition flex items-center gap-2 active:scale-95 shadow-sm"
                >
                  <Tag className="w-4 h-4 text-promo" />
                  <span>Explore Offers</span>
                  <span className="bg-promo text-white text-[10px] font-bold px-1.5 py-0.5 rounded ml-1">
                    35% OFF
                  </span>
                </button>
              </div>

              {/* Micro Perks Strip */}
              <div className="pt-3 border-t border-borderNeutral grid grid-cols-3 gap-2 text-[11px] sm:text-xs text-charcoal-muted">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-leaf-600 shrink-0" />
                  <span>2-Hour Slot Delivery</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-leaf-600 shrink-0" />
                  <span>100% Quality Checked</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-leaf-600 shrink-0" />
                  <span>Best Daily Mandi Rates</span>
                </div>
              </div>
            </div>

            {/* Right Card (5 cols) */}
            <div className="md:col-span-5 hidden sm:block">
              <div className="bg-white border border-borderNeutral rounded-xl p-3 sm:p-4 shadow-sm">
                <div className="relative h-44 lg:h-52 w-full rounded-lg overflow-hidden mb-3">
                  <Image
                    src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80"
                    alt="Fresh vegetables and fruits at AKDM Supermarket"
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute top-2 left-2 bg-promo text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                    TODAY'S SPECIAL
                  </div>
                  <div className="absolute bottom-2 right-2 bg-charcoal/80 text-white text-[10px] px-2 py-0.5 rounded">
                    Farm Fresh Country Produce
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <div>
                    <span className="text-charcoal-light block text-[11px]">Today's Staple Deal</span>
                    <strong className="text-charcoal text-sm">Aashirvaad Atta 5kg + Oil</strong>
                  </div>
                  <button
                    onClick={onExploreOffers}
                    className="flex items-center gap-1 text-leaf-600 hover:text-leaf-700 font-semibold text-xs"
                  >
                    <span>View Deals</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
