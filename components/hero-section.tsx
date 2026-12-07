"use client";

import React, { useRef } from "react";
import { siteConfig } from "@/data/site-config";
import { extractYouTubeId } from "@/data/projects";
import { Play, ArrowDown } from "lucide-react";
import { SplitTextReveal } from "@/components/animations/scroll-reveal";
import { CustomVideoStage } from "@/components/cinema-player/custom-video-stage";
import { cn } from "@/lib/utils";

interface HeroSectionProps {
  onOpenShowreelModal?: () => void;
  featuredThumbnail?: string;
  featuredTitle?: string;
  videoUrl?: string;
  headline?: string;
  headlineHighlight?: string;
  subheadline?: string;
  aspectRatio?: "9:16" | "16:9";
  isOverlayOpen?: boolean;
}

export function HeroSection({
  onOpenShowreelModal,
  featuredThumbnail,
  featuredTitle = "Motion-1",
  videoUrl,
  headline = "WE EDIT FOR",
  headlineHighlight = "RETENTION.",
  subheadline = "Zenith Video Editing crafts high-impact post-production for creators and brands. Fast pacing, clean sound design, and motion graphics that keep viewers watching.",
  aspectRatio = "9:16",
  isOverlayOpen = false,
}: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);

  const activeVideoUrl =
    videoUrl || siteConfig.brand.heroReelVideoUrl || "https://youtube.com/shorts/ASX9EFdHez0";
  const youtubeId = extractYouTubeId(activeVideoUrl) || "ASX9EFdHez0";
  const isDirectMp4 =
    activeVideoUrl && (activeVideoUrl.endsWith(".mp4") || activeVideoUrl.includes(".mp4?"));
  const isVertical = aspectRatio === "9:16";

  const scrollToWork = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.getElementById("work");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      className="relative flex flex-col justify-center overflow-hidden bg-[#090D0B] pt-24 lg:pt-28 pb-14 sm:pb-20 min-h-[calc(100dvh-2rem)] border-b border-[#1F2A25]"
      id="top"
      aria-label="Zenith Video Editing Studio Hero"
    >
      {/* Whisper-quiet Architectural Grid */}
      <div className="absolute inset-0 bg-editorial-grid pointer-events-none opacity-45" />

      <div className="relative z-10 w-full container-editorial my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 lg:items-center">
          {/* Left Column: Editorial Headline & CTAs */}
          <div
            className={cn(
              isVertical ? "lg:col-span-7" : "lg:col-span-5",
              "flex flex-col justify-center min-w-0"
            )}
          >
            {/* Studio Eyebrow & Subtle REC Indicator */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-[5px] bg-[#151C19] border border-[#1F2A25] mb-5 sm:mb-6 self-start">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C96860] animate-pulse-record" />
                <span className="font-mono text-[10px] tracking-[0.16em] text-[#C96860] font-bold">
                  REC
                </span>
              </span>
              <span className="text-[#2A3832]">|</span>
              <span className="type-timecode text-[#CBD6D0] text-[10px] sm:text-[11px]">
                ZENITH VIDEO EDITING STUDIO
              </span>
              <span className="hidden sm:inline text-[#2A3832]">·</span>
              <span className="hidden sm:inline font-mono text-[10px] tracking-[0.12em] text-[#9BAAA2]">
                24 FPS
              </span>
            </div>

            {/* Oversized Editorial Serif Headline */}
            <h1
              className="type-hero text-[#F5F7F6] select-none break-words"
              aria-label={`Zenith Video Editing — ${headline} ${headlineHighlight}`}
            >
              <span className="sr-only">Zenith Video Editing — </span>
              <SplitTextReveal
                lines={[headline, headlineHighlight]}
                lineClassNames={[
                  "text-[#F5F7F6] font-display font-medium tracking-[-0.025em]",
                  "text-[#00E5A0] font-display italic font-medium tracking-[-0.02em]",
                ]}
                delay={0.05}
                stagger={0.08}
                immediate
              />
            </h1>

            <p className="mt-4 sm:mt-6 type-body text-[#CBD6D0] max-w-lg">
              {subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenShowreelModal}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-[5px] bg-[#00E5A0] hover:bg-[#63F5C2] active:bg-[#00B880] text-[#090D0B] font-sans font-semibold text-xs sm:text-[13px] tracking-[0.08em] uppercase transition-colors duration-200 min-h-[46px]"
                data-cursor="play"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{isVertical ? "Watch Featured Reel" : "Watch Showreel"}</span>
              </button>

              <a
                href="#work"
                onClick={scrollToWork}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-[5px] border border-[#2A3832] hover:border-[#1B5E47] bg-[#1B2420] hover:bg-[#222D28] text-[#F5F7F6] font-sans font-medium text-xs sm:text-[13px] tracking-[0.08em] uppercase transition-colors duration-200 min-h-[46px]"
              >
                <span>Selected Work</span>
                <ArrowDown className="w-3.5 h-3.5 text-[#00E5A0]" />
              </a>
            </div>

            {/* Technical Studio Specifications Row */}
            <div className="mt-7 sm:mt-10 pt-5 border-t border-[#1F2A25] flex flex-wrap items-center gap-x-4 gap-y-2 type-timecode text-[#9BAAA2]">
              <span className="flex items-center gap-2 text-[#CBD6D0]">
                <span className="w-1 h-1 rounded-full bg-[#00E5A0]" />
                <span>FAST PACING</span>
              </span>
              <span className="text-[#2A3832]">/</span>
              <span className="flex items-center gap-2 text-[#CBD6D0]">
                <span className="w-1 h-1 rounded-full bg-[#00E5A0]" />
                <span>PRO SOUND</span>
              </span>
              <span className="text-[#2A3832]">/</span>
              <span className="flex items-center gap-2 text-[#CBD6D0]">
                <span className="w-1 h-1 rounded-full bg-[#00E5A0]" />
                <span>CLEAN COLOR</span>
              </span>
              <span className="text-[#2A3832]">/</span>
              <span className="text-[#00E5A0]">
                <span>4K QUALITY</span>
              </span>
            </div>
          </div>

          {/* Right Column: Cinematic Screening Stage */}
          <div
            className={cn(
              isVertical ? "lg:col-span-5" : "lg:col-span-7",
              "flex flex-col items-center justify-center relative w-full mt-2 lg:mt-0"
            )}
          >
            <div
              className={cn(
                "w-full mx-auto relative",
                isVertical ? "max-w-[315px] sm:max-w-[340px] xl:max-w-[360px]" : "max-w-2xl"
              )}
            >
              <CustomVideoStage
                youtubeId={youtubeId}
                videoSrc={isDirectMp4 ? activeVideoUrl : undefined}
                thumbnail={featuredThumbnail || "/images/projects/project-1.svg"}
                title={featuredTitle}
                aspectRatio={aspectRatio}
                hideIframe={isOverlayOpen}
                mode="hero"
                onExpand={onOpenShowreelModal}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
