"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, BookOpen, Sprout, Play, Sun } from "lucide-react";
import { FarmerCindyBrand } from "@/components/FarmerCindyBrand";
import { Rainbow3DHeading } from "@/components/Rainbow3DHeading";

export function CinematicHero() {
  return (
    <section className="relative min-h-[82vh] lg:min-h-[88vh] flex flex-col justify-between overflow-hidden bg-[#06080A] text-white">
      {/* =========================================================================
          1. MOVING COMMUNITY FARM BACKGROUND (Open & Bright Center)
         ========================================================================= */}
      <div className="absolute inset-0 z-0">
        {/* Static High-Res Poster / Reduced-Motion Fallback */}
        <Image
          src="/images/generated/black_farmers_community_sunrise.jpg"
          alt="Heirloom community farmers tending organic raised beds at golden sunrise"
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover object-center opacity-95"
        />

        {/* Unified 16:9 Moving Community Garden Film */}
        <video
          src="/videos/hero_community_farm_16x9.mp4"
          poster="/images/generated/black_farmers_community_sunrise.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="motion-reduce:hidden absolute inset-0 w-full h-full object-cover object-center opacity-100"
        />

        {/* Light Edge-Only Gradient Scrim (Leaves Center Bright & Unobstructed) */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/75 pointer-events-none" />
      </div>

      {/* =========================================================================
          2. TOP/UPPER-CENTER: COMPACT CENTERED 3D RAINBOW HEADLINE BOX
         ========================================================================= */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 text-center flex flex-col items-center">
        <div className="bg-black/35 backdrop-blur-sm border border-white/25 rounded-3xl px-5 py-4 sm:px-8 sm:py-5 shadow-2xl max-w-2xl mx-auto">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1 rounded-full bg-[#0F3D6E]/90 border border-sky-400/40 text-sky-200 text-xs font-black tracking-wide shadow mb-3">
            <Sprout className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <FarmerCindyBrand iconSize="sm" className="text-sm sm:text-base" />
            <span className="uppercase tracking-wider">• 501(c)(3) Nonprofit</span>
          </div>

          <Rainbow3DHeading
            as="h1"
            lines={["Heirloom Farming,", "Community and Stories"]}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.12]"
          />
        </div>
      </div>

      {/* =========================================================================
          3. OPEN MIDDLE BREATHING ROOM (Shows Moving Community Garden Video)
         ========================================================================= */}
      <div className="relative z-10 flex-1 min-h-[120px] sm:min-h-[160px] pointer-events-none" />

      {/* =========================================================================
          4. BOTTOM BAR: CINDY'S EXACT WORDING + COMPACT HORIZONTAL CTAs
         ========================================================================= */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-10 text-center flex flex-col items-center">
        <div className="bg-black/55 backdrop-blur-md border border-white/20 rounded-3xl px-5 py-4 sm:px-8 sm:py-5 shadow-2xl w-full">
          <p className="text-sm sm:text-base md:text-lg text-white font-semibold leading-relaxed max-w-4xl mx-auto drop-shadow">
            Official home of{" "}
            <FarmerCindyBrand iconSize="sm" suffix="'s" className="text-base sm:text-lg mx-0.5" />{" "}
            book series and animated stories,{" "}
            <FarmerCindyBrand iconSize="sm" suffix=", Inc." className="text-base sm:text-lg mx-0.5" />
            , a 501(c)(3) nonprofit, raising donations to build our heirloom farming community.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/donate"
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-2xl font-black text-white bg-[#E11D48] hover:bg-[#F43F5E] shadow-lg shadow-rose-500/30 hover:-translate-y-0.5 transition-all text-xs sm:text-sm uppercase tracking-wider border border-rose-400/50"
            >
              <Heart className="w-4 h-4 fill-white text-white" />
              <span>Support the Farm</span>
            </Link>

            <Link
              href="/books"
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-2xl font-black text-white bg-[#1E5AA8] hover:bg-[#2563EB] border border-sky-400/50 shadow-lg shadow-sky-500/25 hover:-translate-y-0.5 transition-all text-xs sm:text-sm uppercase tracking-wider"
            >
              <BookOpen className="w-4 h-4 text-[#FACC15]" />
              <span>Explore the Books</span>
            </Link>

            <Link
              href="#video-theater"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-black text-black bg-[#FACC15] hover:bg-yellow-300 shadow-lg hover:-translate-y-0.5 transition-all text-xs sm:text-sm uppercase tracking-wider"
            >
              <Play className="w-3.5 h-3.5 fill-black" />
              <span>Watch Cartoons</span>
            </Link>
          </div>

          <div className="mt-4 pt-3 border-t border-white/15 flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 text-[11px] sm:text-xs font-bold text-slate-200">
            <div className="flex items-center gap-1.5">
              <Sprout className="w-3.5 h-3.5 text-emerald-400" />
              <span>Organic Heirloom Seeds</span>
            </div>
            <span className="hidden sm:inline text-white/25">•</span>
            <div className="flex items-center gap-1.5">
              <Sun className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>Vibrant Living Produce</span>
            </div>
            <span className="hidden sm:inline text-white/25">•</span>
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-sky-400" />
              <span>Books Fund Our 501(c)(3) Mission</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
