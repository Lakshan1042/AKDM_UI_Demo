"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface LoyaltyTransaction {
  id: string;
  title: string;
  points: number;
  date: string;
  type: "earned" | "redeemed";
}

interface LoyaltyContextType {
  points: number;
  transactions: LoyaltyTransaction[];
  tier: "Fresh" | "Silver" | "Gold";
  nextTierTarget: number | null;
  recordCheckoutPoints: (
    orderId: string,
    payableAmount: number,
    redeemedPoints?: number
  ) => { earnedPoints: number; redeemedPoints: number; newBalance: number };
}

const POINTS_STORAGE_KEY = "akdm_loyalty_points";
const HISTORY_STORAGE_KEY = "akdm_loyalty_history";
const INITIAL_POINTS = 240;

const INITIAL_TRANSACTIONS: LoyaltyTransaction[] = [
  {
    id: "loy-1",
    title: "Order #AKDM-98209 (Groceries)",
    points: 18,
    date: "Yesterday",
    type: "earned",
  },
  {
    id: "loy-2",
    title: "Fresh Produce Weekend Bonus",
    points: 25,
    date: "28 Nov 2026",
    type: "earned",
  },
  {
    id: "loy-3",
    title: "Redeemed on Order #AKDM-98182",
    points: -50,
    date: "24 Nov 2026",
    type: "redeemed",
  },
  {
    id: "loy-4",
    title: "Order #AKDM-98150 (Daily Staples)",
    points: 12,
    date: "20 Nov 2026",
    type: "earned",
  },
];

const LoyaltyContext = createContext<LoyaltyContextType | undefined>(undefined);

export function LoyaltyProvider({ children }: { children: React.ReactNode }) {
  const [points, setPoints] = useState<number>(INITIAL_POINTS);
  const [transactions, setTransactions] = useState<LoyaltyTransaction[]>(INITIAL_TRANSACTIONS);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedPoints = localStorage.getItem(POINTS_STORAGE_KEY);
      if (savedPoints !== null) {
        const parsed = Number(savedPoints);
        if (!Number.isNaN(parsed) && parsed >= 0) {
          setPoints(parsed);
        }
      }

      const savedHistory = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (savedHistory) {
        setTransactions(JSON.parse(savedHistory));
      }
    } catch {
      // ignore localStorage read errors
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem(POINTS_STORAGE_KEY, String(points));
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(transactions));
    } catch {
      // ignore localStorage write errors
    }
  }, [points, transactions, isLoaded]);

  const tier: "Fresh" | "Silver" | "Gold" =
    points >= 500 ? "Gold" : points >= 200 ? "Silver" : "Fresh";

  const nextTierTarget = points >= 500 ? null : points >= 200 ? 500 : 200;

  const recordCheckoutPoints = (
    orderId: string,
    payableAmount: number,
    redeemedPoints: number = 0
  ) => {
    const safeRedeemed = Math.max(0, Math.min(points, redeemedPoints));
    const earnedPoints = payableAmount > 0 ? Math.max(1, Math.floor(payableAmount / 50)) : 0;
    const newBalance = Math.max(0, points - safeRedeemed + earnedPoints);

    const newEntries: LoyaltyTransaction[] = [];
    if (earnedPoints > 0) {
      newEntries.push({
        id: `loy-earn-${Date.now()}`,
        title: `Order ${orderId} Reward`,
        points: earnedPoints,
        date: "Just now",
        type: "earned",
      });
    }
    if (safeRedeemed > 0) {
      newEntries.push({
        id: `loy-redeem-${Date.now() + 1}`,
        title: `Redeemed on ${orderId}`,
        points: -safeRedeemed,
        date: "Just now",
        type: "redeemed",
      });
    }

    setPoints(newBalance);
    if (newEntries.length > 0) {
      setTransactions((prev) => [...newEntries, ...prev]);
    }

    return {
      earnedPoints,
      redeemedPoints: safeRedeemed,
      newBalance,
    };
  };

  return (
    <LoyaltyContext.Provider
      value={{
        points,
        transactions,
        tier,
        nextTierTarget,
        recordCheckoutPoints,
      }}
    >
      {children}
    </LoyaltyContext.Provider>
  );
}

export function useLoyalty() {
  const context = useContext(LoyaltyContext);
  if (!context) {
    throw new Error("useLoyalty must be used within a LoyaltyProvider");
  }
  return context;
}
