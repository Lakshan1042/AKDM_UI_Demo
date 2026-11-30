"use client";

import { useState, useEffect, useCallback } from "react";
import { AdminOrder, AdminOrderStatus } from "@/types/admin";
import { ADMIN_ORDERS } from "@/data/adminMockOrders";

const ORDERS_STORAGE_KEY = "akdm_admin_orders";
const ORDERS_EVENT = "akdm_orders_updated";

export function useAdminOrders() {
  const [orders, setOrders] = useState<AdminOrder[]>(ADMIN_ORDERS);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage
  const loadOrders = useCallback(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (saved) {
        setOrders(JSON.parse(saved));
      } else {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(ADMIN_ORDERS));
      }
    } catch (e) {
      console.error("Error loading orders from localStorage", e);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    loadOrders();

    const handleStorage = (e: StorageEvent) => {
      if (e.key === ORDERS_STORAGE_KEY) {
        loadOrders();
      }
    };

    const handleCustomUpdate = () => {
      try {
        const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
        if (saved) setOrders(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener(ORDERS_EVENT, handleCustomUpdate);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(ORDERS_EVENT, handleCustomUpdate);
    };
  }, [loadOrders]);

  const saveOrders = useCallback((updated: AdminOrder[]) => {
    setOrders(updated);
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent(ORDERS_EVENT));
    } catch (e) {
      console.error("Error saving orders to localStorage", e);
    }
  }, []);

  // Update status of an order
  const updateOrderStatus = useCallback(
    (orderId: string, newStatus: AdminOrderStatus) => {
      const updated = orders.map((order) => {
        if (order.id === orderId) {
          const updatedOrder: AdminOrder = {
            ...order,
            status: newStatus,
            // If delivered, mark payment as paid if it was pending
            paymentStatus: newStatus === "Delivered" ? "Paid" : order.paymentStatus,
          };
          return updatedOrder;
        }
        return order;
      });

      saveOrders(updated);
      return updated.find((o) => o.id === orderId);
    },
    [orders, saveOrders]
  );

  return {
    orders,
    updateOrderStatus,
    isLoaded,
  };
}
