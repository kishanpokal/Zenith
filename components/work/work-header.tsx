"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { LayoutGrid, Smartphone, Volume2, VolumeX } from "lucide-react";

export type ViewMode = "grid" | "reels";
export type FormatFilter = "all" | "9:16" | "16:9";

interface WorkHeaderProps {
  categories: string[];
  selectedFilter: string;
  onSelectFilter: (category: string) => void;
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  totalProjects: number;
  categoryCounts?: Record<string, number>;
  audioMonitorEnabled?: boolean;
  onToggleAudioMonitor?: () => void;
  formatFilter?: FormatFilter;
  onChangeFormatFilter?: (format: FormatFilter) => void;
}

export function WorkHeader({
  categories,
  selectedFilter,
  onSelectFilter,
  viewMode,
  onChangeViewMode,
  totalProjects,
  categoryCounts = {},
  audioMonitorEnabled = false,
  onToggleAudioMonitor,
  formatFilter = "all",
  onChangeFormatFilter,
}: WorkHeaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10% 0px" });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div ref={containerRef} className="relative mb-10 sm:mb-12">
      {/* TOP BAR */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-3.5 border-b border-[#242424] text-xs font-mono">
        <div className="flex items-center gap-2.5 text-[#C1BBB2]">
          <span className="text-[#C49A5A] font-bold">01</span>
          <span className="text-[#303030]">/</span>
          <span className="uppercase tracking-[0.16em] text-[#F5F0E8]">FEATURED ARCHIVE</span>
          <span className="text-[#303030] hidden sm:inline">·</span>
          <span className="text-[#888078] hidden sm:inline">{totalProjects} REELS</span>
        </div>

        {onToggleAudioMonitor && (
          <button
            type="button"
            onClick={onToggleAudioMonitor}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-[5px] border text-[10px] font-mono transition-colors duration-200 ${
              audioMonitorEnabled
                ? "bg-[#181818] border-[#665238] text-[#C49A5A]"
                : "bg-[#181818] border-[#303030] text-[#888078] hover:text-[#F5F0E8]"
            }`}
            title="Toggle audio preview"
          >
            {audioMonitorEnabled ? (
              <>
                <Volume2 className="w-3 h-3 text-[#C49A5A]" />
                <span>AUDIO ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3 h-3 text-[#888078]" />
                <span>MUTED</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* MAIN HEADLINE & VIEW SWITCHER */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <h2 id="work-title" className="type-section-title text-[#F5F0E8] select-none">
            <div className="overflow-hidden pb-1">
              <motion.div
                initial={shouldReduceMotion ? false : { y: "105%", opacity: 0 }}
                animate={
                  shouldReduceMotion || isInView
                    ? { y: "0%", opacity: 1 }
                    : { y: "105%", opacity: 0 }
                }
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                THE WORK SPEAKS
              </motion.div>
            </div>
            <div className="overflow-hidden pt-0.5">
              <motion.div
                initial={shouldReduceMotion ? false : { y: "105%", opacity: 0 }}
                animate={
                  shouldReduceMotion || isInView
                    ? { y: "0%", opacity: 1 }
                    : { y: "105%", opacity: 0 }
                }
                transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-baseline gap-x-3.5 flex-wrap"
              >
                <span>FOR</span>
                <span className="font-editorial text-[#C49A5A] lowercase">itself.</span>
              </motion.div>
            </div>
          </h2>

          <p className="mt-4 type-body text-[#C1BBB2] max-w-xl">
            Videos edited to grab attention immediately and keep viewers watching until the end.
          </p>
        </div>

        {/* VIEW MODE SWITCHER */}
        <div className="flex items-center gap-1 p-1 rounded-[6px] bg-[#181818] border border-[#303030] self-start lg:self-auto">
          <button
            type="button"
            onClick={() => onChangeViewMode("grid")}
            className={`px-3.5 py-2 rounded-[4px] text-xs font-sans font-medium transition-colors duration-200 flex items-center gap-2 ${
              viewMode === "grid"
                ? "bg-[#C49A5A] text-[#090909] font-semibold"
                : "text-[#C1BBB2] hover:text-[#F5F0E8]"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Bento Grid</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeViewMode("reels")}
            className={`px-3.5 py-2 rounded-[4px] text-xs font-sans font-medium transition-colors duration-200 flex items-center gap-2 ${
              viewMode === "reels"
                ? "bg-[#C49A5A] text-[#090909] font-semibold"
                : "text-[#C1BBB2] hover:text-[#F5F0E8]"
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Reels Feed</span>
          </button>
        </div>
      </div>

      {/* FILTER BAR: CATEGORY CHIPS & FORMAT TOGGLE */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-3 border-b border-[#242424] pb-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap touch-pan-x">
          {categories.map((category) => {
            const isActive = selectedFilter === category;
            const count = categoryCounts[category];
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectFilter(category)}
                className={`px-3.5 py-2 rounded-[5px] text-xs font-sans font-medium transition-colors duration-200 whitespace-nowrap flex items-center gap-2 shrink-0 border ${
                  isActive
                    ? "bg-[#C49A5A] border-[#C49A5A] text-[#090909] font-semibold"
                    : "bg-[#181818] border-[#303030] text-[#C1BBB2] hover:text-[#F5F0E8] hover:border-[#665238]"
                }`}
              >
                <span>{category}</span>
                {typeof count === "number" && (
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded-[3px] ${
                      isActive
                        ? "bg-[#090909]/15 text-[#090909]"
                        : "bg-[#111111] text-[#888078]"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {onChangeFormatFilter && (
          <div className="flex items-center gap-1 p-1 rounded-[5px] bg-[#181818] border border-[#303030] text-[10px] font-mono self-start md:self-auto shrink-0">
            <span className="px-2 text-[#888078] uppercase">FORMAT</span>
            <button
              type="button"
              onClick={() => onChangeFormatFilter("all")}
              className={`px-2.5 py-1 rounded-[4px] transition-colors duration-200 ${
                formatFilter === "all"
                  ? "bg-[#F5F0E8] text-[#090909] font-bold"
                  : "text-[#888078] hover:text-[#F5F0E8]"
              }`}
            >
              ALL
            </button>
            <button
              type="button"
              onClick={() => onChangeFormatFilter("9:16")}
              className={`px-2.5 py-1 rounded-[4px] transition-colors duration-200 ${
                formatFilter === "9:16"
                  ? "bg-[#C49A5A] text-[#090909] font-bold"
                  : "text-[#888078] hover:text-[#F5F0E8]"
              }`}
            >
              9:16
            </button>
            <button
              type="button"
              onClick={() => onChangeFormatFilter("16:9")}
              className={`px-2.5 py-1 rounded-[4px] transition-colors duration-200 ${
                formatFilter === "16:9"
                  ? "bg-[#C49A5A] text-[#090909] font-bold"
                  : "text-[#888078] hover:text-[#F5F0E8]"
              }`}
            >
              16:9
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
