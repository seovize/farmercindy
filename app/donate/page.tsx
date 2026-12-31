import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShieldCheck, CheckCircle2, Sprout, BookOpen, School, ArrowRight, Award, Users, Download, Film, Lock, Play } from "lucide-react";
import { DonationImpactModule } from "@/components/DonationImpactModule";
import { KidSafeVideoPlayer } from "@/components/KidSafeVideoPlayer";
import { FarmerCindyBrand } from "@/components/FarmerCindyBrand";

export const metadata = {
  title: "Donate to FarmerCindy, Inc. 501(c)(3) | Support the Community Farm Vision",
  description:
    "Make an official 100% tax-deductible charitable contribution to FarmerCindy, Inc. 501(c)(3) to support heirloom farming education, picture books, and our future community farm.",
};

export default function DonatePage() {
  const impactStats = [
    { value: "100%", label: "Tax-Deductible", desc: "Recognized 501(c)(3) public charity under IRS Code" },
    { value: "501(c)(3)", label: "Public Charity", desc: "Official non-profit foundation led by FarmerCindy" },
    { value: "8.5 × 11\"", label: "Book Series", desc: "Storybooks raising funds for our community farm mission" },
    { value: "1 Free", label: "Baker Creek Seed Pack", desc: "Included with every direct book order on our website" },
  ];

  const storybookParallels = [
    {
      title: "Community Gathers with Seeds & Tools",
      cartoonDetail: "In Book 1, neighbors bring heirloom seeds, rich soil, and tools to help Cindy plant.",
      realLifeImpact: "Your donation supports community garden workshops, heirloom seed distribution, and hands-on farm education.",
      image: "/images/cartoon_thumb_1.jpg",
      tag: "Storybook Climax",
    },
    {
      title: "The Community Farm Fund Check",
      cartoonDetail: "Neighbors present Cindy with a $15,000 Community Farm Fund check to build the farm.",
      realLifeImpact: "Your tax-deductible gift directly finances cedar raised beds, organic compost, and our community farm land fund.",
      image: "/images/cartoon_thumb_2.jpg",
      tag: "The Presentation Scene",
    },
    {
      title: "Farm Tools & Equipment Support",
      cartoonDetail: "Community members donate a farm tractor and equipment to clear the pastures.",
      realLifeImpact: "Supplies community gardens with soil delivery, raised bed timber, wheelbarrows, and garden spades.",
      image: "/images/generated/black_farmers_community_sunrise.jpg",
      tag: "Community Equipment",
    },
  ];

  return (
    <div className="relative overflow-hidden paper-canvas py-12 md:py-20 bg-[#06080A] text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* =========================================================================
            1. SECTION HERO & EDITORIAL BADGE
           ========================================================================= */}
        <div className="text-center max-w-4xl mx-auto mb-14 md:mb-18">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-[#0F3D6E] text-[#FACC15] border border-sky-400/30 shadow-sm mb-4">
            <Heart className="w-4 h-4 fill-rose-400 text-rose-400" />
            <span>Official 501(c)(3) Public Charity Giving • IRS Recognized</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-black text-white tracking-tight leading-[1.15]">
            Where Community Support Builds Real Farms: <br />
            <span className="text-emerald-400">The Book 1 Giving Story in Real Life</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg md:text-xl text-slate-300 font-medium leading-relaxed max-w-3xl mx-auto">
            At the heartwarming climax of <em>The Adventures of FarmerCindy: FarmerCindy Finds a Farm</em> (Book 1), Cindy's dream blossomed because neighbors rallied together to donate seeds, tools, and farm funds. <strong>FarmerCindy, Inc. 501(c)(3)</strong> was founded to bring that exact storybook blessing to life: cultivating living soil, growing vibrant heirloom produce, and building our community farm!
          </p>

          {/* Quick Metrics Banner */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto">
            {impactStats.map((stat) => (
              <div key={stat.label} className="p-3.5 rounded-2xl bg-[#0D131C] border border-sky-400/20 shadow-sm text-center">
                <div className="text-xl sm:text-2xl font-black font-heading text-[#FACC15]">{stat.value}</div>
                <div className="text-[11px] font-black uppercase tracking-wider text-emerald-400 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================================================
            2. THE BOOK 1 CLIMAX SPOTLIGHT (Cindy's Direct Video & Story Mandate)
           ========================================================================= */}
        <section className="mb-20 rounded-4xl bg-[#0D131C] border border-sky-400/30 p-6 sm:p-10 lg:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Visual: Authentic Book 1 Video Climax Presentation Frame */}
            <div className="lg:col-span-7 space-y-4">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-[#173D57]/30 bg-slate-900 group">
                <Image
                  src="/images/cartoon_thumb_1.jpg"
                  alt="Official FarmerCindy Animated Story Climax Scene"
                  fill
                  sizes="(max-width: 1024px) 100vw, 700px"
                  className="object-cover group-hover:scale-102 transition-transform duration-700"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none" />
                
                {/* Top Badge */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-[#173D57] text-[#DDA15E] border border-sky-300/40 shadow-md">
                    <Film className="w-3.5 h-3.5 text-[#DDA15E]" />
                    <span>Official Cartoon #1 Climax Scene (Sec 25 to 37)</span>
                  </span>
                </div>

                {/* Bottom Overlay Details */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#DDA15E] animate-pulse" />
                    <span className="text-xs font-black uppercase tracking-wider text-[#DDA15E] drop-shadow-md">
                      Book 1 Climax: Community Farm Fund Presentation
                    </span>
                  </div>
                  <p className="text-xs text-stone-200 line-clamp-2 drop-shadow">
                    Neighbors present Cindy with the Community Farm Fund check and donations to clear pastures and build the farm.
                  </p>
                </div>
              </div>

              {/* Sub-gallery of Scene Details */}
              <div className="grid grid-cols-2 gap-3">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border-2 border-stone-200 shadow-sm group">
                  <Image
                    src="/images/cartoon_thumb_2.jpg"
                    alt="Community Members Gathering with Donation Signs for Farmer Cindy"
                    fill
                    sizes="350px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                  <span className="absolute bottom-2 left-2 right-2 text-[11px] font-black text-white leading-tight drop-shadow">
                    "Community Fund - Strong Farms Stronger Futures"
                  </span>
                </div>

                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border-2 border-stone-200 shadow-sm group">
                  <Image
                    src="/images/generated/black_farmers_community_sunrise.jpg"
                    alt="Heirloom Community Farmers Tending Raised Beds"
                    fill
                    sizes="350px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                  <span className="absolute bottom-2 left-2 right-2 text-[11px] font-black text-white leading-tight drop-shadow">
                    "Community Farming Vision &amp; Living Soil"
                  </span>
                </div>
              </div>
            </div>

            {/* Narrative Context: Linking Book 1 Finale to Real Giving */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-[#0F3D6E] text-emerald-300 border border-sky-400/30">
                <Sprout className="w-3.5 h-3.5 text-emerald-400" />
                <span>The Moral of Book 1 • Community Power</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-heading font-black text-white leading-tight">
                "When Neighbors Give, Dreams Take Root"
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-medium">
                In <em>The Adventures of <FarmerCindyBrand iconSize="xs" className="text-sm sm:text-base mx-0.5" />: <FarmerCindyBrand iconSize="xs" className="text-sm sm:text-base mx-0.5" /> Finds a Farm</em>, Cindy discovers that true agriculture isn't about vast empty acres, it is about the heart of a community coming together. When the neighborhood rallies with heirloom seeds and support, the farm vision takes root.
              </p>

              {/* Authentic Founder Quote with Portrait */}
              <div className="p-5 rounded-3xl bg-[#06080A] border border-sky-400/25 shadow-sm">
                <div className="flex items-center gap-4 mb-3">
                  <div className="relative w-14 h-14 rounded-2xl overflow-hidden border-2 border-[#FACC15] shadow shrink-0">
                    <Image
                      src="/images/cindy_founder_hero.jpg"
                      alt="FarmerCindy, Founder & Author"
                      fill
                      sizes="56px"
                      className="object-cover object-[50%_20%]"
                    />
                  </div>
                  <div>
                    <div className="text-base text-white">
                      <FarmerCindyBrand iconSize="sm" />
                    </div>
                    <div className="text-[11px] font-black uppercase tracking-wider text-emerald-400">Author &amp; 501(c)(3) Founder</div>
                  </div>
                </div>

                <blockquote className="text-xs sm:text-sm italic font-heading font-bold text-sky-200 leading-relaxed">
                  &quot;In Book 1, neighbors come together to help <FarmerCindyBrand iconSize="xs" className="text-xs sm:text-sm mx-0.5" /> build the farm. Through our 501(c)(3) foundation, every book purchase and tax-deductible contribution brings us closer to building that community heirloom farm vision.&quot;
                </blockquote>
              </div>

              <div className="pt-2 flex items-center gap-4 text-xs font-bold text-slate-300">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>100% Tax-Deductible</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-sky-400" />
                  <span>Secure 256-Bit SSL</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            3. STORYBOOK PARALLELS: FROM BOOK 1 CLIMAX TO REAL COMMUNITY IMPACT
           ========================================================================= */}
        <section className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-black uppercase tracking-wider text-sky-300 bg-[#0F3D6E] px-3.5 py-1.5 rounded-full border border-sky-400/30">
              Direct Storybook Translation
            </span>
            <h3 className="mt-3 text-3xl sm:text-4xl font-heading font-black text-white">
              How Book 1 Inspires Real Community Impact
            </h3>
            <p className="mt-2 text-sm sm:text-base text-slate-300 font-medium">
              See how every scene from the animated cartoon corresponds to real-world community programs funded by your gift.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {storybookParallels.map((item) => (
              <div key={item.title} className="rounded-3xl bg-[#0D131C] border border-white/15 overflow-hidden shadow-lg hover:border-sky-400/40 transition flex flex-col justify-between">
                <div className="relative aspect-[16/10] overflow-hidden bg-black">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="400px"
                    className="object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-[#0F3D6E] text-[#FACC15] text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow border border-sky-400/30">
                    {item.tag}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-heading font-black text-lg text-white leading-snug">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs text-slate-400 leading-relaxed italic">
                      "{item.cartoonDetail}"
                    </p>
                    <div className="mt-3 pt-3 border-t border-white/10">
                      <div className="text-[11px] font-black uppercase tracking-wider text-emerald-400 mb-1">
                        Real-World 501(c)(3) Impact:
                      </div>
                      <p className="text-xs text-slate-200 leading-relaxed font-medium">
                        {item.realLifeImpact}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold text-sky-400">
                    <span>Funded by Public Donors</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================================
            4. WHERE EVERY DOLLAR GOES: TRANSPARENT FINANCIAL LEDGER
           ========================================================================= */}
        <section className="mb-20 rounded-3xl bg-[#0D131C] p-6 sm:p-10 border border-sky-400/25 shadow-xl max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="text-2xl sm:text-3xl font-heading font-black text-white">
              How Your Tax-Deductible Gift Builds Real Community Farms
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 font-medium">
              100% of public contributions directly purchase seeds, living compost, and community garden plots.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-[#06080A] border border-white/15">
              <span className="text-2xl font-black font-heading text-[#FACC15] block">$25</span>
              <span className="text-xs font-black uppercase text-white block mt-1">5 Community Seed Kits</span>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">Supplies 5 families or students with personal windowsill seed discs and planting guides.</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#06080A] border border-white/15">
              <span className="text-2xl font-black font-heading text-emerald-400 block">$50</span>
              <span className="text-xs font-black uppercase text-white block mt-1">Heirloom Soil &amp; Seeds</span>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">Provides 12 heirloom seed varieties and 40 lbs of nutrient-dense organic soil.</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#06080A] border border-white/15">
              <span className="text-2xl font-black font-heading text-sky-400 block">$100</span>
              <span className="text-xs font-black uppercase text-white block mt-1">Library &amp; Book Gift</span>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">Sponsors a community reading session and donates 10 hardcover picture books to families.</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#06080A] border border-white/15">
              <span className="text-2xl font-black font-heading text-rose-400 block">$250</span>
              <span className="text-xs font-black uppercase text-white block mt-1">Full Raised Farm Bed</span>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">Funds construction of a full cedar garden plot, compost, and pollinator plants for community farm education.</p>
            </div>
          </div>
        </section>

        {/* =========================================================================
            5. MASTER GIVING MODULE (Interactive Tiers & Frequency Selector)
           ========================================================================= */}
        <section className="mb-20">
          <DonationImpactModule />
        </section>

        {/* =========================================================================
            6. VIDEO CONNECTION SPOTLIGHT: WATCH THE BOOK 1 CARTOON FINALE
           ========================================================================= */}
        <section className="mb-20 rounded-4xl bg-gradient-to-br from-[#08241A] via-[#0D3829] to-[#112017] text-white p-8 sm:p-12 lg:p-14 border border-emerald-500/20 shadow-2xl">
          <div className="max-w-4xl mx-auto text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DDA15E] text-slate-950 text-xs font-black uppercase tracking-wider mb-4 shadow-sm">
              <Film className="w-4 h-4 text-slate-950" />
              <span>Official Animated Cartoon • The Giving Scene</span>
            </div>

            <h3 className="text-3xl sm:text-4xl font-heading font-black tracking-tight text-white">
              Watch The Book 1 Climax: How Community Giving Built The Farm
            </h3>

            <p className="mt-3 text-base sm:text-lg text-emerald-100/90 leading-relaxed max-w-2xl mx-auto font-medium">
              Watch the exact animated cartoon scene from <em>The Adventures of FarmerCindy</em> (seconds 25–37) where the neighborhood gathers to present Cindy with farm donations—proving that teamwork and generosity make anything possible.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <KidSafeVideoPlayer initialVideoId="cindy-cartoon-1" standalone={true} />
          </div>
        </section>

        {/* =========================================================================
            7. AUTHENTIC BLACK AGRARIAN HERITAGE & SCHOOL GARDENS SHOWCASE
           ========================================================================= */}
        <section className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-black uppercase tracking-wider text-sky-300 bg-[#0F3D6E] px-3.5 py-1.5 rounded-full border border-sky-400/30">
              Grassroots Stewardship
            </span>
            <h3 className="mt-3 text-3xl sm:text-4xl font-heading font-black text-white">
              How Your Donations Grow in Real Communities
            </h3>
            <p className="mt-2 text-sm sm:text-base text-slate-300 font-medium">
              From community garden plots to youth workshops, every dollar directly empowers young growers and supports our farm vision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Story 1: Elementary School Garden Plots */}
            <div className="rounded-4xl bg-[#0D131C] border border-white/15 overflow-hidden shadow-xl flex flex-col justify-between group">
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <Image
                  src="/images/generated/black_children_school_garden.jpg"
                  alt="Children planting organic strawberry seedlings in raised bed"
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-[#0F3D6E] text-[#FACC15] text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow border border-sky-400/30">
                  Community Raised Beds
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <h4 className="font-heading font-black text-xl text-white">
                  Teaching Young Growers Where Real Food Comes From
                </h4>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
                  Your $50 and $100 donations directly supply families and youth programs with organic heirloom seeds, rich potting compost, and picture books so young minds experience the joy of harvesting real food.
                </p>
                <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-emerald-400">
                  <span>Sponsored by Donor Seed Funds</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
              </div>
            </div>

            {/* Story 2: Urban Agriculture & Family Food Security */}
            <div className="rounded-4xl bg-[#0D131C] border border-white/15 overflow-hidden shadow-xl flex flex-col justify-between group">
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <Image
                  src="/images/generated/black_farmers_community_sunrise.jpg"
                  alt="Community farmers tending raised beds of strawberries and kale at sunrise"
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-[#0F3D6E] text-[#FACC15] text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow border border-sky-400/30">
                  Urban Farming Heritage
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <h4 className="font-heading font-black text-xl text-white">
                  Empowering Agrarian Leadership &amp; Fresh Nutrition
                </h4>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
                  FarmerCindy, Inc. honors historical agrarian roots by ensuring children and families see themselves proudly represented as farmers, scientists, and environmental leaders growing nutritious produce.
                </p>
                <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-emerald-400">
                  <span>Cultivating Future Agricultural Stewards</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            8. 501(c)(3) INSTITUTIONAL TRUST & LEGAL ASSURANCE NOTICE
           ========================================================================= */}
        <section className="p-8 sm:p-10 rounded-4xl bg-[#0D131C] border border-sky-400/25 max-w-4xl mx-auto shadow-lg text-center leading-relaxed text-slate-300">
          <div className="w-14 h-14 rounded-2xl bg-[#0F3D6E] text-emerald-400 flex items-center justify-center mx-auto mb-4 border border-sky-400/30">
            <ShieldCheck className="w-8 h-8 text-emerald-400" />
          </div>

          <h4 className="font-heading font-black text-xl text-white mb-2">
            IRS 501(c)(3) Non-Profit Public Charity Guarantee
          </h4>

          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium">
            FarmerCindy, Inc. is an official non-profit public charity organized under Section 501(c)(3) of the U.S. Internal Revenue Code. All charitable contributions, book donations, and recurring gifts are tax-deductible to the fullest extent permitted by law.
          </p>

          <div className="mt-6 pt-6 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-bold text-slate-600">
            <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200">
              <div className="text-[#0D3829] font-black uppercase">Instant Tax Receipts</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Automated IRS acknowledgment letter sent upon contribution</div>
            </div>
            <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
              <div className="text-[#0D3829] font-black uppercase">GuideStar Transparency</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Committed to highest non-profit financial transparency</div>
            </div>
            <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200">
              <div className="text-[#0D3829] font-black uppercase">Employer Match Ready</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Eligible for corporate matching via Benevity &amp; CyberGrants</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
