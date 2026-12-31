import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Heart, ArrowRight, Sprout, Sun, Film } from "lucide-react";
import { CinematicHero } from "@/components/CinematicHero";
import { TiltBookCard } from "@/components/TiltBookCard";
import { MultiRetailerRow } from "@/components/MultiRetailerRow";
import { ActivityKitLeadMagnet } from "@/components/ActivityKitLeadMagnet";
import { KidSafeVideoPlayer } from "@/components/KidSafeVideoPlayer";
import { InstagramSocialFeed } from "@/components/InstagramSocialFeed";
import { DonationImpactModule } from "@/components/DonationImpactModule";
import { FarmerCindyBrand } from "@/components/FarmerCindyBrand";
import { RareSeedsSponsor } from "@/components/RareSeedsSponsor";
import { Rainbow3DHeading } from "@/components/Rainbow3DHeading";

export default function HomePage() {
  return (
    <div className="relative overflow-hidden bg-[#FFFDF7] text-[#0F2942]">
      {/* =========================================================================
          1. MOVING COMMUNITY FARM VIDEO HERO
         ========================================================================= */}
      <CinematicHero />

      {/* =========================================================================
          2. VIBRANT PRODUCE & LIVING FOLIAGE SHOWCASE ON SUNLIT CREAM CANVAS
         ========================================================================= */}
      <section className="py-16 md:py-24 bg-[#FFFDF7] text-[#0F2942] border-t border-emerald-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider text-emerald-900 bg-emerald-100 border border-emerald-300 mb-3 shadow-xs">
              <Sprout className="w-3.5 h-3.5 text-emerald-700" />
              <span>Our Heirloom Farming Mission</span>
            </span>
            <Rainbow3DHeading
              as="h2"
              lines={["Heirloom Farming Vision", "Funded by Books & Community"]}
              className="text-3xl sm:text-4xl md:text-5xl leading-tight"
            />
            <p className="mt-4 text-base sm:text-lg text-slate-700 font-medium leading-relaxed">
              <FarmerCindyBrand iconSize="sm" textClassName="text-[#0F3D6E]" className="text-lg sm:text-xl mx-0.5" /> is a 501(c)(3) educational mission using children&apos;s picture books, animated stories, and community donations to build our future heirloom farm.
            </p>
          </div>

          {/* 4-Photo Vibrant Produce & Community Harvest Grid */}
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            <div className="group relative aspect-[16/10] rounded-3xl overflow-hidden shadow-xl border-2 border-emerald-900/10 bg-[#0B2545]">
              <Image
                src="/images/generated/vibrant_foliage_harvest_black.jpg"
                alt="Vibrant rainbow Swiss chard, emerald basil, red strawberries, carrots, and cherry tomatoes against a dramatic black background"
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400 block">
                  Electric Color &amp; Foliage
                </span>
                <div className="text-base sm:text-lg font-black font-heading mt-0.5">
                  Rainbow Chard, Heirloom Greens &amp; Vine Tomatoes
                </div>
                <p className="text-xs text-slate-300 line-clamp-1 mt-0.5">
                  Cultivated organically in living compost without synthetic chemicals.
                </p>
              </div>
            </div>

            <div className="group relative aspect-[16/10] rounded-3xl overflow-hidden shadow-xl border-2 border-emerald-900/10 bg-[#0B2545]">
              <Image
                src="/images/generated/vibrant_cherries_strawberries_black.jpg"
                alt="Glossy ruby-red cherries and ripe strawberries surrounded by lush green foliage on a black background"
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] font-black uppercase tracking-wider text-rose-400 block">
                  Signature Heirloom Harvest
                </span>
                <div className="text-base sm:text-lg font-black font-heading mt-0.5">
                  Sun-Ripened Cherries &amp; Sweet Strawberries
                </div>
                <p className="text-xs text-slate-300 line-clamp-1 mt-0.5">
                  Bright, antioxidant-rich fruit grown to nourish families and children.
                </p>
              </div>
            </div>

            <div className="group relative aspect-[16/10] rounded-3xl overflow-hidden shadow-xl border-2 border-emerald-900/10 bg-[#0B2545]">
              <Image
                src="/images/generated/heirloom_harvest_basket.jpg"
                alt="Wooden basket overflowing with fresh heirloom tomatoes, strawberries, and swiss chard"
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#FACC15] block">
                  Daily Farm Abundance
                </span>
                <div className="text-base sm:text-lg font-black font-heading mt-0.5">
                  Heirloom Harvest Baskets Straight from the Soil
                </div>
                <p className="text-xs text-slate-300 line-clamp-1 mt-0.5">
                  Cherokee purple tomatoes, golden sungolds, and crisp garden greens.
                </p>
              </div>
            </div>

            <div className="group relative aspect-[16/10] rounded-3xl overflow-hidden shadow-xl border-2 border-emerald-900/10 bg-[#0B2545]">
              <Image
                src="/images/generated/community_harvest_solidarity.jpg"
                alt="Community neighbors working together toward our heirloom farming vision"
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] font-black uppercase tracking-wider text-sky-400 block">
                  Future Community Goal
                </span>
                <div className="text-base sm:text-lg font-black font-heading mt-0.5">
                  Building Our Heirloom Farming Community
                </div>
                <p className="text-xs text-slate-300 line-clamp-1 mt-0.5">
                  Books and 501(c)(3) contributions help fund our community farming mission.
                </p>
              </div>
            </div>
          </div>

          {/* Three Concrete Agricultural Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="p-7 rounded-3xl bg-gradient-to-br from-[#064E3B] via-[#065F46] to-[#0B2218] border-2 border-emerald-400/60 shadow-xl shadow-emerald-950/50 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center mb-5 shadow-md">
                  <Sprout className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-heading font-black text-white mb-2">
                  Heirloom Seed Stewardship
                </h3>
                <p className="text-sm text-emerald-50/90 leading-relaxed font-medium">
                  We cultivate non-GMO, heritage varieties of strawberries, cherries, tomatoes, and vibrant leafy greens that produce true seeds generation after generation.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-emerald-300/25 text-xs font-bold text-emerald-200">
                100% Organic &amp; Heritage Crops
              </div>
            </div>

            <div className="p-7 rounded-3xl bg-gradient-to-br from-[#78350F] via-[#92400E] to-[#451A03] border-2 border-[#FACC15]/70 shadow-xl shadow-amber-950/50 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#FACC15] text-black flex items-center justify-center mb-5 shadow-md">
                  <Sun className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-heading font-black text-white mb-2">
                  Our 501(c)(3) Farm Goal
                </h3>
                <p className="text-sm text-amber-50/90 leading-relaxed font-medium">
                  Our long-term mission is building an heirloom community farm to cultivate fresh organic produce and share future harvests with neighbors in need.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-amber-300/25 text-xs font-bold text-[#FACC15]">
                Growing Our Mission Together
              </div>
            </div>

            <div className="p-7 rounded-3xl bg-gradient-to-br from-[#881337] via-[#9F1239] to-[#4C0519] border-2 border-rose-400/65 shadow-xl shadow-rose-950/50 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#F43F5E] text-white flex items-center justify-center mb-5 shadow-md">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-heading font-black text-white mb-2">
                  Books Funding the Land
                </h3>
                <p className="text-sm text-rose-50/90 leading-relaxed font-medium">
                  Every purchase of <FarmerCindyBrand iconSize="xs" suffix="'s" className="text-base mx-0.5" /> colorful picture books directly funds organic seeds, living soil, and raised beds to bring community farming to life.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-rose-300/25 text-xs font-bold text-rose-200">
                Storybooks That Plant Real Seeds
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. CARTOON THEATER (Storybook Navy Cinema Section)
         ========================================================================= */}
      <section id="video-theater" className="py-20 bg-[#0B2545] text-white border-t-4 border-[#15803D] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider text-sky-200 bg-[#0F3D6E] border border-sky-400/40 mb-3 shadow-sm">
              <Film className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>Animated Story Theater</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-white flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
              <Rainbow3DHeading as="span" lines={["Watch"]} />
              <FarmerCindyBrand iconSize="lg" suffix="'s" className="text-3xl sm:text-4xl" />
              <Rainbow3DHeading as="span" lines={["Animated Cartoons"]} />
            </h2>
            <p className="mt-2 text-sm sm:text-base text-sky-100/90">
              Watch <FarmerCindyBrand iconSize="xs" suffix="'s" className="text-base mx-0.5" /> official animated adventures for Book 1 &amp; Book 2, and see how community teamwork turns seeds into flourishing gardens.
            </p>
          </div>

          <KidSafeVideoPlayer />
        </div>
      </section>

      {/* =========================================================================
          4. OFFICIAL BOOKS CATALOG (Warm Sunlit Cream Paper Section)
         ========================================================================= */}
      <section id="books-catalog" className="py-20 bg-[#FAF7F2] text-[#0F2942] border-t border-amber-900/10 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="flex flex-wrap items-center justify-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider text-white bg-[#0F3D6E] shadow-xs">
                <BookOpen className="w-3.5 h-3.5 text-[#FACC15]" />
                <span>The Official Picture Books</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider text-emerald-900 bg-emerald-100 border border-emerald-300 shadow-xs">
                <Sprout className="w-3.5 h-3.5 text-emerald-700" />
                <span>1 Free Baker Creek Seed Packet</span>
              </span>
            </div>
            <Rainbow3DHeading
              as="h2"
              lines={["Two Colorful Stories of", "Seeds, Soil & Community"]}
              className="text-3xl sm:text-4xl md:text-5xl leading-tight"
            />
            <p className="mt-4 text-base sm:text-lg text-slate-700 font-medium leading-relaxed">
              Written by <FarmerCindyBrand iconSize="sm" textClassName="text-[#0F3D6E]" className="text-lg sm:text-xl mx-0.5" /> to inspire curious minds with vibrant illustrations, living soil, and the joy of community farming.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
            {/* Book 1 with Clean Front Cover */}
            <TiltBookCard
              asin="B0HL5F734J"
              volume="Volume 1"
              title="FarmerCindy Finds a Farm"
              brandTitlePrefix="Finds a Farm"
              subtitle="Urban Gardening & Heirloom Sprouts"
              ageRange="Ages 5–12"
              pages={76}
              coverImage="/images/book1_publisher_front.jpg"
              gradient="from-[#0F3D6E] via-[#1E5AA8] to-[#0B2545]"
              accentColor="#1E5AA8"
              badgeText="Series Debut"
              price="$16.52"
              synopsis="Traveling the globe in search of open pastures, Cindy learns that real organic farming begins in your own home with a few heirloom seeds, soil, and love."
            />

            {/* Book 2 with Clean Front Cover */}
            <TiltBookCard
              asin="B0HL53WTS8"
              volume="Volume 2"
              title="What's Happening to Our Farming Community?"
              subtitle="Soil Health, Pollinators & Teamwork"
              ageRange="Ages 5–12"
              pages={76}
              coverImage="/images/book2_publisher_front.jpg"
              gradient="from-[#14532D] via-[#15803D] to-[#0F3D6E]"
              accentColor="#15803D"
              badgeText="Series Sequel"
              price="$16.76"
              synopsis="When farmland begins to fade, Cindy rallies neighbors, honeybees, and earthworms to discover why preserving community farms protects our shared future."
            />
          </div>

          {/* Quick Buy Bar */}
          <div className="max-w-4xl mx-auto mt-10">
            <MultiRetailerRow
              asin="B0HL5F734J"
              bookTitle="The Adventures of FarmerCindy Picture Book Series"
              luluUrl="https://www.lulu.com/shop/cindy-clarke-jones/the-adventures-of-farmer-cindy/paperback/product-zmjw49e.html?page=1&pageSize=4"
              luluHardcoverUrl="https://www.lulu.com/shop/cindy-marie-clarke-jones-and-sani-arts/the-adventures-of-farmer-cindy/hardcover/product-w46rmgw.html?page=1&pageSize=4"
              price="$16.52"
            />
          </div>

          <div className="text-center mt-10">
            <Link
              href="/books"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-sm font-black text-white bg-[#1E5AA8] hover:bg-[#2563EB] shadow-lg shadow-sky-500/20 transition hover:-translate-y-0.5 border border-sky-400/40"
            >
              <span>Explore Book Details, Cartoons &amp; Library Sets</span>
              <ArrowRight className="w-4 h-4 text-[#FACC15]" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. OFFICIAL HEIRLOOM SEED SPONSOR (Baker Creek / RareSeeds.com)
         ========================================================================= */}
      <RareSeedsSponsor />

      {/* =========================================================================
          6. INTEGRATED COMMUNITY & BOOK VISUAL GALLERY (Instagram + TikTok)
         ========================================================================= */}
      <InstagramSocialFeed />

      {/* =========================================================================
          6. WORKING COMMUNITY GIVING MODULE (Storybook Navy Band)
         ========================================================================= */}
      <section id="giving-section" className="py-20 bg-[#0B2545] text-white border-t-4 border-[#15803D] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider text-black bg-[#FACC15] mb-3">
              <Heart className="w-3.5 h-3.5 fill-black" />
              <span>Support the 501(c)(3) Mission</span>
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-black text-white flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <span>Plant Seeds with</span>
              <FarmerCindyBrand iconSize="xl" />
            </h2>
            <p className="mt-3 text-base text-sky-100/90 font-medium">
              Every tax-deductible contribution helps fund <FarmerCindyBrand iconSize="xs" suffix=", Inc.'s" className="text-base mx-0.5" /> 501(c)(3) educational outreach and future heirloom community farm vision.
            </p>
          </div>

          <DonationImpactModule hideHeader={true} />
        </div>
      </section>

      {/* =========================================================================
          7. FREE PRINTABLE ACTIVITY KIT (With SASE Notice)
         ========================================================================= */}
      <section id="activity-kit" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-16 scroll-mt-24">
        <ActivityKitLeadMagnet />
      </section>
    </div>
  );
}
