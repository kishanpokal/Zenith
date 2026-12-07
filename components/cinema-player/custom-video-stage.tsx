"use client";

import React, { useState, useEffect, useRef } from "react";
import { Grid, Volume2, VolumeX, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface CustomVideoStageProps {
  youtubeId?: string;
  videoSrc?: string;
  thumbnail: string;
  title: string;
  aspectRatio: "9:16" | "16:9";
  timecode?: string;
  duration?: string;
  hideIframe?: boolean;
  mode?: "hero" | "lightbox";
  onExpand?: () => void;
  onChapterChange?: (chapterIndex: number) => void;
}

type LutMode = "kodak" | "teal-orange" | "s-log" | "mono";

const LUT_SEQUENCE: LutMode[] = ["kodak", "teal-orange", "s-log", "mono"];

const LUT_LABELS: Record<LutMode, string> = {
  kodak: "2383",
  "teal-orange": "CINE",
  "s-log": "LOG",
  mono: "B&W",
};

export function CustomVideoStage({
  youtubeId,
  videoSrc,
  thumbnail,
  title,
  aspectRatio,
  timecode: initialTimecode = "00:00:35:00",
  hideIframe = false,
  mode = "lightbox",
  onExpand,
}: CustomVideoStageProps) {
  const [lutMode, setLutMode] = useState<LutMode>("kodak");
  const [showSafeGuides, setShowSafeGuides] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [smpteFrame, setSmpteFrame] = useState(
    initialTimecode.slice(0, 11) || "00:00:00:00"
  );
  const [posterSrc, setPosterSrc] = useState(
    thumbnail ||
      (youtubeId
        ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`
        : "/images/projects/project-1.svg")
  );

  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isVertical = aspectRatio === "9:16";
  const isHeroPreview = mode === "hero";

  useEffect(() => {
    setPosterSrc(
      thumbnail ||
        (youtubeId
          ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`
          : "/images/projects/project-1.svg")
    );
  }, [thumbnail, youtubeId]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;
    const interval = setInterval(() => {
      frame = (frame + 6) % 1440;
      const ff = frame % 24;
      const ss = Math.floor(frame / 24) % 60;
      const mm = Math.floor(frame / (24 * 60));
      setSmpteFrame(
        `00:${String(mm).padStart(2, "0")}:${String(ss).padStart(
          2,
          "0"
        )}:${String(ff).padStart(2, "0")}`
      );
    }, 250);

    return () => clearInterval(interval);
  }, []);

  // Re-mute hero preview automatically whenever modal opens over it
  useEffect(() => {
    if (!isHeroPreview || !hideIframe) return;
    setIsMuted(true);
  }, [isHeroPreview, hideIframe]);

  const cycleLutMode = () => {
    const idx = LUT_SEQUENCE.indexOf(lutMode);
    setLutMode(LUT_SEQUENCE[(idx + 1) % LUT_SEQUENCE.length]);
  };

  const toggleHeroMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    if (iframeRef.current?.contentWindow) {
      try {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({
            event: "command",
            func: nextMuted ? "mute" : "unMute",
            args: "",
          }),
          "*"
        );
      } catch {
        // Ignore cross-origin command warning
      }
    }

    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const getLutFilter = () => {
    switch (lutMode) {
      case "s-log":
        return "grayscale(35%) contrast(80%) brightness(110%)";
      case "teal-orange":
        return "contrast(110%) saturate(120%) hue-rotate(-5deg)";
      case "mono":
        return "grayscale(100%) contrast(120%)";
      case "kodak":
      default:
        return "none";
    }
  };

  const youtubeSrc = youtubeId
    ? isHeroPreview
      ? `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${youtubeId}&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&disablekb=1&fs=0&enablejsapi=1`
      : `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&mute=0&controls=1&loop=1&playlist=${youtubeId}&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3`
    : "";

  return (
    <div
      className={cn(
        "relative w-full select-none isolate rounded-[10px] overflow-hidden bg-[#151C19] border border-[#2A3832]",
        isVertical
          ? "max-w-[320px] sm:max-w-[348px] xl:max-w-[368px] mx-auto"
          : "max-w-full"
      )}
    >
      {/* UNIFIED SINGLE-LINE TOP STUDIO MONITOR BEZEL */}
      <div className="w-full h-9 bg-[#151C19] border-b border-[#1F2A25] px-3 flex items-center justify-between gap-2 text-[10px] font-mono whitespace-nowrap">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C96860] animate-pulse-record shrink-0" />
          <span className="text-[#F5F7F6] tabular-nums tracking-[0.06em]">
            {smpteFrame}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={cycleLutMode}
            className="h-6 px-2 rounded-[4px] bg-[#1B2420] hover:bg-[#222D28] border border-[#2A3832] hover:border-[#1B5E47] flex items-center gap-1.5 transition-colors duration-200 whitespace-nowrap"
            title="Cycle studio LUT look"
          >
            <span className="text-[#9BAAA2] text-[9px]">LUT</span>
            <span className="text-[#00E5A0] font-bold text-[9px] tracking-[0.08em]">
              {LUT_LABELS[lutMode]}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setShowSafeGuides((prev) => !prev)}
            className={cn(
              "w-6 h-6 rounded-[4px] border flex items-center justify-center transition-colors duration-200 shrink-0",
              showSafeGuides
                ? "bg-[#00E5A0]/15 border-[#00E5A0] text-[#00E5A0]"
                : "bg-[#1B2420] border-[#2A3832] text-[#9BAAA2] hover:text-[#F5F7F6] hover:border-[#1B5E47]"
            )}
            title="Toggle Action Safe Guides"
            aria-label="Toggle action safe guides"
            aria-pressed={showSafeGuides}
          >
            <Grid className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* MAIN SCREENING CANVAS */}
      <div
        className={cn(
          "relative overflow-hidden bg-[#090D0B] w-full transform-gpu isolate group",
          isVertical ? "aspect-[9/16]" : "aspect-video",
          isHeroPreview && onExpand && "cursor-pointer"
        )}
        onClick={isHeroPreview && onExpand ? onExpand : undefined}
        data-cursor={isHeroPreview && onExpand ? "play" : undefined}
      >
        <div className="w-full h-full relative" style={{ filter: getLutFilter() }}>
          {/* Base Poster Image Layer */}
          <img
            src={posterSrc}
            alt={title}
            onError={() => {
              if (youtubeId)
                setPosterSrc(`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`);
            }}
            className="w-full h-full object-cover absolute inset-0"
          />

          {youtubeId ? (
            !hideIframe && (
              <iframe
                ref={iframeRef}
                src={youtubeSrc}
                title={title}
                className={cn(
                  "w-full h-full border-0 absolute inset-0 object-cover",
                  isHeroPreview && "pointer-events-none"
                )}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen={!isHeroPreview}
              />
            )
          ) : (
            <video
              ref={videoRef}
              src={videoSrc}
              poster={posterSrc}
              playsInline
              autoPlay
              muted={isHeroPreview ? isMuted : false}
              loop
              controls={!isHeroPreview}
              className="w-full h-full object-cover relative z-10"
            />
          )}
        </div>

        {/* Subtle Hero Edge Scrim & Clean Expand Affordance on Hover */}
        {isHeroPreview && (
          <>
            <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#090D0B]/55 to-transparent z-10" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#090D0B]/65 to-transparent z-10" />
          </>
        )}

        {/* SAFE ZONE GUIDES OVERLAY */}
        {showSafeGuides && (
          <div className="absolute inset-0 pointer-events-none border border-[#00E5A0]/50 m-3 sm:m-4 flex flex-col justify-between p-2 z-20">
            <div className="flex justify-between text-[8px] font-mono text-[#00E5A0]/85">
              <span>90% ACTION SAFE</span>
              <span>80% TITLE SAFE</span>
            </div>
            <div className="border border-dashed border-[#00E5A0]/30 m-2 flex-1 flex items-center justify-center">
              <span className="text-[#00E5A0]/55 font-mono text-xs">+</span>
            </div>
            <div className="text-[8px] font-mono text-[#00E5A0]/85 text-right">
              CENTERED
            </div>
          </div>
        )}
      </div>

      {/* BOTTOM SLIM MONITOR BAR */}
      <div className="w-full h-10 bg-[#151C19] border-t border-[#1F2A25] px-3.5 flex items-center justify-between gap-2 text-[10px] font-mono text-[#9BAAA2]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00E5A0] shrink-0" />
          <span className="text-[#F5F7F6] font-medium truncate uppercase text-[10px] tracking-[0.06em]">
            {title}
          </span>
        </div>

        {isHeroPreview ? (
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={toggleHeroMute}
              className={cn(
                "h-6 px-2 rounded-[4px] border flex items-center gap-1 text-[9px] transition-colors duration-200 whitespace-nowrap",
                isMuted
                  ? "bg-[#1B2420] border-[#2A3832] text-[#CBD6D0] hover:text-[#F5F7F6] hover:border-[#1B5E47]"
                  : "bg-[#00E5A0]/15 border-[#00E5A0] text-[#00E5A0]"
              )}
              title={isMuted ? "Unmute preview audio" : "Mute preview audio"}
              aria-label={isMuted ? "Unmute preview audio" : "Mute preview audio"}
            >
              {isMuted ? (
                <VolumeX className="w-3 h-3" />
              ) : (
                <Volume2 className="w-3 h-3" />
              )}
              <span className="hidden sm:inline">{isMuted ? "MUTED" : "LIVE"}</span>
            </button>

            {onExpand && (
              <button
                type="button"
                onClick={onExpand}
                className="h-6 px-2 rounded-[4px] bg-[#1B2420] hover:bg-[#00E5A0] border border-[#2A3832] hover:border-[#00E5A0] text-[#00E5A0] hover:text-[#090D0B] flex items-center gap-1 text-[9px] font-bold transition-colors duration-200 whitespace-nowrap"
                title="Open fullscreen screening player"
                aria-label="Open fullscreen screening player"
              >
                <Maximize2 className="w-2.5 h-2.5" />
                <span>EXPAND</span>
              </button>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[#00E5A0] tracking-wider text-[10px]">
              {isVertical ? "9:16 REEL" : "4K UHD"}
            </span>
            <span className="px-1.5 py-0.5 rounded-[4px] bg-[#1B2420] border border-[#1F2A25] text-[#CBD6D0] text-[9px] hidden sm:inline">
              {isVertical ? "4K 60FPS" : "PRORES"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
