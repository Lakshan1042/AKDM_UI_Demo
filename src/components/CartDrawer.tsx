"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useLoyalty } from "@/context/LoyaltyContext";
import { AdminOrder } from "@/types/admin";
import { ADMIN_ORDERS } from "@/data/adminMockOrders";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, ShieldCheck, CheckCircle2, ExternalLink, Coins } from "lucide-react";

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    totalSavings,
    totalItems,
  } = useCart();

  const { points, recordCheckoutPoints } = useLoyalty();

  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState<string>("");
  const [placedGrandTotal, setPlacedGrandTotal] = useState<number>(0);
  const [earnedPointsOnOrder, setEarnedPointsOnOrder] = useState<number>(0);
  const [useLoyaltyDiscount, setUseLoyaltyDiscount] = useState(false);

  const deliveryThreshold = 499;
  const isFreeDelivery = subtotal >= deliveryThreshold;
  const deliveryFee = subtotal === 0 ? 0 : isFreeDelivery ? 0 : 35;
  const maxRedeemablePoints = Math.min(points, Math.floor(subtotal * 0.5));
  const loyaltyDiscount = useLoyaltyDiscount ? maxRedeemablePoints : 0;
  const grandTotal = Math.max(0, subtotal + deliveryFee - loyaltyDiscount);
  const remainingForFreeDelivery = Math.max(0, deliveryThreshold - subtotal);

  const handleProceedToCheckout = () => {
    const orderId = `#AKDM-${Math.floor(10000 + Math.random() * 90000)}`;
    setPlacedOrderId(orderId);
    setPlacedGrandTotal(grandTotal);

    const loyaltyRes = recordCheckoutPoints(orderId, grandTotal, loyaltyDiscount);
    setEarnedPointsOnOrder(loyaltyRes.earnedPoints);

    try {
      const saved = localStorage.getItem("akdm_admin_orders");
      const currentOrders: AdminOrder[] = saved ? JSON.parse(saved) : ADMIN_ORDERS;
      const newOrder: AdminOrder = {
        id: orderId,
        customerName: "Rajesh Kumar (Customer Demo)",
        customerPhone: "+91 98401 23456",
        customerEmail: "rajesh.kumar@gmail.com",
        deliveryAddress: "Flat 3B, Maple Apts, 2nd Avenue",
        customerArea: "Anna Nagar, Chennai - 600040",
        orderDate: "Just now",
        itemsCount: totalItems,
        items: items.map((it, idx) => ({
          id: `item-${Date.now()}-${idx}`,
          name: it.product.name,
          unit: it.product.unit,
          quantity: it.quantity,
          price: it.product.sellingPrice,
          total: it.product.sellingPrice * it.quantity,
          image: it.product.image,
        })),
        subtotal: subtotal,
        deliveryFee: deliveryFee,
        discount: (totalSavings > 0 ? totalSavings : 0) + loyaltyDiscount,
        totalAmount: grandTotal,
        paymentMethod: "UPI",
        paymentStatus: "Paid",
        status: "Pending",
        deliverySlot: "Express (Within 2 Hours)",
        notes: loyaltyDiscount > 0
          ? `Placed via storefront checkout demo (${loyaltyDiscount} loyalty pts redeemed)`
          : "Placed via storefront checkout demo",
      };

      localStorage.setItem("akdm_admin_orders", JSON.stringify([newOrder, ...currentOrders]));
      window.dispatchEvent(new CustomEvent("akdm_orders_updated"));
    } catch (e) {
      console.error(e);
    }

    setUseLoyaltyDiscount(false);
    clearCart();
    setCheckoutComplete(true);
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 transition-opacity"
        onClick={() => {
          setIsCartOpen(false);
          setCheckoutComplete(false);
        }}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-borderNeutral flex items-center justify-between bg-cream">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-leaf-600" />
              <h2 className="text-base font-bold text-charcoal">My Shopping Cart</h2>
              <span className="bg-leaf-100 text-leaf-800 border border-leaf-200 text-xs font-semibold px-2 py-0.5 rounded-full">
                {totalItems} {totalItems === 1 ? "item" : "items"}
              </span>
            </div>
            <button
              onClick={() => {
                setIsCartOpen(false);
                setCheckoutComplete(false);
              }}
              className="p-1 rounded-full text-charcoal-light hover:text-charcoal hover:bg-cream-200 transition"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Checkout success screen mock */}
          {checkoutComplete ? (
            <div className="p-6 flex-grow flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-leaf-100 text-leaf-600 rounded-full flex items-center justify-center mb-4">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-lg font-bold text-charcoal mb-1">
                Order Received! (Demo Verified)
              </h3>
              <p className="text-xs text-charcoal-muted max-w-xs mb-4">
                Thank you for shopping at <strong>AKDM Supermarket</strong>. Your order has been placed and added to the store packing queue.
              </p>
              <div className="bg-cream border border-borderNeutral rounded-lg p-3 text-left w-full text-xs text-charcoal space-y-1 mb-5">
                <div><span className="font-semibold text-charcoal-muted">Order ID:</span> <strong className="font-mono text-leaf-800">{placedOrderId}</strong></div>
                <div><span className="font-semibold text-charcoal-muted">Total Paid:</span> <strong className="text-charcoal">₹{placedGrandTotal}</strong> (UPI • Verified)</div>
                <div><span className="font-semibold text-charcoal-muted">Delivery Address:</span> Anna Nagar, Chennai - 600040</div>
                <div><span className="font-semibold text-charcoal-muted">Status:</span> <span className="bg-promo-light text-promo border border-promo-border font-bold text-[10px] px-1.5 py-0.2 rounded">Pending Fulfillment</span></div>
                {earnedPointsOnOrder > 0 && (
                  <div className="pt-1.5 mt-1.5 border-t border-borderNeutral flex items-center gap-1.5 text-leaf-700 font-bold">
                    <Coins className="w-3.5 h-3.5 text-promo shrink-0" />
                    <span>Earned +{earnedPointsOnOrder} Loyalty Points! (Balance: {points} pts)</span>
                  </div>
                )}
              </div>

              <div className="w-full space-y-2">
                <Link
                  href="/admin/orders"
                  onClick={() => {
                    setCheckoutComplete(false);
                    setIsCartOpen(false);
                  }}
                  className="w-full bg-leaf hover:bg-leaf-600 text-white font-bold py-2.5 px-4 rounded-lg text-xs transition shadow-sm flex items-center justify-center gap-1.5"
                >
                  <span>View in Admin Orders Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>

                <button
                  onClick={() => {
                    setCheckoutComplete(false);
                    setIsCartOpen(false);
                  }}
                  className="w-full bg-white hover:bg-cream border border-borderNeutral text-charcoal font-semibold py-2 px-4 rounded-lg text-xs transition"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            /* Empty state */
            <div className="flex-grow flex flex-col items-center justify-center p-6 text-center">
              <div className="w-16 h-16 rounded-full bg-cream text-leaf-600 flex items-center justify-center mb-3 border border-borderNeutral">
                <ShoppingBag className="w-8 h-8 stroke-[1.5]" />
              </div>
              <h3 className="text-base font-bold text-charcoal mb-1">Your cart is empty</h3>
              <p className="text-xs text-charcoal-muted max-w-xs mb-6">
                Fresh produce, everyday groceries and household staples are just a click away.
              </p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="bg-leaf hover:bg-leaf-600 text-white text-xs font-semibold px-5 py-2.5 rounded-lg shadow-sm transition"
              >
                Browse Supermarket Products
              </button>
            </div>
          ) : (
            <>
              {/* Free delivery tracker */}
              <div className="bg-cream px-4 py-2.5 border-b border-borderNeutral text-xs">
                {isFreeDelivery ? (
                  <p className="text-charcoal font-medium flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-leaf-600 shrink-0" />
                    <span>Yay! You unlocked <strong className="text-leaf-700">FREE 2-Hour Delivery</strong>!</span>
                  </p>
                ) : (
                  <div>
                    <p className="text-charcoal mb-1">
                      Add <strong className="text-leaf-700">₹{remainingForFreeDelivery}</strong> more groceries to get <strong>FREE Delivery</strong>
                    </p>
                    <div className="w-full bg-borderNeutral h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-leaf h-full rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(100, (subtotal / deliveryThreshold) * 100)}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Items List */}
              <div className="flex-grow overflow-y-auto p-4 space-y-3">
                {items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3 p-2.5 rounded-lg border border-borderNeutral bg-white"
                  >
                    <div className="relative w-14 h-14 bg-cream rounded overflow-hidden shrink-0">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-grow min-w-0">
                      <h4 className="text-xs font-semibold text-charcoal truncate" title={product.name}>
                        {product.name}
                      </h4>
                      <p className="text-[11px] text-charcoal-muted">{product.unit}</p>
                      <div className="flex items-baseline gap-1 mt-0.5">
                        <span className="text-xs font-bold text-charcoal">
                          ₹{product.sellingPrice * quantity}
                        </span>
                        {product.originalPrice && (
                          <span className="text-[10px] text-charcoal-light line-through">
                            ₹{product.originalPrice * quantity}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <div className="flex items-center border border-leaf rounded bg-leaf-50 text-leaf-700 text-xs font-semibold">
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="p-1 hover:bg-leaf hover:text-white transition rounded-l"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 min-w-[20px] text-center text-xs">
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="p-1 hover:bg-leaf hover:text-white transition rounded-r"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(product.id)}
                        className="p-1 text-charcoal-light hover:text-rose-600 transition"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bill Details & Checkout */}
              <div className="border-t border-borderNeutral p-4 bg-cream space-y-3">
                {totalSavings > 0 && (
                  <div className="bg-leaf-100 text-leaf-800 border border-leaf-200 text-xs font-medium px-3 py-1.5 rounded-lg flex items-center justify-between">
                    <span>Your Total Savings:</span>
                    <strong className="font-bold">₹{totalSavings}</strong>
                  </div>
                )}

                {maxRedeemablePoints > 0 && (
                  <label className="flex items-center justify-between bg-white border border-borderNeutral rounded-lg px-3 py-2 text-xs cursor-pointer hover:border-leaf transition">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={useLoyaltyDiscount}
                        onChange={(e) => setUseLoyaltyDiscount(e.target.checked)}
                        className="accent-leaf rounded cursor-pointer"
                      />
                      <div>
                        <span className="font-semibold text-charcoal flex items-center gap-1">
                          <Coins className="w-3.5 h-3.5 text-promo" />
                          <span>Redeem Loyalty Points</span>
                        </span>
                        <span className="text-[10px] text-charcoal-muted block">
                          Use {maxRedeemablePoints} of {points} pts (save ₹{maxRedeemablePoints})
                        </span>
                      </div>
                    </div>
                    <span className="font-bold text-leaf-700">-₹{maxRedeemablePoints}</span>
                  </label>
                )}

                <div className="space-y-1.5 text-xs text-charcoal-muted">
                  <div className="flex justify-between">
                    <span>Subtotal ({totalItems} items)</span>
                    <span className="font-semibold text-charcoal">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Partner Fee</span>
                    <span>
                      {deliveryFee === 0 ? (
                        <span className="text-leaf-700 font-semibold">FREE</span>
                      ) : (
                        `₹${deliveryFee}`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Handling & Packaging</span>
                    <span className="text-leaf-700 font-semibold">FREE</span>
                  </div>
                  {loyaltyDiscount > 0 && (
                    <div className="flex justify-between text-leaf-700 font-medium">
                      <span>Loyalty Points Discount</span>
                      <span>-₹{loyaltyDiscount}</span>
                    </div>
                  )}
                  <div className="border-t border-borderNeutral pt-2 flex justify-between text-sm font-bold text-charcoal">
                    <span>Grand Total</span>
                    <span>₹{grandTotal}</span>
                  </div>
                </div>

                <button
                  onClick={handleProceedToCheckout}
                  className="w-full bg-leaf hover:bg-leaf-600 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-between text-sm shadow-sm transition active:scale-[0.99]"
                >
                  <div className="text-left">
                    <div className="text-[11px] text-white/90">Total: ₹{grandTotal}</div>
                    <div>Proceed to Checkout</div>
                  </div>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-charcoal-muted pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-leaf-600" />
                  <span>100% Genuine Quality • Fast Doorstep Delivery</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
