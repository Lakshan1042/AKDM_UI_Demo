"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { AdminOrder, ClaimedRewardItem, CustomerRewardClaim, CustomerSummary } from "@/types/admin";
import { useAdminOrders } from "@/hooks/useAdminOrders";
import { CUSTOMER_HISTORICAL_ORDERS } from "@/data/adminMockCustomerHistory";

const CLAIMS_STORAGE_KEY = "akdm_customer_claims";
const CLAIMS_EVENT = "akdm_customer_claims_updated";

export const REWARD_REQUIRED_ORDERS = 15;
export const REWARD_MIN_ORDER_AMOUNT = 500;
export const REWARD_CLAIM_VALUE = 300;

const DEFAULT_CLAIMS: Record<string, CustomerRewardClaim> = {
  "9840144521": {
    customerId: "9840144521",
    items: [
      {
        productId: "prod-coffee-1",
        productName: "Bru Instant Coffee Jar",
        unit: "100 g",
        price: 185,
        quantity: 1,
      },
      {
        productId: "prod-rice-1",
        productName: "India Gate Feast Rozzana Basmati Rice",
        unit: "1 kg",
        price: 115,
        quantity: 1,
      },
    ],
    totalValue: 300,
    claimedAt: "Today, 10:15 AM",
  },
};

function normalizeCustomerKey(phone: string, fallbackName: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 8 ? digits.slice(-10) : fallbackName.trim().toLowerCase();
}

export function useAdminCustomers() {
  const { orders: liveOrders, isLoaded: ordersLoaded } = useAdminOrders();
  const [claims, setClaims] = useState<Record<string, CustomerRewardClaim>>({});
  const [claimsLoaded, setClaimsLoaded] = useState(false);

  const loadClaims = useCallback(() => {
    try {
      const saved = localStorage.getItem(CLAIMS_STORAGE_KEY);
      if (saved) {
        setClaims(JSON.parse(saved));
      } else {
        setClaims(DEFAULT_CLAIMS);
        localStorage.setItem(CLAIMS_STORAGE_KEY, JSON.stringify(DEFAULT_CLAIMS));
      }
    } catch (e) {
      console.error("Error loading customer claims from localStorage", e);
    }
    setClaimsLoaded(true);
  }, []);

  useEffect(() => {
    loadClaims();

    const handleStorage = (e: StorageEvent) => {
      if (e.key === CLAIMS_STORAGE_KEY) {
        loadClaims();
      }
    };

    const handleCustomUpdate = () => loadClaims();

    window.addEventListener("storage", handleStorage);
    window.addEventListener(CLAIMS_EVENT, handleCustomUpdate);
    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(CLAIMS_EVENT, handleCustomUpdate);
    };
  }, [loadClaims]);

  const saveClaims = useCallback((nextClaims: Record<string, CustomerRewardClaim>) => {
    setClaims(nextClaims);
    try {
      localStorage.setItem(CLAIMS_STORAGE_KEY, JSON.stringify(nextClaims));
      window.dispatchEvent(new CustomEvent(CLAIMS_EVENT));
    } catch (e) {
      console.error("Error saving customer claims to localStorage", e);
    }
  }, []);

  const customers: CustomerSummary[] = useMemo(() => {
    // Merge live orders with historical repeat-customer orders, deduplicating by order ID.
    const seenIds = new Set<string>();
    const combinedOrders: AdminOrder[] = [];

    for (const order of [...liveOrders, ...CUSTOMER_HISTORICAL_ORDERS]) {
      if (!seenIds.has(order.id)) {
        seenIds.add(order.id);
        combinedOrders.push(order);
      }
    }

    const grouped = new Map<string, AdminOrder[]>();
    for (const order of combinedOrders) {
      const key = normalizeCustomerKey(order.customerPhone, order.customerName);
      const list = grouped.get(key) ?? [];
      list.push(order);
      grouped.set(key, list);
    }

    const result: CustomerSummary[] = [];
    grouped.forEach((customerOrders, key) => {
      const primary = customerOrders[0];
      const validOrders = customerOrders.filter((o) => o.status !== "Cancelled");
      const cancelledOrders = customerOrders.length - validOrders.length;
      const totalPurchaseAmount = validOrders.reduce((sum, o) => sum + o.totalAmount, 0);
      const qualifyingOrdersCount = validOrders.filter(
        (o) => o.totalAmount >= REWARD_MIN_ORDER_AMOUNT
      ).length;

      result.push({
        id: key,
        name: primary.customerName,
        phone: primary.customerPhone,
        email: customerOrders.find((o) => o.customerEmail)?.customerEmail,
        deliveryAddress: primary.deliveryAddress,
        customerArea: primary.customerArea,
        totalOrders: validOrders.length,
        cancelledOrders,
        totalPurchaseAmount,
        qualifyingOrdersCount,
        isEligibleForReward: qualifyingOrdersCount >= REWARD_REQUIRED_ORDERS,
        claim: claims[key] ?? null,
        orders: customerOrders,
      });
    });

    return result.sort((a, b) => b.totalPurchaseAmount - a.totalPurchaseAmount);
  }, [liveOrders, claims]);

  const claimReward = useCallback(
    (customerId: string, items: ClaimedRewardItem[]) => {
      const totalValue = items.reduce((sum, it) => sum + it.price * it.quantity, 0);
      if (items.length === 0 || totalValue > REWARD_CLAIM_VALUE) return false;

      const newClaim: CustomerRewardClaim = {
        customerId,
        items,
        totalValue,
        claimedAt: new Date().toLocaleString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      saveClaims({ ...claims, [customerId]: newClaim });
      return true;
    },
    [claims, saveClaims]
  );

  return {
    customers,
    claimReward,
    isLoaded: ordersLoaded && claimsLoaded,
  };
}
