"use client";

import { useState, useEffect, useCallback } from "react";
import { AdminProduct, StockMovement } from "@/types/admin";
import { ADMIN_PRODUCTS, INITIAL_STOCK_MOVEMENTS } from "@/data/adminMockData";

const PRODUCTS_STORAGE_KEY = "akdm_admin_products";
const MOVEMENTS_STORAGE_KEY = "akdm_stock_movements";
const PRODUCTS_EVENT = "akdm_products_updated";
const MOVEMENTS_EVENT = "akdm_movements_updated";

export function useAdminProducts() {
  const [products, setProducts] = useState<AdminProduct[]>(ADMIN_PRODUCTS);
  const [movements, setMovements] = useState<StockMovement[]>(INITIAL_STOCK_MOVEMENTS);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load latest state from localStorage
  const loadState = useCallback(() => {
    try {
      const savedProducts = localStorage.getItem(PRODUCTS_STORAGE_KEY);
      if (savedProducts) {
        setProducts(JSON.parse(savedProducts));
      } else {
        localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(ADMIN_PRODUCTS));
      }

      const savedMovements = localStorage.getItem(MOVEMENTS_STORAGE_KEY);
      if (savedMovements) {
        setMovements(JSON.parse(savedMovements));
      } else {
        localStorage.setItem(MOVEMENTS_STORAGE_KEY, JSON.stringify(INITIAL_STOCK_MOVEMENTS));
      }
    } catch (e) {
      console.error("Error reading admin state from localStorage", e);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    loadState();

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === PRODUCTS_STORAGE_KEY || e.key === MOVEMENTS_STORAGE_KEY) {
        loadState();
      }
    };

    const handleCustomProductsUpdate = () => {
      try {
        const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);
        if (saved) setProducts(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    };

    const handleCustomMovementsUpdate = () => {
      try {
        const saved = localStorage.getItem(MOVEMENTS_STORAGE_KEY);
        if (saved) setMovements(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener(PRODUCTS_EVENT, handleCustomProductsUpdate);
    window.addEventListener(MOVEMENTS_EVENT, handleCustomMovementsUpdate);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener(PRODUCTS_EVENT, handleCustomProductsUpdate);
      window.removeEventListener(MOVEMENTS_EVENT, handleCustomMovementsUpdate);
    };
  }, [loadState]);

  // Save updated product list
  const saveProducts = useCallback((updated: AdminProduct[]) => {
    setProducts(updated);
    try {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent(PRODUCTS_EVENT));
    } catch (e) {
      console.error("Error saving products to localStorage", e);
    }
  }, []);

  // Save updated movements list
  const saveMovements = useCallback((updated: StockMovement[]) => {
    setMovements(updated);
    try {
      localStorage.setItem(MOVEMENTS_STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent(MOVEMENTS_EVENT));
    } catch (e) {
      console.error("Error saving movements to localStorage", e);
    }
  }, []);

  // Adjust stock for a single product and record movement
  const adjustStock = useCallback(
    (
      productId: string,
      adjustmentType: "Added" | "Removed",
      quantity: number,
      reason: string,
      adjustedBy: string = "Store Manager"
    ) => {
      const target = products.find((p) => p.id === productId);
      if (!target) {
        return { success: false, error: "Product not found" };
      }

      if (quantity <= 0 || !Number.isInteger(quantity)) {
        return { success: false, error: "Quantity must be a positive whole number" };
      }

      const previousStock = target.stock;
      const resultingStock =
        adjustmentType === "Added" ? previousStock + quantity : previousStock - quantity;

      if (resultingStock < 0) {
        return {
          success: false,
          error: `Cannot remove ${quantity} units. Available stock is only ${previousStock} units.`,
        };
      }

      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const ampm = hours >= 12 ? "PM" : "AM";
      const formattedHours = hours % 12 || 12;
      const timeStr = `Today, ${formattedHours}:${minutes} ${ampm}`;

      const updatedProduct: AdminProduct = {
        ...target,
        stock: resultingStock,
        lastUpdated: timeStr,
      };

      const updatedProducts = products.map((p) => (p.id === productId ? updatedProduct : p));

      const newMovement: StockMovement = {
        id: `mov-${Date.now()}`,
        productId: target.id,
        productName: target.name,
        sku: target.sku,
        category: target.category,
        type: adjustmentType,
        quantity,
        reason: reason || (adjustmentType === "Added" ? "Stock intake" : "Stock correction"),
        previousStock,
        resultingStock,
        timestamp: timeStr,
        adjustedBy,
      };

      const updatedMovements = [newMovement, ...movements];

      // Save both
      saveProducts(updatedProducts);
      saveMovements(updatedMovements);

      return {
        success: true,
        updatedProduct,
        newMovement,
      };
    },
    [products, movements, saveProducts, saveMovements]
  );

  return {
    products,
    movements,
    saveProducts,
    saveMovements,
    adjustStock,
    isLoaded,
  };
}
