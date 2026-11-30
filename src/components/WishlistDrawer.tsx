"use client";

import React from "react";
import Image from "next/image";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { PRODUCTS } from "@/data/mockData";
import { X, Heart, ShoppingCart, Trash2 } from "lucide-react";

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WishlistDrawer({ isOpen, onClose }: WishlistDrawerProps) {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (!isOpen) return null;

  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="fixed inset-0 bg-black/40 transition-opacity" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-borderNeutral flex items-center justify-between bg-cream">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
              <h2 className="text-base font-bold text-charcoal">My Wishlist</h2>
              <span className="bg-rose-50 text-rose-700 border border-rose-200 text-xs font-semibold px-2 py-0.5 rounded-full">
                {wishlistedProducts.length} items
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-charcoal-light hover:text-charcoal hover:bg-cream-200 transition"
              aria-label="Close wishlist"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          {wishlistedProducts.length === 0 ? (
            <div className="flex-grow flex flex-col items-center justify-center p-6 text-center">
              <div className="w-16 h-16 rounded-full bg-cream text-rose-400 flex items-center justify-center mb-3 border border-borderNeutral">
                <Heart className="w-8 h-8 stroke-[1.5]" />
              </div>
              <h3 className="text-base font-bold text-charcoal mb-1">Your wishlist is empty</h3>
              <p className="text-xs text-charcoal-muted max-w-xs mb-6">
                Tap the heart icon on any item you love to save it for your next grocery order.
              </p>
              <button
                onClick={onClose}
                className="bg-leaf hover:bg-leaf-600 text-white text-xs font-semibold px-5 py-2.5 rounded-lg shadow-sm transition"
              >
                Explore Groceries
              </button>
            </div>
          ) : (
            <div className="flex-grow overflow-y-auto p-4 space-y-3">
              {wishlistedProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-3 p-3 rounded-lg border border-borderNeutral bg-white"
                >
                  <div className="relative w-16 h-16 bg-cream rounded overflow-hidden shrink-0">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-grow min-w-0">
                    <h4 className="text-xs font-semibold text-charcoal truncate">
                      {product.name}
                    </h4>
                    <p className="text-[11px] text-charcoal-muted">{product.unit}</p>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="text-xs font-bold text-charcoal">
                        ₹{product.sellingPrice}
                      </span>
                      {product.originalPrice && (
                        <span className="text-[10px] text-charcoal-light line-through">
                          ₹{product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 shrink-0 items-end">
                    <button
                      onClick={() => {
                        addToCart(product);
                      }}
                      className="bg-leaf hover:bg-leaf-600 text-white text-xs px-2.5 py-1 rounded-md flex items-center gap-1 font-semibold transition shadow-sm"
                    >
                      <ShoppingCart className="w-3 h-3" />
                      <span>Add</span>
                    </button>
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="text-charcoal-light hover:text-rose-600 p-1 transition"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
