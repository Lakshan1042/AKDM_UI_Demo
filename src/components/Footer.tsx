"use client";

import React from "react";
import Link from "next/link";
import { Store, Phone, Mail, MapPin, Clock, ShieldCheck, Truck, RefreshCw, CreditCard } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-cream text-charcoal-muted text-xs border-t border-borderNeutral mt-auto">
      {/* Trust & Guarantee Strip */}
      <div className="border-b border-borderNeutral bg-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-leaf-50 text-leaf-700 flex items-center justify-center shrink-0 border border-leaf-200">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <strong className="text-charcoal block text-xs font-bold">Express 2-Hr Delivery</strong>
                <span className="text-[11px] text-charcoal-muted">Convenient daily slots</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-leaf-50 text-leaf-700 flex items-center justify-center shrink-0 border border-leaf-200">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <strong className="text-charcoal block text-xs font-bold">100% Quality Checked</strong>
                <span className="text-[11px] text-charcoal-muted">Fresh daily farm produce</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-leaf-50 text-leaf-700 flex items-center justify-center shrink-0 border border-leaf-200">
                <RefreshCw className="w-5 h-5" />
              </div>
              <div>
                <strong className="text-charcoal block text-xs font-bold">Easy Doorstep Return</strong>
                <span className="text-[11px] text-charcoal-muted">No questions asked</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-leaf-50 text-leaf-700 flex items-center justify-center shrink-0 border border-leaf-200">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <strong className="text-charcoal block text-xs font-bold">UPI & Cash on Delivery</strong>
                <span className="text-[11px] text-charcoal-muted">Safe and flexible payment</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand & About */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-leaf text-white flex items-center justify-center shadow-sm">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <span className="text-base font-black text-charcoal tracking-tight">AKDM</span>
                <span className="text-xs font-bold text-leaf-600 ml-1 uppercase">Supermarket</span>
              </div>
            </div>
            <p className="text-charcoal-muted leading-relaxed text-xs max-w-sm">
              AKDM Supermarket is your neighbourhood grocery store dedicated to delivering fresh farm vegetables, authentic staples, daily dairy products and packaged essentials at honest local prices.
            </p>
            <div className="pt-2 text-[11px] text-charcoal-muted space-y-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-leaf-600 shrink-0" />
                <span>Shop No. 14, 2nd Avenue, Anna Nagar East, Chennai - 600040</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-leaf-600 shrink-0" />
                <span>Store Open Daily: 7:00 AM – 10:00 PM</span>
              </div>
            </div>
          </div>

          {/* Customer Support */}
          <div>
            <h4 className="text-charcoal font-bold text-xs uppercase tracking-wider mb-3">
              Customer Support
            </h4>
            <ul className="space-y-2 text-charcoal-muted">
              <li><span className="hover:text-leaf-700 transition cursor-pointer">Help Center & FAQ</span></li>
              <li><Link href="/admin/orders" className="hover:text-leaf-700 transition text-leaf-800 font-semibold">Track Live Orders →</Link></li>
              <li><span className="hover:text-leaf-700 transition cursor-pointer">Return & Refund Policy</span></li>
              <li><span className="hover:text-leaf-700 transition cursor-pointer">Delivery Service Areas (Chennai)</span></li>
              <li><span className="hover:text-leaf-700 transition cursor-pointer">AKDM Club Membership</span></li>
            </ul>
          </div>

          {/* Shopping Information */}
          <div>
            <h4 className="text-charcoal font-bold text-xs uppercase tracking-wider mb-3">
              Shopping Information
            </h4>
            <ul className="space-y-2 text-charcoal-muted">
              <li><a href="#" className="hover:text-leaf-700 transition">Farm Fresh Policy</a></li>
              <li><a href="#" className="hover:text-leaf-700 transition">Bulk & Institution Orders</a></li>
              <li><a href="#" className="hover:text-leaf-700 transition">Accepted Payments (UPI/Cards)</a></li>
              <li><a href="#" className="hover:text-leaf-700 transition">Terms of Service</a></li>
              <li><a href="#" className="hover:text-leaf-700 transition">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div>
            <h4 className="text-charcoal font-bold text-xs uppercase tracking-wider mb-3">
              Contact Us
            </h4>
            <div className="space-y-2 text-charcoal-muted">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-leaf-600 shrink-0" />
                <span>Toll-Free: 1800-AKDM-MART</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-leaf-600 shrink-0" />
                <span>WhatsApp: +91 98401 23456</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-leaf-600 shrink-0" />
                <span>care@akdmsupermarket.com</span>
              </div>
            </div>

            {/* Social media placeholders */}
            <div className="pt-4">
              <div className="text-[11px] text-charcoal font-medium mb-2">Follow Us:</div>
              <div className="flex items-center gap-2">
                {["WhatsApp", "Facebook", "Instagram", "YouTube"].map((social) => (
                  <span
                    key={social}
                    className="px-2.5 py-1 bg-white hover:bg-cream-200 text-charcoal text-[10px] font-medium rounded cursor-pointer transition border border-borderNeutral"
                  >
                    {social}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Prototype disclaimer */}
      <div className="border-t border-borderNeutral py-4 bg-cream-100 text-charcoal-light text-[11px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            © 2026 AKDM Supermarket Pvt. Ltd. All rights reserved.
          </div>
          <div className="text-charcoal-muted flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-leaf"></span>
            <span>AKDM Supermarket E-Commerce UI Prototype</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
