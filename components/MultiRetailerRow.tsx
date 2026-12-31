"use client";

import React from "react";
import { ShoppingBag, ShoppingCart, BookOpen, ExternalLink, School, ShieldCheck, Star, ArrowUpRight, CheckCircle2, Sprout } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { PRODUCTS } from "@/lib/products";

interface MultiRetailerRowProps {
  asin: string;
  bookTitle: string;
  bnbUrl?: string;
  luluUrl?: string;
  luluHardcoverUrl?: string;
  ingramSparkUrl?: string;
  price?: string;
  variant?: "light" | "dark";
}

export function MultiRetailerRow({
  asin,
  bookTitle,
  bnbUrl = "https://www.barnesandnoble.com/s/Farmer+Cindy",
  luluUrl = "https://www.lulu.com/shop/cindy-clarke-jones/the-adventures-of-farmer-cindy/paperback/product-zmjw49e.html?page=1&pageSize=4",
  luluHardcoverUrl,
  ingramSparkUrl = "https://www.ingramcontent.com/retailers",
  price = "$16.52",
  variant = "light",
}: MultiRetailerRowProps) {
  const { addToCart } = useCart();

  const amazonUrl = `https://www.amazon.com/dp/${asin}`;

  const product = PRODUCTS.find((p) => p.asin === asin) || PRODUCTS[0];

  const handleDirectOrder = () => {
    addToCart(product, "paperback", 1);
  };

  const secondaryRetailers = [
    {
      name: "Barnes & Noble",
      label: "B&N Member Perks",
      icon: BookOpen,
      url: bnbUrl,
      hoverClass: "hover:border-[#002244] hover:text-[#002244]",
    },
    ...(luluUrl
      ? [
          {
            name: luluHardcoverUrl ? "Lulu Paperback" : "Lulu Bookstore",
            label: "Paperback Edition",
            icon: ExternalLink,
            url: luluUrl,
            hoverClass: "hover:border-[#0D3829] hover:text-[#0D3829]",
          },
        ]
      : []),
    ...(luluHardcoverUrl
      ? [
          {
            name: "Lulu Hardcover",
            label: "Hardcover Edition",
            icon: ExternalLink,
            url: luluHardcoverUrl,
            hoverClass: "hover:border-[#0D3829] hover:text-[#0D3829]",
          },
        ]
      : []),
    {
      name: "IngramSpark",
      label: "Schools & Libraries Wholesale",
      icon: School,
      url: ingramSparkUrl,
      hoverClass: "hover:border-[#2A9D8F] hover:text-[#2A9D8F]",
    },
  ];

  const handleRetailerClick = (e: React.MouseEvent, _name: string, url: string) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const luluPrimaryUrl = luluHardcoverUrl || luluUrl || bnbUrl;
  const luluPrimaryTitle = luluHardcoverUrl
    ? "Order Hardcover on Lulu"
    : luluUrl
      ? "Order Paperback on Lulu"
      : "Order on Barnes & Noble";
  const luluPrimaryBadge = luluHardcoverUrl || luluUrl ? "Lulu Direct" : "B&N Store";

  return (
    <div className="w-full my-4">
      {/* Dual Live Purchase Actions: Amazon Prime + Lulu / Retailer Checkout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {/* Option 1: Amazon Prime 1-Tap Purchase */}
        <button
          type="button"
          onClick={(e) => handleRetailerClick(e, "Amazon Prime", amazonUrl)}
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#131921] via-[#1E293B] to-[#0F172A] text-white p-4 sm:p-5 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 text-left border border-amber-400/40"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-[#FF9900] text-slate-950 flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
              <ShoppingCart className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-heading font-black text-base sm:text-lg tracking-tight text-white">
                  Order on Amazon Prime
                </span>
                <span className="bg-[#FF9900] text-slate-950 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full shadow-sm">
                  Live Store
                </span>
              </div>
              <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-300">
                <div className="flex items-center text-[#FF9900]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-current" />
                  ))}
                </div>
                <span>Fast 1-2 Day Delivery</span>
                <span>•</span>
                <span className="text-[#FF9900] font-bold">{price}</span>
              </div>
            </div>
          </div>
        </button>

        {/* Option 2: Live Lulu / Barnes & Noble Purchase */}
        <button
          type="button"
          onClick={(e) => handleRetailerClick(e, luluPrimaryTitle, luluPrimaryUrl)}
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#2A9D8F] via-[#1D6E64] to-[#264653] text-white p-4 sm:p-5 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 text-left border border-emerald-400/30"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-[#84CC16] text-slate-950 flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
              <ShoppingBag className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-heading font-black text-base sm:text-lg tracking-tight text-white">
                  {luluPrimaryTitle}
                </span>
                <span className="bg-[#84CC16] text-slate-950 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full shadow-sm">
                  {luluPrimaryBadge}
                </span>
              </div>
              <div className="flex items-center gap-1.5 mt-0.5 text-xs text-emerald-100 font-bold">
                <Sprout className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                <span>Official Print Edition • Instant Checkout</span>
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* Secondary Retailers Bar: Clean, uncluttered, horizontal pills */}
      <div className={`mt-4 pt-3 border-t ${variant === "dark" ? "border-white/15" : "border-slate-300/60"}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <span className={`text-xs font-extrabold uppercase tracking-wide ${variant === "dark" ? "text-slate-200" : "text-[#0F2942]"}`}>
            Also Available At:
          </span>

          <div className="flex flex-wrap items-center gap-2">
            {secondaryRetailers.map((ret) => (
              <button
                key={ret.name}
                type="button"
                onClick={(e) => handleRetailerClick(e, ret.name, ret.url)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold text-slate-800 bg-white border border-slate-300 shadow-sm transition-all duration-200 hover:shadow hover:-translate-y-0.5 active:translate-y-0 ${ret.hoverClass}`}
              >
                <ret.icon className="w-3.5 h-3.5 opacity-80 shrink-0" />
                <span>{ret.name}</span>
                <ArrowUpRight className="w-3 h-3 opacity-60 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* COPPA Child Safety & 501(c)(3) Reassurance */}
      <div className={`mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-center ${variant === "dark" ? "text-slate-300" : "text-slate-700"}`}>
        <span className={`inline-flex items-center gap-1 font-bold ${variant === "dark" ? "text-emerald-300" : "text-emerald-800"}`}>
          <ShieldCheck className={`w-3.5 h-3.5 shrink-0 ${variant === "dark" ? "text-emerald-400" : "text-emerald-700"}`} />
          Direct Official Retailer Links
        </span>
        <span className={variant === "dark" ? "text-white/30" : "text-slate-400"}>•</span>
        <span>100% of profits fund youth agricultural education &amp; community farm mission</span>
        <span className={variant === "dark" ? "text-white/30" : "text-slate-400"}>•</span>
        <span className={`font-extrabold ${variant === "dark" ? "text-sky-300" : "text-[#0F3D6E]"}`}>ASIN: {asin}</span>
      </div>
    </div>
  );
}
