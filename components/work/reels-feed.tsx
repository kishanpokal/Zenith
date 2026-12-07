"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Project } from "@/data/projects";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReelsFeedProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

function ReelPoster({ reel, hoverZoom = false }: { reel: Project; hoverZoom?: boolean }) {
  const [imgSrc, setImgSrc] = useState(
    reel.thumbnail ||
      (reel.youtubeId
        ? `https://i.ytimg.com/vi/${reel.youtubeId}/maxresdefault.jpg`
        : "")
  );
  const [hasFallback, setHasFallback] = useState(false);

  const handleError = () => {
    if (reel.youtubeId && !hasFallback) {
      setHasFallback(true);
      setImgSrc(`https://i.ytimg.com/vi/${reel.youtubeId}/hqdefault.jpg`);
    } else {
      setImgSrc("");
    }
  };

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.naturalWidth <= 120 && reel.youtubeId && !hasFallback) {
      setHasFallback(true);
      setImgSrc(`https://i.ytimg.com/vi/${reel.youtubeId}/hqdefault.jpg`);
    }
  };

  if (!imgSrc) {
    return (
      <div className="w-full h-full bg-[#181818] flex items-center justify-center p-6 text-center">
        <span className="font-display text-2xl text-[#888078] italic">{reel.title}</span>
      </div>
    );
  }

  return (
    <img
      src={imgSrc}
      alt={reel.title}
      loading="eager"
      decoding="async"
      onError={handleError}
      onLoad={handleLoad}
      className={cn(
        "w-full h-full object-cover",
        hoverZoom && "transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
      )}
    />
  );
}

export function ReelsFeed({ projects, onSelectProject }: ReelsFeedProps) {
  if (projects.length === 0) {
    return (
      <div className="py-20 text-center rounded-[10px] border border-[#303030] bg-[#181818] max-w-lg mx-auto p-8">
        <p className="text-[#888078] font-mono text-xs uppercase tracking-wider">
          No reels registered in this view.
        </p>
      </div>
    );
  }

  const reels =
    projects.filter((p) => p.aspectRatio === "9:16").length > 0
      ? projects.filter((p) => p.aspectRatio === "9:16")
      : projects;

  return (
    <div className="pt-2 pb-6 flex flex-col items-center w-full">
      {/* MOBILE EXPERIENCE (< md): HORIZONTAL TOUCH-SCROLL SNAP CAROUSEL */}
      <div className="w-full md:hidden">
        <div className="flex items-center justify-between mb-3 px-1">
          <span className="text-[10px] font-mono tracking-[0.14em] text-[#C49A5A] flex items-center gap-1.5">
            <span>← SWIPE REELS →</span>
          </span>
          <span className="type-timecode text-[#888078] text-[10px]">
            {reels.length} VERTICAL CUTS
          </span>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 px-4 -mx-4 pb-4 no-scrollbar touch-pan-x">
          {reels.map((reel, idx) => (
            <div
              key={reel.id}
              onClick={() => onSelectProject(reel)}
              className="w-[74vw] max-w-[275px] shrink-0 snap-center aspect-[9/16] rounded-[10px] overflow-hidden relative bg-[#181818] border border-[#303030] group cursor-pointer active:scale-[0.98] transition-transform select-none"
            >
              <ReelPoster reel={reel} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/20 to-[#090909]/60 pointer-events-none" />

              {/* Top Index & Format */}
              <div className="absolute top-3 inset-x-3 flex items-center justify-between type-timecode text-[#F5F0E8] z-10 pointer-events-none">
                <span className="bg-[#090909]/85 backdrop-blur-sm px-2 py-0.5 rounded-[4px] text-[10px] border border-[#303030] text-[#C49A5A] font-bold">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="bg-[#090909]/85 backdrop-blur-sm px-2 py-0.5 rounded-[4px] text-[10px] border border-[#303030] text-[#C1BBB2]">
                  9:16 · {reel.duration}
                </span>
              </div>

              {/* Center Play Control */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                <div className="w-12 h-12 rounded-full bg-[#090909]/70 border border-[#F5F0E8]/25 backdrop-blur-sm flex items-center justify-center text-[#C49A5A]">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </div>
              </div>

              {/* Bottom Editorial Caption */}
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-[#090909] via-[#090909]/95 to-transparent pt-8 z-10 pointer-events-none">
                <div className="text-[10px] font-mono text-[#C49A5A] uppercase tracking-[0.12em] mb-1">
                  {reel.category}
                </div>
                <h4 className="font-display text-xl font-medium text-[#F5F0E8] line-clamp-1 leading-tight">
                  {reel.title}
                </h4>
                <div className="text-xs font-sans text-[#C1BBB2] line-clamp-1 mt-0.5">
                  {reel.clientContext}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DESKTOP EXPERIENCE (>= md): CLEAN REELS GRID */}
      <div
        className={cn(
          "hidden md:grid gap-6 lg:gap-8 w-full",
          reels.length <= 3
            ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 max-w-4xl mx-auto"
            : "grid-cols-2 lg:grid-cols-4"
        )}
      >
        {reels.map((reel, idx) => (
          <motion.div
            key={reel.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            onClick={() => onSelectProject(reel)}
            className="aspect-[9/16] rounded-[10px] overflow-hidden relative bg-[#181818] border border-[#303030] hover:border-[#665238] group cursor-pointer transition-colors duration-300 select-none"
            data-cursor="play"
          >
            <ReelPoster reel={reel} hoverZoom />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/20 to-[#090909]/60 pointer-events-none" />

            {/* Top Index & Duration */}
            <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between type-timecode text-[#F5F0E8] z-10 pointer-events-none">
              <span className="bg-[#090909]/85 backdrop-blur-sm px-2 py-0.5 rounded-[4px] text-[10px] border border-[#303030] text-[#C49A5A] font-bold">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="bg-[#090909]/85 backdrop-blur-sm px-2 py-0.5 rounded-[4px] text-[10px] border border-[#303030] text-[#C1BBB2]">
                {reel.duration}
              </span>
            </div>

            {/* Center Play Control */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
              <div className="w-12 h-12 rounded-full bg-[#090909]/70 border border-[#F5F0E8]/25 backdrop-blur-sm flex items-center justify-center text-[#C49A5A] group-hover:bg-[#C49A5A] group-hover:text-[#090909] group-hover:border-[#C49A5A] transition-all duration-300">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </div>
            </div>

            {/* Bottom Metadata Info */}
            <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 bg-gradient-to-t from-[#090909] via-[#090909]/95 to-transparent pt-9 z-10 pointer-events-none">
              <div className="text-[10px] font-mono text-[#C49A5A] uppercase tracking-[0.12em] mb-1">
                {reel.category}
              </div>
              <h4 className="font-display text-xl sm:text-2xl font-medium text-[#F5F0E8] group-hover:text-[#C49A5A] transition-colors line-clamp-1 leading-tight">
                {reel.title}
              </h4>
              <div className="text-xs font-sans text-[#C1BBB2] line-clamp-1 mt-0.5">
                {reel.clientContext}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
