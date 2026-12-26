"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ShieldCheck, Film, Volume2, VolumeX, Heart, ArrowRight } from "lucide-react";
import { FarmerCindyBrand } from "@/components/FarmerCindyBrand";

export interface VideoItem {
  id: "cindy-cartoon-1" | "cindy-cartoon-2";
  bookNumber: string;
  titlePrefix: string;
  episodeTag: string;
  duration: string;
  nativeVideo: string;
  thumbnail: string;
  descriptionSuffix: string;
  curriculumBadge: string;
}

export const cartoonVideos: VideoItem[] = [
  {
    id: "cindy-cartoon-1",
    bookNumber: "Book 1 Cartoon",
    titlePrefix: "Book 1: Finding the Farm & The Giving Climax",
    episodeTag: "Official Cartoon #1 • Narrated Edition",
    duration: "0:49",
    nativeVideo: "/videos/farmer_cindy_cartoon_1.mp4",
    thumbnail: "/images/cartoon_thumb_1.jpg",
    descriptionSuffix:
      "'s official Book 1 cartoon! Watch Cindy discover fertile earth, culminating in the heartwarming finale where the neighborhood rallies together with seeds, tools, and support.",
    curriculumBadge: "Book 1 Climax: Community Giving",
  },
  {
    id: "cindy-cartoon-2",
    bookNumber: "Book 2 Cartoon",
    titlePrefix: "Book 2: What's Happening to Our Farming Community?",
    episodeTag: "Official Cartoon #2 • Author Voice",
    duration: "0:37",
    nativeVideo: "/videos/farmer_cindy_cartoon_2.mp4",
    thumbnail: "/images/cartoon_thumb_2.jpg",
    descriptionSuffix:
      "'s official Book 2 cartoon voiced by Cindy herself! A wholesome story showing what happens when neighbors and families join hands to protect green spaces and cultivate heirloom gardens.",
    curriculumBadge: "Book 2: Community Farming",
  },
];

interface CartoonCardProps {
  video: VideoItem;
  isUnmuted: boolean;
  onRequestUnmute: (id: string) => void;
  onMute: (id: string) => void;
}

