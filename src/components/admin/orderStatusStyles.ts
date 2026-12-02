import { AdminOrderStatus, PaymentStatus } from "@/types/admin";

const ADMIN_ORDER_STATUS_STYLES: Record<AdminOrderStatus, string> = {
  Delivered: "bg-green-100 text-green-800 border-green-200",
  "Out for Delivery": "bg-[#f3e8df] text-[#6b3e26] border-[#d9bfa9]",
  Processing: "bg-yellow-100 text-yellow-800 border-yellow-300",
  Confirmed: "bg-blue-100 text-blue-800 border-blue-200",
  Pending: "bg-promo-light text-promo border-promo-border",
  Cancelled: "bg-rose-50 text-rose-700 border-rose-200",
};

/** Returns Tailwind badge classes (background, text, border) for an admin order status. */
export function getAdminOrderStatusBadge(status: AdminOrderStatus): string {
  return ADMIN_ORDER_STATUS_STYLES[status] ?? "bg-cream text-charcoal border-borderNeutral";
}

/** Returns Tailwind badge classes for a payment status pill. */
export function getPaymentStatusBadge(status: PaymentStatus, withBorder = false): string {
  if (status === "Paid") {
    return withBorder
      ? "bg-green-100 text-green-800 border-green-200"
      : "bg-green-100 text-green-800";
  }
  return withBorder
    ? "bg-promo-light text-promo border-promo-border"
    : "bg-promo-light text-promo";
}
