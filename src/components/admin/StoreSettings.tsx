"use client";

import React, { useState, useEffect } from "react";
import {
  Settings,
  Store,
  Truck,
  Gift,
  CreditCard,
  Bell,
  Save,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";

interface StoreSettingsData {
  storeName: string;
  branchName: string;
  storeId: string;
  supportPhone: string;
  supportEmail: string;
  address: string;
  openTime: string;
  closeTime: string;
  isStoreOpen: boolean;
  freeDeliveryThreshold: number;
  deliveryFee: number;
  deliverySlot: string;
  lowStockThreshold: number;
  rewardRequiredOrders: number;
  rewardMinOrderAmount: number;
  rewardClaimValue: number;
  enableUPI: boolean;
  enableCOD: boolean;
  enableCard: boolean;
  notifyNewOrders: boolean;
  notifyLowStock: boolean;
}

const DEFAULT_SETTINGS: StoreSettingsData = {
  storeName: "AKDM Supermarket",
  branchName: "Anna Nagar Central",
  storeId: "#CHN-AN-014",
  supportPhone: "1800-AKDM-MART",
  supportEmail: "care@akdmsupermarket.com",
  address: "Shop No. 14, 2nd Avenue, Anna Nagar East, Chennai - 600040",
  openTime: "07:00",
  closeTime: "22:00",
  isStoreOpen: true,
  freeDeliveryThreshold: 499,
  deliveryFee: 35,
  deliverySlot: "Express (Within 2 Hours)",
  lowStockThreshold: 10,
  rewardRequiredOrders: 15,
  rewardMinOrderAmount: 500,
  rewardClaimValue: 300,
  enableUPI: true,
  enableCOD: true,
  enableCard: true,
  notifyNewOrders: true,
  notifyLowStock: true,
};

const SETTINGS_STORAGE_KEY = "akdm_store_settings";

export default function StoreSettings() {
  const [settings, setSettings] = useState<StoreSettingsData>(DEFAULT_SETTINGS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (saved) {
        setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(saved) });
      }
    } catch (e) {
      console.error("Error loading store settings", e);
    }
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
      showToast("Store settings saved successfully.");
    } catch (err) {
      console.error("Error saving store settings", err);
    }
  };

  const handleReset = () => {
    setSettings(DEFAULT_SETTINGS);
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(DEFAULT_SETTINGS));
      showToast("Settings reset to default values.");
    } catch (err) {
      console.error(err);
    }
  };

  const inputClass =
    "w-full px-3 py-2 rounded-lg bg-cream-50 border border-borderNeutral text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-leaf focus:bg-white transition";

  return (
    <form onSubmit={handleSave} className="space-y-5">
      {toastMessage && (
        <div className="fixed top-16 right-4 z-50 bg-charcoal text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow-xl flex items-center gap-2 border border-borderNeutral/30">
          <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="bg-white rounded-xl border border-borderNeutral p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-leaf-100 text-leaf-700 border border-leaf-200 flex items-center justify-center shrink-0">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-charcoal tracking-tight">
              Store Settings
            </h2>
            <p className="text-xs text-charcoal-muted">
              Configure store profile, delivery charges, loyalty rewards, and payment options.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-2 rounded-lg border border-borderNeutral bg-white hover:bg-cream text-charcoal text-xs font-semibold flex items-center gap-1.5 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-leaf hover:bg-leaf-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition active:scale-95"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Settings</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* 1. Store Profile */}
        <div className="bg-white rounded-xl border border-borderNeutral p-4 sm:p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-borderNeutral pb-3">
            <div className="flex items-center gap-2">
              <Store className="w-4 h-4 text-leaf-600" />
              <h3 className="font-bold text-sm text-charcoal">Store Profile &amp; Hours</h3>
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={settings.isStoreOpen}
                onChange={(e) => setSettings({ ...settings, isStoreOpen: e.target.checked })}
                className="accent-leaf rounded cursor-pointer"
              />
              <span className={settings.isStoreOpen ? "text-green-700" : "text-red-600"}>
                {settings.isStoreOpen ? "Store Open" : "Store Closed"}
              </span>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block font-semibold text-charcoal-muted mb-1">Store Name</label>
              <input
                type="text"
                value={settings.storeName}
                onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-semibold text-charcoal-muted mb-1">Branch Name</label>
              <input
                type="text"
                value={settings.branchName}
                onChange={(e) => setSettings({ ...settings, branchName: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-semibold text-charcoal-muted mb-1">Support Phone</label>
              <input
                type="text"
                value={settings.supportPhone}
                onChange={(e) => setSettings({ ...settings, supportPhone: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-semibold text-charcoal-muted mb-1">Support Email</label>
              <input
                type="email"
                value={settings.supportEmail}
                onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block font-semibold text-charcoal-muted mb-1">Store Address</label>
              <input
                type="text"
                value={settings.address}
                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-semibold text-charcoal-muted mb-1">Opening Time</label>
              <input
                type="time"
                value={settings.openTime}
                onChange={(e) => setSettings({ ...settings, openTime: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-semibold text-charcoal-muted mb-1">Closing Time</label>
              <input
                type="time"
                value={settings.closeTime}
                onChange={(e) => setSettings({ ...settings, closeTime: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* 2. Delivery & Inventory */}
        <div className="bg-white rounded-xl border border-borderNeutral p-4 sm:p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-borderNeutral pb-3">
            <Truck className="w-4 h-4 text-leaf-600" />
            <h3 className="font-bold text-sm text-charcoal">Delivery &amp; Inventory Rules</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block font-semibold text-charcoal-muted mb-1">
                Free Delivery Threshold (₹)
              </label>
              <input
                type="number"
                min={0}
                value={settings.freeDeliveryThreshold}
                onChange={(e) =>
                  setSettings({ ...settings, freeDeliveryThreshold: Number(e.target.value) })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-semibold text-charcoal-muted mb-1">
                Standard Delivery Fee (₹)
              </label>
              <input
                type="number"
                min={0}
                value={settings.deliveryFee}
                onChange={(e) => setSettings({ ...settings, deliveryFee: Number(e.target.value) })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-semibold text-charcoal-muted mb-1">
                Default Delivery Slot
              </label>
              <input
                type="text"
                value={settings.deliverySlot}
                onChange={(e) => setSettings({ ...settings, deliverySlot: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-semibold text-charcoal-muted mb-1">
                Default Low Stock Alert (units)
              </label>
              <input
                type="number"
                min={1}
                value={settings.lowStockThreshold}
                onChange={(e) =>
                  setSettings({ ...settings, lowStockThreshold: Number(e.target.value) })
                }
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* 3. Customer Reward Program */}
        <div className="bg-white rounded-xl border border-borderNeutral p-4 sm:p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-borderNeutral pb-3">
            <Gift className="w-4 h-4 text-leaf-600" />
            <h3 className="font-bold text-sm text-charcoal">Customer Reward Program</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block font-semibold text-charcoal-muted mb-1">
                Required Orders
              </label>
              <input
                type="number"
                min={1}
                value={settings.rewardRequiredOrders}
                onChange={(e) =>
                  setSettings({ ...settings, rewardRequiredOrders: Number(e.target.value) })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-semibold text-charcoal-muted mb-1">
                Min Order Value (₹)
              </label>
              <input
                type="number"
                min={0}
                value={settings.rewardMinOrderAmount}
                onChange={(e) =>
                  setSettings({ ...settings, rewardMinOrderAmount: Number(e.target.value) })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-semibold text-charcoal-muted mb-1">
                Claim Product Value (₹)
              </label>
              <input
                type="number"
                min={0}
                value={settings.rewardClaimValue}
                onChange={(e) =>
                  setSettings({ ...settings, rewardClaimValue: Number(e.target.value) })
                }
                className={inputClass}
              />
            </div>
          </div>
          <p className="text-[11px] text-charcoal-muted">
            Customers completing {settings.rewardRequiredOrders} orders of ₹
            {settings.rewardMinOrderAmount}+ each qualify to claim a ₹{settings.rewardClaimValue}{" "}
            product from the store.
          </p>
        </div>

        {/* 4. Payments & Notifications */}
        <div className="bg-white rounded-xl border border-borderNeutral p-4 sm:p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-borderNeutral pb-3">
            <CreditCard className="w-4 h-4 text-leaf-600" />
            <h3 className="font-bold text-sm text-charcoal">Payments &amp; Alerts</h3>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="font-semibold text-charcoal-muted">Accepted Payment Methods</div>
            <div className="flex flex-wrap gap-4">
              {[
                { key: "enableUPI" as const, label: "UPI" },
                { key: "enableCOD" as const, label: "Cash on Delivery" },
                { key: "enableCard" as const, label: "Debit / Credit Card" },
              ].map((item) => (
                <label key={item.key} className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings[item.key]}
                    onChange={(e) => setSettings({ ...settings, [item.key]: e.target.checked })}
                    className="accent-leaf rounded cursor-pointer"
                  />
                  <span className="font-medium text-charcoal">{item.label}</span>
                </label>
              ))}
            </div>

            <div className="pt-2 border-t border-borderNeutral/60 font-semibold text-charcoal-muted flex items-center gap-1.5">
              <Bell className="w-3.5 h-3.5 text-leaf-600" />
              <span>Admin Notifications</span>
            </div>
            <div className="flex flex-wrap gap-4">
              {[
                { key: "notifyNewOrders" as const, label: "New Order Alerts" },
                { key: "notifyLowStock" as const, label: "Low Stock Alerts" },
              ].map((item) => (
                <label key={item.key} className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings[item.key]}
                    onChange={(e) => setSettings({ ...settings, [item.key]: e.target.checked })}
                    className="accent-leaf rounded cursor-pointer"
                  />
                  <span className="font-medium text-charcoal">{item.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
