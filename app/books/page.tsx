import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BookOpen, Star, School, Sprout, Sun, Bug, Heart, CheckCircle2, ArrowRight, Library, Users, Award, ShieldCheck, Film } from "lucide-react";
import { MultiRetailerRow } from "@/components/MultiRetailerRow";
import { BundleOrderBanner } from "@/components/BundleOrderBanner";
import { KidSafeVideoPlayer } from "@/components/KidSafeVideoPlayer";
import { FarmerCindyBrand } from "@/components/FarmerCindyBrand";
import { Rainbow3DHeading } from "@/components/Rainbow3DHeading";

export const metadata = {
  title: "The Books | The Adventures of FarmerCindy Picture Book Series",
  description:
    "Explore Book 1: FarmerCindy Finds a Farm and Book 2: What's Happening to Our Farming Community. Colorful picture books by FarmerCindy on Amazon Prime, Barnes & Noble, and IngramSpark.",
};

export default function BooksPage() {
  return (
    <div className="relative overflow-hidden paper-canvas py-12 md:py-20 bg-[#06080A] text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-[#0F3D6E] text-[#FACC15] border border-sky-400/30 shadow-sm mb-4">
            <BookOpen className="w-4 h-4 text-[#FACC15]" />
            <span>Official Author Catalog • Volumes 1 &amp; 2</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-black text-white tracking-tight leading-[1.15]">
            Stories of <span className="text-emerald-400">Living Soil</span>, <span className="text-[#FACC15]">Heirloom Seeds</span> &amp; <span className="text-rose-400">Community</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg md:text-xl text-slate-300 font-medium leading-relaxed max-w-2xl mx-auto">
            Richly illustrated 8.5&quot; × 11&quot; picture books by{" "}
            <FarmerCindyBrand iconSize="sm" className="text-xl align-middle mx-1" />{" "}
            that support our 501(c)(3) heirloom farming community mission.
          </p>

          {/* Approved Baker Creek 1 FREE Seed Packet Incentive Banner */}
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-3 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#0B2218] via-[#0F3D6E] to-[#0B2218] border-2 border-emerald-400/50 text-white shadow-xl">
            <Sprout className="w-5 h-5 text-emerald-400 shrink-0" />
            <span className="text-xs sm:text-sm font-black tracking-wide">
              <span className="text-[#FACC15]">OFFICIAL BAKER CREEK INCENTIVE:</span> Get{" "}
              <span className="text-emerald-300 underline">1 FREE Seed Packet</span> with every direct website book order!
            </span>
          </div>
        </div>

        {/* =========================================================================
            BOOK 1 EDITORIAL SPREAD: FARMERCINDY FINDS A FARM
           ========================================================================= */}
        <section className="relative mb-24 md:mb-32">
          <div className="absolute -inset-4 bg-gradient-to-r from-sky-500/10 via-emerald-500/10 to-rose-500/10 rounded-4xl -z-10 blur-xl opacity-80" />

          <div className="bg-[#0D131C] rounded-4xl p-6 sm:p-10 lg:p-14 border border-sky-400/30 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Column: 3D Hardcover Physical Book Showcase */}
              <div className="lg:col-span-5 text-center">
                <div className="relative mx-auto max-w-xs sm:max-w-sm">
                  {/* Perspective Book Shadow */}
                  <div className="absolute -bottom-6 inset-x-4 h-8 bg-amber-950/20 rounded-full blur-xl transform scale-95" />

                  <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-storybook border-4 border-white bg-slate-900 group">
                    <Image
                      src="/images/book1_cover.jpg"
                      alt="The Adventures of FarmerCindy: FarmerCindy Finds a Farm Cover by Farmer Cindy"
                      fill
                      sizes="(max-width: 1024px) 100vw, 420px"
                      className="object-cover contrast-[1.1] saturate-[1.22] brightness-[0.96] group-hover:scale-105 transition-transform duration-700"
                    />
                    {/* Realistic Hardcover Spine & Emboss Sheen */}
                    <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-black/60 via-white/20 to-transparent pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                      <span className="bg-[#08241A]/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider text-[#DDA15E] border border-[#DDA15E]/30">
                        Volume 1
                      </span>
                      <span className="bg-[#2B6E4F] text-white px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider shadow">
                        Ages 5–12
                      </span>
                    </div>

                    {/* Bottom Metadata */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between z-10 text-white">
                      <span className="text-xs font-bold drop-shadow-md">76 Full-Color Pages</span>
                      <span className="text-xs font-black bg-[#FF9900] text-slate-950 px-2.5 py-0.5 rounded shadow">
                        Amazon Prime
                      </span>
                    </div>
                  </div>
                </div>

                {/* Hardcover Specification Metadata */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-slate-600">
                  <span className="bg-amber-100 text-amber-900 px-3 py-1 rounded-full">8.5&quot; × 11&quot; Premium Color</span>
                  <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full inline-flex items-center gap-1">
                    <span>Official</span>
                    <FarmerCindyBrand iconSize="xs" textClassName="text-slate-900" className="text-xs" />
                    <span>Edition</span>
                  </span>
                  <span className="bg-emerald-100 text-[#0D3829] px-3 py-1 rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2B6E4F]" />
                    Verified ASIN: B0HL5F734J
                  </span>
                </div>
              </div>

              {/* Right Column: Narrative Storytelling & Conversion Logic */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                  <span className="bg-[#173D57] text-[#DDA15E] text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full border border-sky-300/30">
                    Series Debut
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    Grades K–6 Elementary Curriculum (Ages 5–12)
                  </span>
                  <div className="flex items-center text-[#FF9900] ml-auto">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-black text-white tracking-tight leading-[1.15]">
                  <span>The Adventures of </span>
                  <FarmerCindyBrand iconSize="lg" suffix=":" className="text-3xl sm:text-4xl md:text-5xl" />
                  <br />
                  <span className="text-emerald-400 inline-flex flex-wrap items-center gap-x-2">
                    <FarmerCindyBrand iconSize="lg" textClassName="text-emerald-400" className="text-3xl sm:text-4xl md:text-5xl" />
                    <span>Finds a Farm</span>
                  </span>
                </h2>

                {/* Author Excerpt Pull-Quote */}
                <blockquote className="my-6 pl-6 border-l-4 border-[#FACC15] text-base sm:text-lg italic font-heading font-bold text-sky-200 leading-relaxed">
                  "Desperate to find the perfect fertile soil to plant her rare heirloom seeds, Cindy traveled across the world visiting rolling valleys. In a heartwarming surprise, she discovered you don't need a hundred acres to grow an organic farm—you can build one right on your apartment windowsill!"
                </blockquote>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  A joyous, empowering story that demystifies where fresh food comes from. Children discover that with a sunny window ledge, recycled containers, and living seeds, anyone can become a farmer.
                </p>

                {/* Literary Themes & Botanical Curriculum */}
                <div className="mt-6 space-y-2.5">
                  <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                    <Sun className="w-4 h-4 text-[#FACC15] shrink-0" />
                    <span><strong>Urban Apartment Gardening:</strong> Proving fresh produce sprouts anywhere with sunlight and care.</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                    <Sprout className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span><strong>Heirloom Seed Anatomy:</strong> STEM plant science explaining roots, cotyledons, and natural biology.</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                    <Heart className="w-4 h-4 text-rose-400 shrink-0" />
                    <span><strong>501(c)(3) Mission Impact:</strong> 100% of author proceeds directly fund heirloom seeds and our community farm vision.</span>
                  </div>
                </div>

                {/* Publisher Specifications Bar */}
                <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 font-medium">
                  <span><strong>Trim:</strong> 8.5 × 11 in</span>
                  <span>•</span>
                  <span><strong>Pages:</strong> 76 Pages</span>
                  <span>•</span>
                  <span><strong>Ages:</strong> 5–12 (Grades K–6)</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <strong>Publisher:</strong>
                    <FarmerCindyBrand iconSize="xs" className="text-xs" />
                    <span>Books</span>
                  </span>
                </div>

                {/* Refined High-Converting Multi-Retailer Row */}
                <div className="mt-8 pt-6 border-t border-slate-200">
                  <MultiRetailerRow
                    asin="B0HL5F734J"
                    bookTitle="The Adventures of FarmerCindy: FarmerCindy Finds a Farm"
                    luluUrl="https://www.lulu.com/shop/cindy-clarke-jones/the-adventures-of-farmer-cindy/paperback/product-zmjw49e.html?page=1&pageSize=4"
                    luluHardcoverUrl="https://www.lulu.com/shop/cindy-marie-clarke-jones-and-sani-arts/the-adventures-of-farmer-cindy/hardcover/product-w46rmgw.html?page=1&pageSize=4"
                    price="$16.52"
                  />
                </div>
              </div>
            </div>

            {/* Book 1 Dedicated Animated Story Film */}
            <div className="mt-12 pt-10 border-t border-white/15">
              <div className="text-center max-w-2xl mx-auto mb-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F3D6E] text-[#FACC15] text-xs font-black uppercase tracking-wider mb-2 border border-sky-400/30">
                  <Film className="w-3.5 h-3.5 text-[#FACC15]" />
                  <span>Official Animated Short • Book 1 Narrated Edition</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-heading font-black text-white flex flex-wrap items-center justify-center gap-x-2">
                  <span>Watch Book 1:</span>
                  <FarmerCindyBrand iconSize="md" className="text-2xl sm:text-3xl" />
                  <span>Finds a Farm</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1.5">
                  Watch <FarmerCindyBrand iconSize="xs" suffix="'s" className="text-sm mx-0.5" /> official animated short! See Cindy discover urban window farming, leading into the inspiring finale where the community gathers with donations to build the farm.
                </p>
              </div>

              <KidSafeVideoPlayer initialVideoId="cindy-cartoon-1" standalone={true} />
            </div>
          </div>
        </section>

        {/* =========================================================================
            EDITORIAL INTERMISSION / STORY PROGRESSION CALLOUT
           ========================================================================= */}
        <div className="my-16 md:my-20 text-center max-w-3xl mx-auto px-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0F3D6E] text-[#FACC15] text-xs font-black uppercase tracking-wider mb-3 border border-sky-400/30">
            <Sprout className="w-3.5 h-3.5 text-emerald-400" />
            <span>The Journey Expands</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-heading font-black text-white">
            From Windowsill Sprouts to Protecting Our Shared Planet
          </h3>
          <p className="mt-2 text-sm sm:text-base text-slate-300">
            Once Cindy proved that food could grow anywhere, she faced a bigger question: what happens when open farm fields begin to disappear?
          </p>
        </div>

        {/* 2-Book Bundle Quick-Order Banner */}
        <BundleOrderBanner />

        {/* =========================================================================
            BOOK 2 EDITORIAL SPREAD: WHAT'S HAPPENING TO OUR FARMING COMMUNITY?
           ========================================================================= */}
        <section className="relative mb-24 md:mb-32">
          <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/10 via-sky-500/10 to-emerald-500/10 rounded-4xl -z-10 blur-xl opacity-80" />

          <div className="bg-[#0D131C] rounded-4xl p-6 sm:p-10 lg:p-14 border border-emerald-400/30 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Desktop Left / Mobile Bottom: Narrative Content */}
              <div className="lg:col-span-7 order-2 lg:order-1">
                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                  <span className="bg-[#173D57] text-[#DDA15E] text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full border border-sky-300/30">
                    Series Sequel • Volume 2
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    Illustrated by Sanii Arts
                  </span>
                  <div className="flex items-center text-[#FF9900] ml-auto">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-black text-white tracking-tight leading-[1.15]">
                  <span>The Adventures of </span>
                  <FarmerCindyBrand iconSize="lg" suffix=":" className="text-3xl sm:text-4xl md:text-5xl" />
                  <br />
                  <span className="text-emerald-400">What's Happening to Our Farming Community?</span>
                </h2>

                {/* Author Excerpt Pull-Quote */}
                <blockquote className="my-6 pl-6 border-l-4 border-emerald-400 text-base sm:text-lg italic font-heading font-bold text-sky-200 leading-relaxed">
                  "When concrete begins replacing open green spaces, Cindy rallies friendly honeybees, hardworking earthworms, and local families to show why family farms are the living heartbeat of our food supply."
                </blockquote>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  An eye-opening, hope-filled sequel addressing modern agricultural changes in a gentle, age-appropriate way. It teaches children civic awareness, teamwork, and the vital role pollinators play in everyday fruit and vegetables.
                </p>

                {/* Literary Themes & Botanical Curriculum */}
                <div className="mt-6 space-y-2.5">
                  <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                    <Bug className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span><strong>Pollinator Biodiversity:</strong> Teaching children why honeybees and butterflies are vital for 1-in-3 bites of food.</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                    <Sprout className="w-4 h-4 text-[#FACC15] shrink-0" />
                    <span><strong>Living Soil Ecology:</strong> How earthworms and natural compost nurture healthy root systems underground.</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                    <Users className="w-4 h-4 text-sky-400 shrink-0" />
                    <span><strong>Community Action:</strong> Rallying neighbors and families to preserve green spaces and support local growers.</span>
                  </div>
                </div>

                {/* Publisher Specifications Bar */}
                <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 font-medium">
                  <span><strong>Trim:</strong> 8.5 × 11 in</span>
                  <span>•</span>
                  <span><strong>Pages:</strong> 76 Pages</span>
                  <span>•</span>
                  <span><strong>Ages:</strong> 5–12 (Grades K–6)</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <strong>Publisher:</strong>
                    <FarmerCindyBrand iconSize="xs" className="text-xs" />
                    <span>Books</span>
                  </span>
                </div>

                {/* Refined Multi-Retailer Row */}
                <div className="mt-8 pt-6 border-t border-slate-200">
                  <MultiRetailerRow
                    asin="B0HL53WTS8"
                    bookTitle="The Adventures of FarmerCindy: What's Happening to Our Farming Community?"
                    luluUrl=""
                    luluHardcoverUrl="https://www.lulu.com/shop/cindy-clarke-jones-and-sani-arts/the-adventures-of-farmer-cindy/hardcover/product-kv2wp6g.html?page=1&pageSize=4"
                    price="$16.76"
                  />
                </div>
              </div>

              {/* Desktop Right / Mobile Top: Physical Book Showcase */}
              <div className="lg:col-span-5 text-center order-1 lg:order-2">
                <div className="relative mx-auto max-w-xs sm:max-w-sm">
                  {/* Perspective Book Shadow */}
                  <div className="absolute -bottom-6 inset-x-4 h-8 bg-emerald-950/20 rounded-full blur-xl transform scale-95" />

                  <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-storybook border-4 border-white bg-slate-900 group">
                    <Image
                      src="/images/book2_cover.jpg"
                      alt="The Adventures of FarmerCindy: What's Happening to Our Farming Community? Cover by Farmer Cindy"
                      fill
                      sizes="(max-width: 1024px) 100vw, 420px"
                      className="object-cover contrast-[1.1] saturate-[1.22] brightness-[0.96] group-hover:scale-105 transition-transform duration-700"
                    />
                    {/* Realistic Hardcover Spine & Emboss Sheen */}
                    <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-black/60 via-white/20 to-transparent pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                      <span className="bg-[#08241A]/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider text-[#DDA15E] border border-[#DDA15E]/30">
                        Volume 2
                      </span>
                      <span className="bg-[#2B6E4F] text-white px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider shadow">
                        Community &amp; Nature
                      </span>
                    </div>

                    {/* Bottom Metadata */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between z-10 text-white">
                      <span className="text-xs font-bold drop-shadow-md">76 Full-Color Pages</span>
                      <span className="text-xs font-black bg-[#2B6E4F] text-white px-2.5 py-0.5 rounded shadow">
                        Series Sequel
                      </span>
                    </div>
                  </div>
                </div>

                {/* Hardcover Specification Metadata */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-slate-600">
                  <span className="bg-emerald-100 text-[#0D3829] px-3 py-1 rounded-full">8.5&quot; × 11&quot; Premium Color</span>
                  <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full inline-flex items-center gap-1">
                    <FarmerCindyBrand iconSize="xs" textClassName="text-slate-900" className="text-xs" />
                    <span>Books</span>
                  </span>
                  <span className="bg-emerald-100 text-[#0D3829] px-3 py-1 rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2B6E4F]" />
                    Verified ASIN: B0HL53WTS8
                  </span>
                </div>
              </div>
            </div>

            {/* Book 2 Dedicated Animated Story Film */}
            <div className="mt-12 pt-10 border-t border-white/15">
              <div className="text-center max-w-2xl mx-auto mb-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F3D6E] text-[#FACC15] text-xs font-black uppercase tracking-wider mb-2 border border-sky-400/30">
                  <Film className="w-3.5 h-3.5 text-[#FACC15]" />
                  <span>Official Animated Short • Book 2 (Author Voice)</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-heading font-black text-white">
                  Watch Book 2: What's Happening to Our Farming Community?
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1.5">
                  Narrated by <FarmerCindyBrand iconSize="xs" className="text-sm mx-0.5" /> herself! See how friendly honeybees, earthworms, and community teamwork show the vital importance of protecting local organic farming.
                </p>
              </div>

              <KidSafeVideoPlayer initialVideoId="cindy-cartoon-2" standalone={true} />
            </div>
          </div>
        </section>

        {/* =========================================================================
            INSTITUTIONAL, SCHOOL & LIBRARY BULK ORDER CENTER
            Warm Editorial Educational Hub (Farmland.org / Kiss The Ground Standard)
           ========================================================================= */}
        <section className="relative rounded-4xl bg-gradient-to-br from-[#08241A] via-[#0D3829] to-[#112017] text-white p-8 sm:p-12 lg:p-14 shadow-2xl overflow-hidden border border-emerald-500/20">
          {/* Subtle Ambient Decorative Circles */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#DDA15E]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DDA15E] text-slate-950 text-xs font-black uppercase tracking-wider mb-5 shadow-sm">
              <Library className="w-4 h-4 text-slate-950" />
              <span>For Public School Districts, Libraries &amp; Youth Programs</span>
            </div>

            <h3 className="text-3xl sm:text-4xl font-heading font-black tracking-tight text-white">
              Classroom Sets, Author Visits &amp; Tax-Exempt Purchasing
            </h3>

            <p className="mt-4 text-base sm:text-lg text-emerald-100/90 leading-relaxed max-w-2xl mx-auto">
              All <FarmerCindyBrand iconSize="sm" className="text-lg mx-0.5" /> picture books are registered with <strong>IngramSpark Wholesale</strong>, allowing public schools, homeschool co-ops, and municipal libraries to place tax-exempt bulk orders using official purchase orders (PO).
            </p>

            {/* Feature Highlights Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left max-w-3xl mx-auto">
              <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
                <div className="text-[#DDA15E] font-black text-sm uppercase">Institutional PO</div>
                <div className="text-xs text-emerald-100 mt-1">Accepts standard district purchase orders with NET-30 terms through Ingram.</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
                <div className="text-[#DDA15E] font-black text-sm uppercase">Free Sample Copy</div>
                <div className="text-xs text-emerald-100 mt-1">Verified educators can request a free physical review copy for curriculum review.</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
                <div className="text-[#DDA15E] font-black text-sm uppercase">Community Readings</div>
                <div className="text-xs text-emerald-100 mt-1">Storytime reading guides and classroom activities for libraries and community groups.</div>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl font-black text-slate-950 bg-[#DDA15E] hover:bg-[#c99252] shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition active:translate-y-0"
              >
                <School className="w-5 h-5 text-slate-950" />
                <span>Request Educator Review Copy &amp; Bulk Orders</span>
              </Link>

              <a
                href="https://www.ingramcontent.com/retailers"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl font-bold text-white bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-md transition hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Wholesale Ordering via IngramSpark</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
