"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Plus, Minus, Heart, Star } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { getItemQuantity, addToCart, updateQuantity } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [imageError, setImageError] = useState(false);

  const quantity = getItemQuantity(product.id);
  const isWishlisted = isInWishlist(product.id);

  const discountAmount = product.originalPrice
    ? product.originalPrice - product.sellingPrice
    : 0;

  return (
    <div className="bg-white rounded-lg border border-borderNeutral hover:border-leaf hover:shadow-md transition duration-200 flex flex-col h-full overflow-hidden relative group">
      {/* Top badges & Wishlist */}
      <div className="absolute top-2 left-2 right-2 flex items-center justify-between z-10 pointer-events-none">
        {product.discountPercentage && product.discountPercentage > 0 ? (
          <span className="bg-promo text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm">
            {product.discountPercentage}% OFF
          </span>
        ) : product.badge ? (
          <span className="bg-leaf text-white text-[10px] font-semibold px-1.5 py-0.5 rounded shadow-sm">
            {product.badge}
          </span>
        ) : (
          <div />
        )}

        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`pointer-events-auto p-1.5 rounded-full bg-white/95 backdrop-blur-sm shadow-sm transition border ${
            isWishlisted
              ? "text-rose-500 border-rose-200 bg-rose-50"
              : "text-charcoal-light border-borderNeutral hover:text-rose-500 hover:border-rose-200"
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${isWishlisted ? "fill-rose-500" : ""}`} />
        </button>
      </div>

      {/* Product Image */}
      <div className="relative w-full pt-[75%] bg-cream-50 overflow-hidden">
        {imageError ? (
          <div className="absolute inset-0 flex items-center justify-center bg-cream text-charcoal text-xs font-medium p-3 text-center">
            {product.name}
          </div>
        ) : (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            className="object-cover group-hover:scale-105 transition duration-300"
            onError={() => setImageError(true)}
          />
        )}
      </div>

      {/* Product Details */}
      <div className="p-3 sm:p-4 flex flex-col flex-grow justify-between">
        <div>
          {/* Brand & Rating */}
          <div className="flex items-center justify-between text-[11px] text-charcoal-light mb-1">
            <span className="font-medium text-leaf-700">{product.brand}</span>
            {product.rating && (
              <span className="flex items-center gap-0.5 text-charcoal font-semibold bg-cream px-1.5 py-0.5 rounded text-[10px] border border-borderNeutral">
                <Star className="w-2.5 h-2.5 fill-promo text-promo" />
                {product.rating}
              </span>
            )}
          </div>

          {/* Product Name */}
          <h3 className="font-semibold text-charcoal text-xs sm:text-sm line-clamp-2 leading-snug group-hover:text-leaf-600 transition" title={product.name}>
            {product.name}
          </h3>

          {/* Quantity / Unit */}
          <div className="text-[11px] text-charcoal-muted mt-1 font-medium">
            {product.unit}
          </div>
        </div>

        {/* Price & Action Row */}
        <div className="pt-3 mt-2 border-t border-borderNeutral flex items-center justify-between gap-2">
          {/* Prices */}
          <div className="flex flex-col">
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="text-sm sm:text-base font-bold text-charcoal">
                ₹{product.sellingPrice}
              </span>
              {product.originalPrice && product.originalPrice > product.sellingPrice && (
                <span className="text-[11px] text-charcoal-light line-through">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>
            {discountAmount > 0 && (
              <span className="text-[10px] text-leaf-700 font-medium">
                Save ₹{discountAmount}
              </span>
            )}
          </div>

          {/* Add / Quantity Control */}
          <div>
            {quantity === 0 ? (
              <button
                onClick={() => addToCart(product)}
                className="inline-flex items-center justify-center gap-1 bg-leaf-50 text-leaf-700 hover:bg-leaf hover:text-white border border-leaf font-semibold text-xs px-3 sm:px-3.5 py-1.5 rounded transition shadow-sm active:scale-95"
              >
                <span>ADD</span>
                <Plus className="w-3.5 h-3.5" />
              </button>
            ) : (
              <div className="inline-flex items-center bg-leaf text-white rounded shadow-sm text-xs font-semibold overflow-hidden">
                <button
                  onClick={() => updateQuantity(product.id, quantity - 1)}
                  aria-label="Decrease quantity"
                  className="px-2 py-1.5 hover:bg-leaf-600 active:bg-leaf-700 transition flex items-center justify-center"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="px-2.5 py-1 text-center min-w-[24px]">
                  {quantity}
                </span>
                <button
                  onClick={() => updateQuantity(product.id, quantity + 1)}
                  aria-label="Increase quantity"
                  className="px-2 py-1.5 hover:bg-leaf-600 active:bg-leaf-700 transition flex items-center justify-center"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
