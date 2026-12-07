"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "@/data/projects";
import { ReelCard } from "@/components/work/reel-card";
import { Play, Music, ArrowUpRight, Sliders } from "lucide-react";
import { cn } from "@/lib/utils";

interface BentoGridProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
  selectedFilter: string;
  audioMonitorEnabled?: boolean;
  limit?: number;
  showViewAllCta?: boolean;
}

export function BentoGrid({
  projects,
  onSelectProject,
  selectedFilter,
  audioMonitorEnabled = false,
  limit,
  showViewAllCta = true,
}: BentoGridProps) {
  const [colorGradeMode, setColorGradeMode] = useState<"graded" | "raw">("graded");
  const [isSpotlightHovered, setIsSpotlightHovered] = useState(false);
  const [spotlightProgress, setSpotlightProgress] = useState(0);
  const [spotlightFallback, setSpotlightFallback] = useState(false);
  const spotlightVideoRef = useRef<HTMLVideoElement | null>(null);

  if (projects.length === 0) {
    return (
      <div className="py-24 text-center rounded-[10px] border border-[#2A3832] bg-[#1B2420]">
        <p className="text-[#9BAAA2] font-mono text-xs tracking-wider uppercase">
          No projects registered in this category.
        </p>
      </div>
    );
  }

  const isAllWork = selectedFilter === "All Work";
  const cappedProjects = limit ? projects.slice(0, limit) : projects;
  const featuredProject = cappedProjects.find((p) => p.featured) || cappedProjects[0];
  const gridProjects = cappedProjects.filter((p) => p.id !== featuredProject.id);
  const displayFiltered = cappedProjects;

  const handleSpotlightMouseEnter = () => {
    setIsSpotlightHovered(true);
    if (spotlightVideoRef.current) {
      spotlightVideoRef.current.currentTime = 0;
      spotlightVideoRef.current.muted = !audioMonitorEnabled;
      spotlightVideoRef.current.play().catch(() => {});
    }
  };

  const handleSpotlightMouseLeave = () => {
    setIsSpotlightHovered(false);
    setSpotlightProgress(0);
    if (spotlightVideoRef.current) {
      spotlightVideoRef.current.pause();
      spotlightVideoRef.current.currentTime = 0;
    }
  };

  const toggleGradeMode = (e: React.MouseEvent) => {
    e.stopPropagation();
    setColorGradeMode((prev) => (prev === "graded" ? "raw" : "graded"));
  };

  const verticalCount = displayFiltered.filter((p) => p.aspectRatio === "9:16").length;
  const isVerticalFeed = verticalCount >= displayFiltered.length / 2;
  const count = displayFiltered.length;

  let containerWidthClass = "w-full";
  let gridColsClass = "grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8";
  let cardWrapperClass = "w-full";

  if (isVerticalFeed) {
    if (count === 1) {
      containerWidthClass = "max-w-[340px] mx-auto";
      gridColsClass = "grid grid-cols-1";
      cardWrapperClass = "w-full max-w-[320px] sm:max-w-[340px] mx-auto flex justify-center";
    } else if (count === 2) {
      containerWidthClass = "max-w-[740px] mx-auto";
      gridColsClass = "grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 justify-center";
      cardWrapperClass = "w-full max-w-[320px] sm:max-w-[340px] mx-auto flex justify-center";
    } else if (count === 3) {
      containerWidthClass = "max-w-5xl mx-auto";
      gridColsClass = "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8 justify-center";
      cardWrapperClass = "w-full max-w-[320px] sm:max-w-[340px] mx-auto flex justify-center";
    } else {
      containerWidthClass = "w-full";
      gridColsClass = "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8 justify-center";
      cardWrapperClass = "w-full max-w-[320px] sm:max-w-[340px] mx-auto flex justify-center";
    }
  } else {
    if (count === 1) {
      containerWidthClass = "max-w-3xl mx-auto";
      gridColsClass = "grid grid-cols-1";
      cardWrapperClass = "w-full";
    } else if (count === 2 || count === 4) {
      containerWidthClass = count === 2 ? "max-w-5xl mx-auto" : "w-full";
      gridColsClass = "grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8";
      cardWrapperClass = "w-full";
    } else {
      containerWidthClass = "w-full";
      gridColsClass = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8";
      cardWrapperClass = "w-full";
    }
  }

  return (
    <div className="pt-2">
      {isAllWork ? (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8"
        >
          {/* 1. FLAGSHIP SHOWCASE SPOTLIGHT */}
          <motion.div
            layout
            key={featuredProject.id}
            onMouseEnter={handleSpotlightMouseEnter}
            onMouseLeave={handleSpotlightMouseLeave}
            className="md:col-span-2 lg:col-span-12 bg-[#1B2420] border border-[#2A3832] hover:border-[#1B5E47] rounded-[10px] overflow-hidden cursor-pointer transition-colors duration-300 group relative"
            onClick={() => onSelectProject(featuredProject)}
            data-cursor="play"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch h-full">
              {/* Visual Media Container */}
              <div className="lg:col-span-7 relative w-full aspect-[16/9] overflow-hidden bg-[#090D0B] flex items-center">
                {featuredProject.thumbnail ? (
                  <img
                    src={
                      spotlightFallback && featuredProject.youtubeId
                        ? `https://i.ytimg.com/vi/${featuredProject.youtubeId}/hqdefault.jpg`
                        : featuredProject.thumbnail
                    }
                    alt={featuredProject.title}
                    onError={() => {
                      if (featuredProject.youtubeId && !spotlightFallback) {
                        setSpotlightFallback(true);
                      }
                    }}
                    onLoad={(e) => {
                      if (
                        e.currentTarget.naturalWidth <= 120 &&
                        featuredProject.youtubeId &&
                        !spotlightFallback
                      ) {
                        setSpotlightFallback(true);
                      }
                    }}
                    style={{
                      filter:
                        colorGradeMode === "raw"
                          ? "grayscale(60%) contrast(80%) brightness(110%)"
                          : "none",
                      transition: "filter 0.35s ease",
                    }}
                    className={cn(
                      "w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]",
                      isSpotlightHovered && spotlightVideoRef.current ? "opacity-0" : "opacity-100"
                    )}
                  />
                ) : (
                  <div className="w-full h-full bg-[#1B2420]" />
                )}

                {featuredProject.videoSrc && featuredProject.videoSrc.endsWith(".mp4") && (
                  <video
                    ref={spotlightVideoRef}
                    src={featuredProject.videoSrc}
                    muted={!audioMonitorEnabled}
                    loop
                    playsInline
                    preload="none"
                    onTimeUpdate={() => {
                      if (spotlightVideoRef.current && spotlightVideoRef.current.duration) {
                        setSpotlightProgress(
                          (spotlightVideoRef.current.currentTime /
                            spotlightVideoRef.current.duration) *
                            100
                        );
                      }
                    }}
                    style={{
                      filter:
                        colorGradeMode === "raw"
                          ? "grayscale(60%) contrast(80%) brightness(110%)"
                          : "none",
                      transition: "filter 0.35s ease",
                    }}
                    className={cn(
                      "absolute inset-0 w-full h-full object-cover transition-opacity duration-300",
                      isSpotlightHovered ? "opacity-100" : "opacity-0"
                    )}
                  />
                )}

                {/* Subtle Edge Scrim Only — Preserves Authentic Video Colors */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#090D0B]/80 via-transparent to-[#090D0B]/55 pointer-events-none" />

                {/* Top Badges Bar */}
                <div className="absolute top-4 inset-x-4 flex items-center justify-between text-xs font-mono z-20">
                  <span className="px-2.5 py-1 rounded-[4px] bg-[#090D0B]/90 border border-[#1B5E47] text-[#00E5A0] uppercase tracking-[0.14em] text-[10px] font-bold">
                    FEATURED CUT
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={toggleGradeMode}
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-[#090D0B]/90 text-[10px] font-mono border border-[#2A3832] hover:border-[#1B5E47] transition-colors"
                      title="Toggle Color Grade"
                    >
                      <Sliders className="w-3 h-3 text-[#00E5A0]" />
                      <span className="text-[#9BAAA2] hidden sm:inline">LUT:</span>
                      <span className={colorGradeMode === "graded" ? "text-[#00E5A0]" : "text-[#F5F7F6]"}>
                        {colorGradeMode === "graded" ? "GRADED" : "RAW"}
                      </span>
                    </button>

                    <span className="px-2.5 py-1 rounded-[4px] bg-[#090D0B]/90 text-[#F5F7F6] border border-[#2A3832] text-[10px]">
                      {featuredProject.aspectRatio} · {featuredProject.duration}
                    </span>
                  </div>
                </div>

                {/* Center Play Control */}
                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                  <div className="w-14 h-14 rounded-full bg-[#090D0B]/80 border border-[#00E5A0] text-[#00E5A0] group-hover:bg-[#00E5A0] group-hover:text-[#090D0B] flex items-center justify-center transition-all duration-300 group-hover:scale-105">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </div>
                </div>

                {isSpotlightHovered && (
                  <div className="absolute bottom-0 inset-x-0 h-[2px] bg-[#1F2A25] z-20 pointer-events-none">
                    <div
                      className="h-full bg-[#00E5A0] transition-all duration-100"
                      style={{ width: `${spotlightProgress || 25}%` }}
                    />
                  </div>
                )}
              </div>

              {/* Spotlight Editorial Details */}
              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#2A3832] bg-[#1B2420]">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="type-timecode text-[#00E5A0]">
                      {featuredProject.category || featuredProject.clientContext}
                    </span>

                    <span className="flex items-center gap-1.5 text-[10px] font-mono text-[#9BAAA2]">
                      <Music className="w-3 h-3 text-[#00E5A0]" />
                      <span>FULL SOUND DESIGN</span>
                    </span>
                  </div>

                  <h3 className="type-card-title text-[#F5F7F6] group-hover:text-[#00E5A0] transition-colors duration-200">
                    {featuredProject.title}
                  </h3>

                  <p className="mt-3 text-sm text-[#CBD6D0] leading-relaxed font-sans">
                    {featuredProject.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-[4px] bg-[#151C19] border border-[#1B5E47] text-[#00E5A0]">
                      FAST PACING
                    </span>
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-[4px] bg-[#151C19] border border-[#1F2A25] text-[#CBD6D0]">
                      SOUND EFFECTS
                    </span>
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-[4px] bg-[#151C19] border border-[#1F2A25] text-[#CBD6D0]">
                      ANIMATED CAPTIONS
                    </span>
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-[4px] bg-[#151C19] border border-[#1F2A25] text-[#CBD6D0]">
                      COLOR GRADED
                    </span>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-[#1F2A25] flex items-center justify-between text-xs font-mono text-[#9BAAA2]">
                  <span className="flex items-center gap-2 text-[#CBD6D0]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00E5A0]" />
                    <span>{featuredProject.clientContext}</span>
                  </span>
                  <span className="text-[#F5F7F6] group-hover:text-[#00E5A0] font-bold flex items-center gap-1.5 transition-colors duration-200 tracking-wider">
                    <span>SCREEN CUT</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#00E5A0]" />
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 2. ARCHIVE PROJECT GRID */}
          {gridProjects.map((project, idx) => (
            <motion.div
              layout
              key={project.id}
              className="w-full max-w-[340px] mx-auto md:max-w-none lg:col-span-4 flex justify-center"
            >
              <ReelCard
                project={project}
                onSelect={onSelectProject}
                className="w-full h-full"
                index={idx + 1}
                audioMonitorEnabled={audioMonitorEnabled}
              />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <div className={containerWidthClass}>
          <motion.div layout className={gridColsClass}>
            <AnimatePresence mode="popLayout">
              {displayFiltered.map((project, idx) => (
                <motion.div
                  layout
                  key={project.id}
                  className={cardWrapperClass}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ReelCard
                    project={project}
                    onSelect={onSelectProject}
                    className="w-full h-full"
                    index={idx}
                    audioMonitorEnabled={audioMonitorEnabled}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      )}

      {/* VIEW ALL WORK ARCHIVE CALLOUT */}
      {showViewAllCta && (
        <div className="mt-12 sm:mt-16 p-6 sm:p-8 rounded-[10px] bg-[#1B2420] border border-[#2A3832] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 type-timecode text-[#00E5A0] mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00E5A0]" />
              <span>FULL ARCHIVE</span>
            </div>
            <h4 className="type-card-title text-[#F5F7F6]">
              Looking for more cuts?
            </h4>
            <p className="text-sm text-[#CBD6D0] font-sans mt-1.5 max-w-xl">
              Browse all of our work including Reels, Commercials, YouTube videos, and Motion Graphics.
            </p>
          </div>

          <Link
            href="/work"
            className="px-6 py-3.5 rounded-[5px] bg-[#00E5A0] hover:bg-[#63F5C2] active:bg-[#00B880] text-[#090D0B] font-sans font-semibold text-xs uppercase tracking-[0.08em] transition-colors duration-200 flex items-center gap-2 whitespace-nowrap group shrink-0 min-h-[44px]"
          >
            <span>View All Work</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </Link>
        </div>
      )}
    </div>
  );
}