function CartoonPlayerCard({
  video,
  isUnmuted,
  onRequestUnmute,
  onMute,
}: CartoonCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Sync muted state from parent so only 1 cartoon plays audio at a time
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = !isUnmuted;
    }
  }, [isUnmuted]);

  // Viewport-aware autoplay: starts muted automatically when scrolled into view, pauses when scrolled away
  useEffect(() => {
    const container = cardRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = videoRef.current;
          if (!el) return;
          if (entry.isIntersecting) {
            el.muted = !isUnmuted;
            el.play().catch(() => {
              el.muted = true;
              el.play().catch(() => {});
            });
          } else if (!el.paused) {
            el.pause();
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [isUnmuted]);

  const handleToggleSound = () => {
    if (isUnmuted) {
      onMute(video.id);
    } else {
      if (videoRef.current) {
        videoRef.current.muted = false;
        videoRef.current.play().catch(() => {});
      }
      onRequestUnmute(video.id);
    }
  };

  return (
    <div
      ref={cardRef}
      className="rounded-4xl bg-[#0B1017] p-4 sm:p-6 border-2 border-sky-400/30 shadow-2xl flex flex-col justify-between"
    >
      <div>
        {/* Card Header Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-[#1E5AA8] text-white border border-sky-300/40 shadow">
            <Film className="w-3.5 h-3.5 text-[#FACC15]" />
            <span>{video.bookNumber}</span>
          </span>
          <span className="px-3 py-1 rounded-full text-[11px] font-black bg-emerald-600/90 text-white shadow">
            {video.curriculumBadge}
          </span>
        </div>

        {/* Auto-Playing Video Screen */}
        <div className="relative aspect-video rounded-3xl overflow-hidden bg-black border-2 border-sky-400/25 shadow-xl flex items-center justify-center">
          <video
            ref={videoRef}
            src={video.nativeVideo}
            poster={video.thumbnail}
            controls
            muted={!isUnmuted}
            loop
            playsInline
            preload="none"
            className="w-full h-full object-contain bg-black"
          />

          {/* Top-Right Mute/Unmute Toggle */}
          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={isUnmuted ? "Mute video audio" : "Unmute video audio"}
            className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/80 hover:bg-black text-white backdrop-blur border border-white/25 transition shadow-lg"
          >
            {isUnmuted ? (
              <Volume2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#FACC15]" />
            )}
          </button>

          {/* Crisp Golden Sound CTA When Playing Muted */}
          {!isUnmuted && (
            <button
              type="button"
              onClick={handleToggleSound}
              className="absolute bottom-14 left-3 z-20 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FACC15] hover:bg-yellow-300 text-black font-black text-[11px] uppercase tracking-wider shadow-xl border-2 border-white transition"
            >
              <VolumeX className="w-3.5 h-3.5 fill-black" />
              <span>Tap for Sound</span>
            </button>
          )}
        </div>

        {/* Title & Description */}
        <div className="mt-4 text-left">
          <h3 className="text-base sm:text-lg font-heading font-black text-white leading-snug">
            {video.titlePrefix}
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <FarmerCindyBrand iconSize="xs" className="text-sm sm:text-base mr-0.5" />
            {video.descriptionSuffix}
          </p>
        </div>
      </div>

      {/* Bottom Controls & Child Safety Bar */}
      <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
        <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Ad-Free &amp; Kid-Safe</span>
        </div>
        <div className="flex items-center gap-2 font-bold text-slate-400">
          <span>{video.duration}</span>
          <span>•</span>
          <span className="text-sky-400 font-black">{video.episodeTag}</span>
        </div>
      </div>
    </div>
  );
}

interface ReelItem {
  id: string;
  bookNumber: string;
  title: string;
  nativeVideo: string;
  poster: string;
  badge: string;
  forceMuted: boolean;
  ctaHref: string;
  ctaLabel: string;
}

const animatedReels: ReelItem[] = [
  {
    id: "book1-animated-reel",
    bookNumber: "Book 1 • 9:16 Story Reel",
    title: "FarmerCindy Finds a Farm (Animated Preview)",
    nativeVideo: "/videos/book1_animated_reel.mp4",
    poster: "/images/book1_publisher_front.jpg",
    badge: "Silent Visual Preview",
    forceMuted: true,
    ctaHref: "/books#B0HL5F734J",
    ctaLabel: "View Book 1",
  },
  {
    id: "book2-animated-reel",
    bookNumber: "Book 2 • 9:16 Story Reel",
    title: "What's Happening to Our Farming Community? (Animated Preview)",
    nativeVideo: "/videos/book2_animated_reel.mp4",
    poster: "/images/book2_publisher_front.jpg",
    badge: "Narrated Story Reel",
    forceMuted: false,
    ctaHref: "/books#B0HL53WTS8",
    ctaLabel: "View Book 2",
  },
];

function AnimatedReelCard({
  reel,
  isUnmuted,
  onRequestUnmute,
  onMute,
}: {
  reel: ReelItem;
  isUnmuted: boolean;
  onRequestUnmute: (id: string) => void;
  onMute: (id: string) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const effectiveUnmuted = !reel.forceMuted && isUnmuted;

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = !effectiveUnmuted;
    }
  }, [effectiveUnmuted]);

  useEffect(() => {
    const container = cardRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = videoRef.current;
          if (!el) return;
          if (entry.isIntersecting) {
            el.muted = !effectiveUnmuted;
            el.play().catch(() => {
              el.muted = true;
              el.play().catch(() => {});
            });
          } else if (!el.paused) {
            el.pause();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [effectiveUnmuted]);

  const handleToggleSound = () => {
    if (reel.forceMuted) return;
    if (effectiveUnmuted) {
      onMute(reel.id);
    } else {
      if (videoRef.current) {
        videoRef.current.muted = false;
        videoRef.current.play().catch(() => {});
      }
      onRequestUnmute(reel.id);
    }
  };

  return (
    <div
      ref={cardRef}
      className="rounded-4xl bg-[#0B1017] p-4 sm:p-5 border-2 border-emerald-400/30 shadow-2xl flex flex-col justify-between"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-[#0F3D6E] text-[#FACC15] border border-sky-400/30">
            <Film className="w-3.5 h-3.5" />
            <span>{reel.bookNumber}</span>
          </span>
          <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-600/90 text-white">
            {reel.badge}
          </span>
        </div>

        <div className="relative aspect-[9/16] w-full max-w-[320px] mx-auto rounded-3xl overflow-hidden bg-black border-2 border-sky-400/25 shadow-xl">
          <video
            ref={videoRef}
            src={reel.nativeVideo}
            poster={reel.poster}
            muted={!effectiveUnmuted}
            loop
            playsInline
            preload="none"
            className="w-full h-full object-cover"
          />

          {!reel.forceMuted && (
            <>
              <button
                type="button"
                onClick={handleToggleSound}
                aria-label={effectiveUnmuted ? "Mute reel audio" : "Unmute reel audio"}
                className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/80 hover:bg-black text-white backdrop-blur border border-white/25 transition shadow-lg"
              >
                {effectiveUnmuted ? (
                  <Volume2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <VolumeX className="w-4 h-4 text-[#FACC15]" />
                )}
              </button>

              {!effectiveUnmuted && (
                <button
                  type="button"
                  onClick={handleToggleSound}
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FACC15] hover:bg-yellow-300 text-black font-black text-[11px] uppercase tracking-wider shadow-xl border-2 border-white transition whitespace-nowrap"
                >
                  <VolumeX className="w-3.5 h-3.5 fill-black" />
                  <span>Tap for Sound</span>
                </button>
              )}
            </>
          )}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
        <span className="text-xs font-extrabold text-white leading-snug text-left">
          {reel.title}
        </span>
        <Link
          href={reel.ctaHref}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-black text-black bg-[#FACC15] hover:bg-yellow-300 transition shrink-0"
        >
          <span>{reel.ctaLabel}</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}

interface KidSafeVideoPlayerProps {
  initialVideoId?: "cindy-cartoon-1" | "cindy-cartoon-2";
  standalone?: boolean;
}

export function KidSafeVideoPlayer({
  initialVideoId = "cindy-cartoon-1",
  standalone = false,
}: KidSafeVideoPlayerProps) {
  const [unmutedVideoId, setUnmutedVideoId] = useState<string | null>(null);

  const videosToRender = standalone
    ? cartoonVideos.filter((v) => v.id === initialVideoId)
    : cartoonVideos;

  return (
    <div className={`w-full mx-auto my-6 ${standalone ? "max-w-4xl" : "max-w-7xl"}`}>
      <div
        className={
          standalone
            ? "grid grid-cols-1 gap-6"
            : "grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8"
        }
      >
        {videosToRender.map((video) => (
          <CartoonPlayerCard
            key={video.id}
            video={video}
            isUnmuted={unmutedVideoId === video.id}
            onRequestUnmute={(id) => setUnmutedVideoId(id)}
            onMute={(id) => {
              if (unmutedVideoId === id) setUnmutedVideoId(null);
            }}
          />
        ))}
      </div>

      {/* 2026 Dual-Format 9:16 Portrait Animated Story Reels (Zero Pillarboxing) */}
      {!standalone && (
        <div className="mt-10">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider text-emerald-300 bg-[#0B2218] border border-emerald-400/35 mb-2">
              <Film className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>New 2026 Animated Book Previews</span>
            </span>
            <h3 className="text-2xl sm:text-3xl font-heading font-black text-white">
              Inside Book 1 &amp; Book 2 Animated Reels
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
            {animatedReels.map((reel) => (
              <AnimatedReelCard
                key={reel.id}
                reel={reel}
                isUnmuted={unmutedVideoId === reel.id}
                onRequestUnmute={(id) => setUnmutedVideoId(id)}
                onMute={(id) => {
                  if (unmutedVideoId === id) setUnmutedVideoId(null);
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Direct Giving Bridge */}
      <div className="mt-8 p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-[#0F2C4C] via-[#133B66] to-[#0A1E36] text-white flex flex-col sm:flex-row items-center justify-between gap-4 border border-sky-400/30 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F43F5E] text-white flex items-center justify-center shrink-0 shadow">
            <Heart className="w-5 h-5 fill-white" />
          </div>
          <div className="text-left">
            <span className="text-xs font-black uppercase tracking-wider text-[#FACC15] block">
              The Community Mission in Real Life
            </span>
            <p className="text-xs sm:text-sm text-sky-100 font-medium mt-0.5">
              Just like neighbors in the cartoon rallied to support the farm, your tax-deductible gift directly funds{" "}
              <FarmerCindyBrand iconSize="xs" className="text-sm mx-0.5" />
              &apos;s heirloom community farm vision!
            </p>
          </div>
        </div>
        <Link
          href="/donate"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider text-black bg-[#FACC15] hover:bg-yellow-300 shadow transition shrink-0"
        >
          <span>Support the Farm</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
