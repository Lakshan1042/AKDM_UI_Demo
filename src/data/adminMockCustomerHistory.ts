import { AdminOrder, PaymentMethod } from "@/types/admin";

interface CustomerSeedProfile {
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  deliveryAddress: string;
  customerArea: string;
  paymentMethod: PaymentMethod;
  /** Amounts of historical past orders (most recent first). */
  historicalAmounts: number[];
}

const SAMPLE_ITEMS = [
  {
    name: "Aashirvaad Superior MP Sharbati Atta",
    unit: "5 kg",
    price: 245,
  },
  {
    name: "Fortune Sunlite Refined Sunflower Oil",
    unit: "1 L",
    price: 139,
  },
  {
    name: "India Gate Feast Rozzana Basmati Rice",
    unit: "1 kg",
    price: 115,
  },
  {
    name: "Surf Excel Matic Front Load Liquid",
    unit: "1 L",
    price: 219,
  },
];

function buildHistoricalOrdersForCustomer(
  profile: CustomerSeedProfile,
  idStart: number
): AdminOrder[] {
  return profile.historicalAmounts.map((amount, idx) => {
    const daysAgo = idx + 2;
    const item = SAMPLE_ITEMS[idx % SAMPLE_ITEMS.length];
    return {
      id: `#AKDM-${idStart - idx}`,
      customerName: profile.customerName,
      customerPhone: profile.customerPhone,
      customerEmail: profile.customerEmail,
      deliveryAddress: profile.deliveryAddress,
      customerArea: profile.customerArea,
      orderDate: `${daysAgo} days ago`,
      itemsCount: Math.max(2, Math.round(amount / 150)),
      items: [
        {
          id: `hist-${idStart}-${idx}`,
          name: item.name,
          unit: item.unit,
          quantity: Math.max(1, Math.floor(amount / item.price)),
          price: item.price,
          total: amount,
        },
      ],
      subtotal: amount,
      deliveryFee: 0,
      discount: 0,
      totalAmount: amount,
      paymentMethod: profile.paymentMethod,
      paymentStatus: "Paid",
      status: "Delivered",
    };
  });
}

const REPEAT_CUSTOMER_PROFILES: { profile: CustomerSeedProfile; idStart: number }[] = [
  {
    // +1 current order (₹812) = 16 total, 16 qualifying (>= ₹500) -> Eligible (> 15/15)
    idStart: 98190,
    profile: {
      customerName: "Meenakshi Sundaram",
      customerPhone: "+91 98401 44521",
      customerEmail: "meenakshi.s@gmail.com",
      deliveryAddress: "Flat 4A, Shanti Nivas, 12th Main Road",
      customerArea: "Anna Nagar East, Chennai - 600102",
      paymentMethod: "UPI",
      historicalAmounts: [640, 580, 725, 510, 890, 545, 615, 760, 520, 690, 550, 830, 505, 610, 740],
    },
  },
  {
    // +1 current order (₹780) = 15 total, 15 qualifying (>= ₹500) -> Eligible (15/15)
    idStart: 98170,
    profile: {
      customerName: "Priya Venkatesh",
      customerPhone: "+91 94440 33812",
      customerEmail: "priya.venkat@outlook.com",
      deliveryAddress: "Villa 14, Lotus Enclave, 6th Avenue",
      customerArea: "Anna Nagar West, Chennai - 600040",
      paymentMethod: "UPI",
      historicalAmounts: [620, 540, 810, 505, 675, 590, 730, 560, 645, 525, 795, 515, 680, 550],
    },
  },
  {
    // +1 current order (₹796) = 17 total, 17 qualifying (>= ₹500) -> Eligible (17/15)
    idStart: 98150,
    profile: {
      customerName: "Arvind Swaminathan",
      customerPhone: "+91 99620 44102",
      customerEmail: "arvind.swami@live.com",
      deliveryAddress: "A-302, Sea Breeze Apts, 4th Main Road",
      customerArea: "Besant Nagar, Chennai - 600090",
      paymentMethod: "UPI",
      historicalAmounts: [710, 650, 520, 840, 595, 630, 505, 775, 690, 545, 815, 600, 535, 720, 585, 660],
    },
  },
  {
    // +1 current order (₹542) = 14 total, 12 qualifying (>= ₹500) + 2 under ₹500 -> In Progress (12/15)
    idStart: 98130,
    profile: {
      customerName: "Balaji Raghavan",
      customerPhone: "+91 98414 55678",
      customerEmail: "balaji.raghavan@tcs.com",
      deliveryAddress: "Old No. 18, Venkatnarayana Road",
      customerArea: "T. Nagar, Chennai - 600017",
      paymentMethod: "Card",
      historicalAmounts: [590, 620, 380, 515, 740, 505, 420, 660, 580, 530, 610, 545, 510],
    },
  },
  {
    // +1 current order (₹769) = 9 total, 9 qualifying (>= ₹500) -> In Progress (9/15)
    idStart: 98110,
    profile: {
      customerName: "R. Vijayakumar",
      customerPhone: "+91 98402 99120",
      customerEmail: "vijay.kumar.r@gmail.com",
      deliveryAddress: "No. 45, Golden Jubilee Road, Block 3",
      customerArea: "Mogappair East, Chennai - 600037",
      paymentMethod: "UPI",
      historicalAmounts: [540, 680, 510, 720, 590, 645, 530, 615],
    },
  },
  {
    // +1 current order (₹516) = 6 total, 6 qualifying (>= ₹500) -> In Progress (6/15)
    idStart: 98090,
    profile: {
      customerName: "Shanti Parthasarathy",
      customerPhone: "+91 94441 99881",
      customerEmail: "shanti.psarthy@gmail.com",
      deliveryAddress: "New No. 12, South Mada Street",
      customerArea: "Mylapore, Chennai - 600004",
      paymentMethod: "UPI",
      historicalAmounts: [530, 610, 550, 705, 580],
    },
  },
];

export const CUSTOMER_HISTORICAL_ORDERS: AdminOrder[] = REPEAT_CUSTOMER_PROFILES.flatMap(
  ({ profile, idStart }) => buildHistoricalOrdersForCustomer(profile, idStart)
);
