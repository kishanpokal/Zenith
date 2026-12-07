"use client";

import React, { useState } from "react";
import { Project } from "@/data/projects";
import { Play, Clock, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  index?: number;
  onSelect: (project: Project) => void;
  aspectRatioOverride?: "16:9" | "9:16" | "auto";
}

export function ProjectCard({
  project,
  index = 0,
  onSelect,
  aspectRatioOverride = "auto",
}: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imgSrc, setImgSrc] = useState(
    project.thumbnail ||
      (project.youtubeId
        ? `https://i.ytimg.com/vi/${project.youtubeId}/maxresdefault.jpg`
        : "")
  );
  const [hasFallback, setHasFallback] = useState(false);

  const isVertical =
    aspectRatioOverride === "auto"
      ? project.aspectRatio === "9:16"
      : aspectRatioOverride === "9:16";

  const indexStr = String(index + 1).padStart(2, "0");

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
      className="group relative flex flex-col justify-between overflow-hidden rounded-[10px] bg-[#1B2420] border border-[#2A3832] hover:border-[#1B5E47] transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#00E5A0] cursor-pointer select-none"
      aria-label={`View project: ${project.title}`}
      data-cursor="play"
    >
      <div
        className={cn(
          "relative w-full overflow-hidden bg-[#090D0B]",
          isVertical ? "aspect-[9/16]" : "aspect-video"
        )}
      >
        <img
          src={imgSrc}
          alt={project.title}
          loading="lazy"
          onError={handleImageError}
          onLoad={handleImageLoad}
          className="w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#090D0B]/65 via-transparent to-[#090D0B]/30 pointer-events-none" />

        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 text-[10px] font-mono bg-[#090D0B]/85 backdrop-blur-sm px-2 py-0.5 rounded-[4px] border border-[#2A3832] text-[#F5F7F6]">
          <Clock className="w-2.5 h-2.5 text-[#00E5A0]" />
          <span>
            {project.duration || "02:14"} / {project.aspectRatio === "9:16" ? "9:16" : "4K"}
          </span>
        </div>

        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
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
      </div>

      <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 bg-[#1B2420] border-t border-[#1F2A25]">
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-[#9BAAA2] mb-2">
            <span className="text-[#00E5A0]">
              {indexStr} / {project.category}
            </span>
            {project.clientContext && (
              <span className="text-[#9BAAA2] truncate max-w-[150px]">
                {project.clientContext}
              </span>
            )}
          </div>

          <h3 className="type-card-title text-[#F5F7F6] group-hover:text-[#00E5A0] transition-colors line-clamp-2">
            {project.title}
          </h3>
        </div>

        <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#1F2A25] type-timecode text-[#9BAAA2]">
          <span className="text-[#63F5C2] truncate text-[10px]">
            {project.pacingStyle ? project.pacingStyle.split("/")[0] : "SURGICAL CUTS"}
          </span>
          <span className="flex items-center gap-1 text-[#CBD6D0] group-hover:text-[#00E5A0] transition-colors text-[10px] shrink-0">
            <span>WATCH</span>
            <ArrowUpRight className="w-3 h-3 text-[#00E5A0]" />
          </span>
        </div>
      </div>
    </div>
  );
}
