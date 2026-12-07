"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Scissors, Sparkles, Volume2, Palette } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceSuite {
  number: string;
  title: string;
  highlight: string;
  tagline: string;
  icon: any;
  software: string;
  tags: string[];
  renderPreview: (isHovered: boolean) => React.ReactNode;
}

const SOUND_WAVE_PEAKS = [
  16, 26, 44, 62, 38, 78, 52, 86, 42, 68, 92, 54, 34, 74, 88, 48, 64, 94, 58, 36,
  72, 46, 82, 38, 56, 28, 48, 22,
];

export function ServicesSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const suites: ServiceSuite[] = [
    {
      number: "01",
      title: "Video",
      highlight: "Editing",
      tagline:
        "Fast cuts, hook structure, and smooth transitions that eliminate all boring pauses.",
      icon: Scissors,
      software: "Premiere / DaVinci",
      tags: ["Fast Pacing", "Hook Structure", "Zero Dead Air", "Smooth Flow"],
      renderPreview: (isHovered) => (
        <div className="relative h-[92px] flex flex-col justify-between font-mono text-[9px] select-none overflow-hidden">
          {/* Timecode Ruler */}
          <div className="flex items-center justify-between text-[8px] text-[#888078] border-b border-[#242424] pb-1 px-1">
            <span>00:00</span>
            <span>00:02</span>
            <span>00:05</span>
            <span>00:08</span>
            <span className="text-[#C49A5A]">60FPS</span>
          </div>

          {/* Video Track V1 */}
          <div className="h-6 rounded-[4px] bg-[#111111] border border-[#242424] px-1.5 py-1 flex items-center gap-1">
            <span className="text-[#888078] font-bold w-4 shrink-0">V1</span>
            <div
              className={cn(
                "h-full rounded-[3px] flex-[1.1] flex items-center justify-center font-bold tracking-[0.06em] transition-colors duration-300",
                isHovered
                  ? "bg-[#C49A5A] text-[#090909]"
                  : "bg-[#C49A5A]/20 text-[#C49A5A] border border-[#665238]/60"
              )}
            >
              0.8s HOOK
            </div>
            <div className="h-full rounded-[3px] bg-[#181818] border border-[#303030] flex-[1.3] flex items-center justify-center text-[#F5F0E8]/90">
              STORY CUT
            </div>
            <div className="h-full rounded-[3px] bg-[#181818] border border-[#242424] flex-[0.9] flex items-center justify-center text-[#888078]">
              B-ROLL
            </div>
          </div>

          {/* Audio Track A1 with Embedded SVG Envelope */}
          <div className="h-6 rounded-[4px] bg-[#111111] border border-[#242424] px-1.5 py-1 flex items-center gap-1">
            <span className="text-[#888078] font-bold w-4 shrink-0">A1</span>
            <div className="relative h-full flex-1 rounded-[3px] bg-[#161616] border border-[#242424] overflow-hidden flex items-center px-2">
              <svg
                viewBox="0 0 220 18"
                preserveAspectRatio="none"
                className="w-full h-3.5 opacity-80"
                aria-hidden="true"
              >
                <path
                  d="M0 9 L8 5 L14 13 L22 3 L30 14 L38 6 L46 11 L54 4 L62 15 L70 7 L78 12 L86 2 L94 16 L102 6 L110 12 L118 4 L126 14 L134 7 L142 11 L150 3 L158 15 L166 5 L174 12 L182 6 L190 13 L198 5 L206 11 L214 8 L220 9"
                  fill="none"
                  stroke={isHovered ? "#D6B477" : "#C49A5A"}
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="ml-2 text-[8px] text-[#888078] shrink-0">SFX + VO</span>
            </div>
          </div>

          {/* Animated Playhead */}
          <div
            className={cn(
              "pointer-events-none absolute top-0 bottom-0 w-px bg-[#C49A5A] transition-transform duration-500 ease-out",
              isHovered ? "translate-x-[176px]" : "translate-x-[86px]"
            )}
          >
            <span className="block -ml-[3px] w-[7px] h-[7px] rotate-45 bg-[#C49A5A]" />
          </div>
        </div>
      ),
    },
    {
      number: "02",
      title: "Captions &",
      highlight: "Motion",
      tagline:
        "Eye-catching animated subtitles, on-screen callouts, and clean motion graphics.",
      icon: Sparkles,
      software: "After Effects",
      tags: ["Animated Subtitles", "Custom Graphics", "Popups & Icons", "High Retention"],
      renderPreview: (isHovered) => (
        <div className="h-[92px] grid grid-cols-[1.45fr_1fr] gap-2.5 items-center font-mono select-none">
          {/* Kinetic Caption Frame */}
          <div className="h-full rounded-[4px] bg-[#111111] border border-[#242424] px-3 py-2 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[8px] text-[#888078] tracking-[0.12em]">
              <span>KINETIC TYPE</span>
              <span className="text-[#C49A5A]">POS + SCALE</span>
            </div>

            <div className="flex items-baseline gap-1.5 font-sans font-bold text-xs tracking-tight">
              <span className="text-[#C1BBB2]">EVERY</span>
              <span
                className={cn(
                  "px-1.5 py-0.5 rounded-[3px] transition-all duration-300",
                  isHovered
                    ? "bg-[#C49A5A] text-[#090909] -translate-y-0.5"
                    : "bg-[#222222] text-[#C49A5A] border border-[#665238]/60"
                )}
              >
                FRAME
              </span>
              <span className="text-[#F5F0E8]">COUNTS</span>
            </div>

            <div className="flex items-center gap-2 text-[8px] text-[#888078]">
              <span className="inline-flex items-center gap-1">
                <span className="w-1.5 h-1.5 rotate-45 bg-[#C49A5A]" />
                00:04
              </span>
              <span className="flex-1 h-px bg-[#242424]" />
              <span className="inline-flex items-center gap-1">
                <span className="w-1.5 h-1.5 rotate-45 border border-[#C49A5A]" />
                00:18
              </span>
            </div>
          </div>

          {/* Bezier Speed Graph SVG */}
          <div className="h-full rounded-[4px] bg-[#111111] border border-[#242424] p-2 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[8px] text-[#888078]">
              <span>CURVE</span>
              <span className={cn(isHovered ? "text-[#D6B477]" : "text-[#C49A5A]")}>
                EASE 84%
              </span>
            </div>

            <svg viewBox="0 0 110 42" className="w-full h-11 overflow-visible" aria-hidden="true">
              <line x1="6" y1="36" x2="104" y2="36" stroke="#242424" strokeWidth="1" />
              <line x1="6" y1="6" x2="6" y2="36" stroke="#242424" strokeWidth="1" />
              <line x1="6" y1="21" x2="104" y2="21" stroke="#1E1E1E" strokeDasharray="2 3" strokeWidth="1" />
              {/* Tangent handles */}
              <line x1="6" y1="36" x2="46" y2="36" stroke="#665238" strokeWidth="1" />
              <line x1="64" y1="6" x2="104" y2="6" stroke="#665238" strokeWidth="1" />
              {/* Bezier motion curve */}
              <path
                d={
                  isHovered
                    ? "M 6 36 C 52 36, 48 6, 104 6"
                    : "M 6 36 C 38 36, 62 6, 104 6"
                }
                fill="none"
                stroke={isHovered ? "#D6B477" : "#C49A5A"}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              {/* Keyframe diamonds */}
              <polygon points="6,32 10,36 6,40 2,36" fill="#C49A5A" />
              <polygon points="104,2 108,6 104,10 100,6" fill="#F5F0E8" stroke="#C49A5A" strokeWidth="1" />
              <circle cx={isHovered ? "46" : "38"} cy="36" r="2" fill="#888078" />
              <circle cx={isHovered ? "64" : "62"} cy="6" r="2" fill="#888078" />
            </svg>
          </div>
        </div>
      ),
    },
    {
      number: "03",
      title: "Sound",
      highlight: "Design",
      tagline:
        "Clear voice audio, punchy sound effects (whooshes, pops, impacts), and balanced music.",
      icon: Volume2,
      software: "Pro Audio Mix",
      tags: ["Voice Clean-up", "Sound Effects", "Background Music", "Balanced Levels"],
      renderPreview: (isHovered) => (
        <div className="h-[92px] flex flex-col justify-between font-mono select-none">
          {/* Audio Mastering Header */}
          <div className="flex items-center justify-between text-[8px] text-[#888078]">
            <div className="flex items-center gap-2">
              <span className="text-[#C49A5A] font-bold">MASTER BUS</span>
              <span className="px-1.5 py-0.5 rounded-[3px] bg-[#161616] border border-[#242424] text-[#C1BBB2]">
                VOX + SCORE + SFX
              </span>
            </div>
            <span className={cn("transition-colors", isHovered ? "text-[#D6B477]" : "text-[#C1BBB2]")}>
              48kHz · -14 LUFS
            </span>
          </div>

          {/* Crisp SVG Symmetric Waveform + Stereo VU Meters */}
          <div className="flex items-center gap-2.5 flex-1 min-h-0 py-1">
            <div className="relative flex-1 h-full rounded-[4px] bg-[#111111] border border-[#242424] px-2 py-1 flex items-center">
              <svg
                viewBox="0 0 280 48"
                preserveAspectRatio="none"
                className="w-full h-full"
                aria-hidden="true"
              >
                {/* Horizontal Studio Grid Lines */}
                <line x1="0" y1="10" x2="280" y2="10" stroke="#1E1E1E" strokeWidth="0.75" />
                <line x1="0" y1="24" x2="280" y2="24" stroke="#2D2923" strokeWidth="1" />
                <line x1="0" y1="38" x2="280" y2="38" stroke="#1E1E1E" strokeWidth="0.75" />

                {/* Subtle Score Sustain Envelope */}
                <path
                  d="M0 24 Q 35 16, 70 20 T 140 15 T 210 19 T 280 24 Q 210 29, 140 33 T 70 28 T 0 24 Z"
                  fill={isHovered ? "rgba(196, 154, 90, 0.14)" : "rgba(196, 154, 90, 0.08)"}
                />

                {/* Precision Vocal + Transient Peaks */}
                {SOUND_WAVE_PEAKS.map((amp, i) => {
                  const x = 6 + i * 9.8;
                  const activeAmp = isHovered ? Math.min(96, amp + (i % 3 === 0 ? 10 : 4)) : amp;
                  const halfH = (activeAmp / 100) * 20;
                  const highlight = i === 10 || i === 14 || i === 17;

                  return (
                    <g key={i}>
                      <line
                        x1={x}
                        y1={24 - halfH}
                        x2={x}
                        y2={24 + halfH}
                        stroke={
                          highlight
                            ? isHovered
                              ? "#F5F0E8"
                              : "#D6B477"
                            : isHovered
                              ? "#D6B477"
                              : "#C49A5A"
                        }
                        strokeOpacity={highlight ? 0.95 : i % 2 === 0 ? 0.8 : 0.45}
                        strokeWidth={highlight ? "2.4" : "1.8"}
                        strokeLinecap="round"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Dual Stereo L/R Level Column */}
            <div className="w-10 h-full rounded-[4px] bg-[#111111] border border-[#242424] px-1.5 py-1.5 flex flex-col justify-between items-center text-[7px] text-[#888078]">
              <div className="w-full flex items-end justify-center gap-1 flex-1 pb-0.5">
                <div className="w-1.5 h-full rounded-[2px] bg-[#1A1A1A] overflow-hidden flex flex-col justify-end">
                  <div
                    className={cn(
                      "w-full rounded-[2px] bg-[#C49A5A] transition-all duration-300",
                      isHovered ? "h-[82%]" : "h-[68%]"
                    )}
                  />
                </div>
                <div className="w-1.5 h-full rounded-[2px] bg-[#1A1A1A] overflow-hidden flex flex-col justify-end">
                  <div
                    className={cn(
                      "w-full rounded-[2px] bg-[#D6B477] transition-all duration-300",
                      isHovered ? "h-[78%]" : "h-[62%]"
                    )}
                  />
                </div>
              </div>
              <span className="tracking-wider">L / R</span>
            </div>
          </div>

          {/* Bottom Track Markers */}
          <div className="flex items-center justify-between text-[8px] text-[#888078]">
            <span>-24dB NOISE FLOOR</span>
            <span className="text-[#C49A5A]">WHOOSH · HIT · RISER</span>
          </div>
        </div>
      ),
    },
    {
      number: "04",
      title: "Color",
      highlight: "Grading",
      tagline:
        "Rich, cinematic color adjustments that make your camera footage look vibrant and professional.",
      icon: Palette,
      software: "DaVinci Resolve",
      tags: ["Cinematic Grade", "Vibrant Colors", "Skin Tone Fix", "4K Export"],
      renderPreview: (isHovered) => (
        <div className="h-[92px] grid grid-cols-[1fr_1.45fr] gap-2.5 items-center font-mono select-none">
          {/* Tone S-Curve Scope */}
          <div className="h-full rounded-[4px] bg-[#111111] border border-[#242424] p-2 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[8px] text-[#888078]">
              <span>LUMA</span>
              <span className="text-[#C49A5A]">S-CURVE</span>
            </div>

            <svg viewBox="0 0 96 48" className="w-full h-12 overflow-visible" aria-hidden="true">
              {/* Grid */}
              <rect x="2" y="2" width="92" height="44" fill="none" stroke="#242424" strokeWidth="1" />
              <line x1="2" y1="24" x2="94" y2="24" stroke="#1D1D1D" strokeWidth="0.75" />
              <line x1="48" y1="2" x2="48" y2="46" stroke="#1D1D1D" strokeWidth="0.75" />
              {/* Flat LOG reference diagonal */}
              <line x1="2" y1="46" x2="94" y2="2" stroke="#303030" strokeDasharray="2 3" strokeWidth="1" />
              {/* Graded Filmic S-Curve */}
              <path
                d={
                  isHovered
                    ? "M 2 46 C 28 45, 36 30, 48 23 C 62 15, 70 4, 94 2"
                    : "M 2 46 C 26 43, 38 29, 48 24 C 60 18, 72 6, 94 2"
                }
                fill="none"
                stroke={isHovered ? "#D6B477" : "#C49A5A"}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <circle cx="24" cy="39" r="2.2" fill="#C49A5A" />
              <circle cx="72" cy="9" r="2.2" fill="#F5F0E8" stroke="#C49A5A" strokeWidth="1" />
            </svg>
          </div>

          {/* LOG -> Kodak 2383 Palette Transformation */}
          <div className="h-full rounded-[4px] bg-[#111111] border border-[#242424] px-3 py-2 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[8px]">
              <span className="text-[#888078]">CAMERA LOG</span>
              <span className={cn("transition-colors", isHovered ? "text-[#D6B477]" : "text-[#C49A5A]")}>
                2383 PRINT LUT
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                <span className="w-3.5 h-5 rounded-[2px] bg-[#3E3D3B] border border-[#52504D]" />
                <span className="w-3.5 h-5 rounded-[2px] bg-[#5E5B56] border border-[#6E6A64]" />
                <span className="w-3.5 h-5 rounded-[2px] bg-[#7D7972] border border-[#8E8980]" />
              </div>

              <span
                className={cn(
                  "text-xs transition-transform duration-300",
                  isHovered ? "text-[#C49A5A] translate-x-0.5" : "text-[#888078]"
                )}
              >
                →
              </span>

              <div className="flex items-center gap-1">
                <span className="w-3.5 h-5 rounded-[2px] bg-[#090909] border border-[#303030]" />
                <span className="w-3.5 h-5 rounded-[2px] bg-[#665238] border border-[#806747]" />
                <span className="w-3.5 h-5 rounded-[2px] bg-[#C49A5A] border border-[#D6B477]" />
                <span className="w-3.5 h-5 rounded-[2px] bg-[#F5F0E8] border border-[#F5F0E8]" />
              </div>
            </div>

            <div className="flex items-center justify-between text-[8px] text-[#888078]">
              <span>REC.709 · 10-BIT</span>
              <span className="text-[#C1BBB2]">SKIN TONE LOCK</span>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section
      className="section-editorial bg-[#090909] relative overflow-hidden border-b border-[#242424]"
      id="services"
      aria-labelledby="services-title"
    >
      <div className="container-editorial relative z-10">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14 pb-6 border-b border-[#242424]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[5px] bg-[#111111] border border-[#242424] mb-4 type-timecode text-[#C1BBB2]">
              <span className="text-[#C49A5A] font-bold">04</span>
              <span className="text-[#303030]">/</span>
              <span>SERVICES</span>
            </div>

            <h2 id="services-title" className="type-section-title text-[#F5F0E8]">
              WHAT WE <br />
              <span className="font-editorial text-[#C49A5A] lowercase">
                do.
              </span>
            </h2>
          </div>

          <p className="type-body text-[#C1BBB2] max-w-md md:text-right">
            Everything you need to turn raw video files into polished, high-performing content.
          </p>
        </div>

        {/* ARCHITECTURAL 2x2 EDITORIAL GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 rounded-[10px] bg-[#111111] border border-[#303030] overflow-hidden">
          {suites.map((suite, idx) => {
            const Icon = suite.icon;
            const isHovered = hoveredIdx === idx;

            return (
              <motion.div
                key={suite.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={cn(
                  "group p-7 sm:p-9 lg:p-10 flex flex-col justify-between transition-colors duration-300 relative hover:bg-[#181818]",
                  idx < 2 && "border-b border-[#242424]",
                  idx === 2 && "border-b md:border-b-0 border-[#242424]",
                  idx % 2 === 0 && "md:border-r md:border-[#242424]"
                )}
              >
                {/* Subtle Champagne Gold Top Accent Bar */}
                <span
                  className={cn(
                    "absolute top-0 left-0 h-[2px] bg-[#C49A5A] transition-all duration-300",
                    isHovered ? "w-16" : "w-6 opacity-60"
                  )}
                />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="type-timecode text-[#C49A5A] font-bold">
                      {suite.number} / SUITE
                    </span>
                    <span className="px-2.5 py-1 rounded-[4px] bg-[#090909] border border-[#242424] text-[10px] font-mono text-[#888078]">
                      {suite.software}
                    </span>
                  </div>

                  <div className="flex items-center gap-3.5 mb-3">
                    <div className="w-9 h-9 rounded-[5px] bg-[#181818] text-[#C49A5A] border border-[#303030] flex items-center justify-center group-hover:bg-[#C49A5A] group-hover:text-[#090909] group-hover:border-[#C49A5A] transition-colors duration-200 shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="type-card-title text-[#F5F0E8]">
                      {suite.title}{" "}
                      <span className="font-editorial text-[#C49A5A]">{suite.highlight}</span>
                    </h3>
                  </div>

                  <p className="text-sm sm:text-[15px] text-[#C1BBB2] font-sans leading-relaxed mb-7">
                    {suite.tagline}
                  </p>
                </div>

                <div>
                  <div className="mb-5 p-3 rounded-[6px] bg-[#090909] border border-[#242424]">
                    {suite.renderPreview(isHovered)}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-[#242424]">
                    {suite.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-[4px] bg-[#090909] border border-[#242424] text-[10px] font-mono text-[#888078] group-hover:text-[#C1BBB2] transition-colors duration-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
