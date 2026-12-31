"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Heart, Menu, X, Sprout } from "lucide-react";
import { CartButton } from "@/components/CartButton";
import { CartDrawer } from "@/components/CartDrawer";
import { FarmerCindyBrand } from "@/components/FarmerCindyBrand";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/mission", label: "Our Mission" },
    { href: "/books", label: "The Books" },
    { href: "/theater", label: "Watch" },
    { href: "/about", label: "About FarmerCindy", isBrand: true },
  ];

  return (
    <>
      {/* Top Meadow-Green & Baker Creek 1 Free Seed Packet Incentive Bar */}
      <div className="bg-[#15803D] text-white text-xs font-semibold tracking-wide py-2.5 px-4 text-center border-b border-emerald-300/30 flex items-center justify-center gap-2 relative z-50">
        <Sprout className="w-4 h-4 text-[#FACC15] shrink-0" />
        <span className="hidden sm:inline">
          Official Baker Creek Sponsor Bonus: Get <strong className="text-[#FACC15]">1 FREE Heirloom Seed Packet</strong> with every website book order!
        </span>
        <span className="sm:hidden">
          <strong className="text-[#FACC15]">1 FREE Seed Packet</strong> with every website book order!
        </span>
        <Link
          href="/books"
          className="inline-flex items-center gap-1 font-black text-[#FACC15] hover:text-white ml-1.5 transition-colors underline shrink-0"
        >
          <span>Order Books</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      {/* Main Sticky Storybook Navy Header */}
      <header className="sticky top-0 z-40 bg-[#0F3D6E]/95 backdrop-blur-md border-b-2 border-emerald-400/50 shadow-lg transition-all duration-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-2">
          {/* Logo & Brand Wordmark */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-2xl p-0.5 sm:p-1 min-w-0 shrink">
            <div className="hidden sm:flex w-11 h-11 md:w-12 md:h-12 rounded-2xl bg-gradient-to-br from-[#0F3D6E] to-[#1E5AA8] items-center justify-center text-white shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform p-2 shrink-0 border border-sky-400/40">
              <Sprout className="w-6 h-6 text-[#FACC15]" />
            </div>
            <div className="min-w-0">
              <div className="text-base sm:text-xl md:text-2xl leading-none text-white group-hover:text-sky-300 transition-colors">
                <FarmerCindyBrand iconSize="sm" className="sm:hidden" />
                <FarmerCindyBrand iconSize="md" className="hidden sm:inline-flex" />
              </div>
              <div className="hidden sm:flex text-[11px] font-bold uppercase tracking-wider text-emerald-400 items-center gap-1 mt-1 truncate">
                <span className="truncate">Heirloom Farming &amp; Community</span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-2" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap inline-flex items-center gap-1.5 text-sm font-bold px-3 lg:px-4 py-2 rounded-full transition-all duration-200 shrink-0 ${
                    isActive
                      ? "bg-[#1E5AA8] text-white shadow-md shadow-sky-500/25 font-black border border-sky-300/40"
                      : "text-slate-200 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.isBrand ? (
                    <>
                      <span>About</span>
                      <FarmerCindyBrand iconSize="xs" className="text-base leading-none" />
                    </>
                  ) : (
                    link.label
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black text-white bg-[#E11D48] hover:bg-[#F43F5E] shadow-md shadow-rose-500/25 transition active:scale-95 uppercase tracking-wider border border-rose-400/40"
            >
              <Heart className="w-4 h-4 fill-white text-white" />
              <span>Donate</span>
            </Link>

            <CartButton />
          </div>

          {/* Mobile Right Quick Action & Hamburger */}
          <div className="md:hidden flex items-center gap-1.5 shrink-0">
            <Link
              href="/donate"
              className="px-2.5 py-1.5 rounded-xl text-[11px] font-black text-white bg-[#E11D48] shadow-sm flex items-center gap-1 shrink-0"
            >
              <Heart className="w-3 h-3 fill-white" />
              <span>Donate</span>
            </Link>
            <CartButton />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-xl text-white hover:bg-white/10 transition focus:outline-none focus:ring-2 focus:ring-sky-400 shrink-0"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0B2545] border-b-2 border-emerald-400/30 px-6 py-6 space-y-3 shadow-2xl animate-in slide-in-from-top-4 duration-200">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-2 text-base font-black py-2.5 px-3.5 rounded-xl transition whitespace-nowrap ${
                    isActive
                      ? "bg-[#1E5AA8] text-white border border-sky-400/30"
                      : "text-slate-200 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {link.isBrand ? (
                    <>
                      <span>About</span>
                      <FarmerCindyBrand iconSize="xs" className="text-lg leading-none" />
                    </>
                  ) : (
                    link.label
                  )}
                </Link>
              );
            })}

            <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5">
              <Link
                href="/donate"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 rounded-xl font-black text-white bg-[#E11D48] flex items-center justify-center gap-2 uppercase tracking-wider shadow-sm"
              >
                <Heart className="w-4 h-4 fill-white text-white" />
                <span>Support the Farm • Donate</span>
              </Link>
              <Link
                href="/books"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 rounded-xl font-black text-black bg-[#FACC15] flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                <BookOpen className="w-4 h-4 text-black" />
                <span>The Books &amp; Shop</span>
              </Link>
            </div>
          </div>
        )}
      </header>
      <CartDrawer />
    </>
  );
}
