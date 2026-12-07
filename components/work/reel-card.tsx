"use client";

import React, { useState } from "react";
import { Project } from "@/data/projects";
import { Play, ArrowUpRight, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReelCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  aspectOverride?: "9:16" | "16:9" | "auto";
  featured?: boolean;
  className?: string;
  audioMonitorEnabled?: boolean;
  index?: number;
}

export function ReelCard({
  project,
  onSelect,
  aspectOverride = "auto",
  className,
  index = 0,
}: ReelCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imgSrc, setImgSrc] = useState(
    project.thumbnail ||
      (project.youtubeId
        ? `https://i.ytimg.com/vi/${project.youtubeId}/maxresdefault.jpg`
        : "")
  );
  const [hasFallback, setHasFallback] = useState(false);

  const isVertical =
    aspectOverride === "auto"
      ? project.aspectRatio === "9:16"
      : aspectOverride === "9:16";

  const handleImageError = () => {
    if (project.youtubeId && !hasFallback) {
      setHasFallback(true);
      setImgSrc(`https://i.ytimg.com/vi/${project.youtubeId}/hqdefault.jpg`);
    }
  };

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.naturalWidth <= 120 && project.youtubeId && !hasFallback) {
      setHasFallback(true);
      setImgSrc(`https://i.ytimg.com/vi/${project.youtubeId}/hqdefault.jpg`);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project);
        }
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-[10px] bg-[#1B2420] border border-[#2A3832] hover:border-[#1B5E47] transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#00E5A0] cursor-pointer select-none",
        isVertical ? "aspect-[9/16] w-full max-w-[320px] sm:max-w-[340px] mx-auto" : "aspect-[16/9] w-full",
        className
      )}
      aria-label={`View ${project.title}`}
      data-cursor="play"
    >
      {/* THUMBNAIL — Authentic Color, Zero Gold Tint */}
      <div className="absolute inset-0 z-0 bg-[#090D0B] overflow-hidden">
        <img
          src={imgSrc}
          alt={project.title}
          loading="lazy"
          onError={handleImageError}
          onLoad={handleImageLoad}
          className="w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090D0B] via-[#090D0B]/25 to-[#090D0B]/65 pointer-events-none" />
      </div>

      {/* TOP ARCHIVE METADATA BAR */}
      <div className="relative z-10 p-3.5 sm:p-4 flex items-center justify-between border-b border-[#1F2A25] bg-[#090D0B]/65 backdrop-blur-sm">
        <div className="flex items-center gap-1.5 font-mono text-[10px]">
          <span className="text-[#00E5A0] font-bold">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-[#2A3832]">/</span>
          <span className="text-[#00E5A0] uppercase tracking-[0.1em] truncate max-w-[140px]">
            {project.category}
          </span>
        </div>

        <div className="flex items-center gap-2 font-mono text-[10px] text-[#CBD6D0]">
          <span className="px-1.5 py-0.5 rounded-[4px] bg-[#151C19] border border-[#2A3832]">
            {project.aspectRatio}
          </span>
          {project.duration && (
            <span className="flex items-center gap-1 text-[#9BAAA2]">
              <Clock className="w-2.5 h-2.5 text-[#00E5A0]" />
              <span>{project.duration}</span>
            </span>
          )}
        </div>
      </div>

      {/* CENTER PLAY CONTROL */}
      <div className="relative z-10 my-auto flex items-center justify-center pointer-events-none">
        <div
          className={cn(
            "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 border",
            isHovered
              ? "bg-[#00E5A0] text-[#090D0B] border-[#00E5A0] scale-105"
              : "bg-[#090D0B]/70 text-[#F5F7F6] border-[#F5F7F6]/25 backdrop-blur-sm"
          )}
        >
          <Play
            className={cn(
              "w-4 h-4 fill-current ml-0.5",
              isHovered ? "text-[#090D0B]" : "text-[#00E5A0]"
            )}
          />
        </div>
      </div>

      {/* BOTTOM EDITORIAL CAPTION BAR */}
      <div className="relative z-10 p-4 sm:p-5 bg-gradient-to-t from-[#090D0B] via-[#090D0B]/95 to-transparent pt-10">
        {project.clientContext && (
          <div className="type-timecode text-[#9BAAA2] mb-1 line-clamp-1">
            {project.clientContext}
          </div>
        )}
        <h4 className="font-display text-xl sm:text-2xl font-medium text-[#F5F7F6] group-hover:text-[#00E5A0] transition-colors duration-200 tracking-[-0.015em] line-clamp-2 leading-tight">
          {project.title}
        </h4>
        <div className="flex items-center justify-between pt-2.5 mt-2.5 border-t border-[#1F2A25] type-timecode text-[#9BAAA2]">
          <span className="text-[#63F5C2]">
            {project.aspectRatio === "9:16" ? "VERTICAL REEL" : "CINEMATIC 16:9"}
          </span>
          <span className="flex items-center gap-1 text-[#CBD6D0] group-hover:text-[#00E5A0] transition-colors duration-200">
            <span>WATCH</span>
            <ArrowUpRight className="w-3 h-3 text-[#00E5A0]" />
          </span>
        </div>
      </div>
    </div>
  );
}
