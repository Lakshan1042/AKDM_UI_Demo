export interface KPICardData {
  title: string;
  value: string;
  subtitle?: string;
  badge?: string;
  badgeType?: "success" | "warning" | "info" | "neutral";
  iconName: string;
}

export type OrderStatus = "Delivered" | "Out for Delivery" | "Packing" | "Order Placed" | "Cancelled";

export interface RecentOrder {
  id: string;
  customerName: string;
  customerArea: string;
  itemsCount: number;
  amount: number;
  status: OrderStatus;
  time: string;
  paymentMethod: "UPI" | "COD" | "Card";
}

export interface TopSellingProduct {
  id: string;
  name: string;
  category: string;
  unitsSold: number;
  revenue: number;
  stockRemaining: number;
}

export interface LowStockAlert {
  id: string;
  name: string;
  category: string;
  currentStock: number;
  threshold: number;
  unit: string;
  status: "Critical" | "Low Stock";
}

export interface DailySalesData {
  day: string;
  date: string;
  sales: number;
  orders: number;
}

export interface AdminProduct {
  id: string;
  name: string;
  brand: string;
  sku: string;
  category: string;
  unit: string;
  sellingPrice: number;
  mrp: number;
  stock: number;
  minStock: number;
  status: "Active" | "Inactive";
  image: string;
  description?: string;
  lastUpdated?: string;
}

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  category: string;
  type: "Added" | "Removed";
  quantity: number;
  reason: string;
  previousStock: number;
  resultingStock: number;
  timestamp: string;
  adjustedBy: string;
}

export type AdminOrderStatus =
  | "Pending"
  | "Confirmed"
  | "Processing"
  | "Out for Delivery"
  | "Delivered"
  | "Cancelled";

export type PaymentMethod = "UPI" | "Cash on Delivery" | "Card";
export type PaymentStatus = "Paid" | "Pending";

export interface OrderItem {
  id: string;
  name: string;
  unit: string;
  quantity: number;
  price: number;
  total: number;
  image?: string;
}

export interface AdminOrder {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  deliveryAddress: string;
  customerArea: string;
  orderDate: string;
  itemsCount: number;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  status: AdminOrderStatus;
  deliverySlot?: string;
  notes?: string;
}

export interface ClaimedRewardItem {
  productId: string;
  productName: string;
  unit: string;
  price: number;
  quantity: number;
}

export interface CustomerRewardClaim {
  customerId: string;
  items: ClaimedRewardItem[];
  totalValue: number;
  claimedAt: string;
}

export interface CustomerSummary {
  id: string;
  name: string;
  phone: string;
  email?: string;
  deliveryAddress: string;
  customerArea: string;
  totalOrders: number;
  cancelledOrders: number;
  totalPurchaseAmount: number;
  qualifyingOrdersCount: number;
  isEligibleForReward: boolean;
  claim: CustomerRewardClaim | null;
  orders: AdminOrder[];
}



