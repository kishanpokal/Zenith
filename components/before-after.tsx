"use client";

import React, { useState } from "react";
import { Gauge, Volume2, Palette, MoveHorizontal } from "lucide-react";

interface BeforeAfterProps {
  headline?: string;
  headlineHighlight?: string;
  subheadline?: string;
  beforeImage?: string;
  afterImage?: string;
  beforeLabel?: string;
  afterLabel?: string;
  beforeNotice?: string;
  footerNote?: string;
}

const EDITORIAL_PILLARS = [
  {
    index: "01",
    title: "Fast Pacing & Cuts",
    highlight: "Zero Boring Pauses",
    description:
      "We cut out all dead air and awkward pauses. The video moves with energy so viewers stay hooked from the first second to the last.",
    spec: "FAST HOOKS · SMOOTH FLOW",
    icon: Gauge,
  },
  {
    index: "02",
    title: "Sound & Music",
    highlight: "Clear Audio Mix",
    description:
      "Clear voice, punchy sound effects (whooshes, pops, hits), and background music that matches the exact mood of your video.",
    spec: "CLEAN VOICE · IMPACTFUL SOUND EFFECTS",
    icon: Volume2,
  },
  {
    index: "03",
    title: "Color & Captions",
    highlight: "Cinematic Look",
    description:
      "Rich colors that make your camera footage look professional, paired with animated subtitles and graphics that highlight key ideas.",
    spec: "VIBRANT COLOR · ANIMATED CAPTIONS",
    icon: Palette,
  },
];

export function BeforeAfter({
  headline = "SAME FOOTAGE.",
  headlineHighlight = "different impact.",
  subheadline = "Drag the slider to see how raw camera footage transforms into a polished, high-performing video.",
  beforeImage = "/images/projects/reel-5.jpg",
  afterImage = "/images/projects/reel-5.jpg",
  beforeLabel = "RAW LOG",
  afterLabel = "FINAL GRADE",
  beforeNotice = "CAMERA TAKE",
  footerNote = "Great editing cuts out the boring parts so only the best moments remain.",
}: BeforeAfterProps) {
  const [split, setSplit] = useState(62);

  return (
    <section
      className="section-editorial bg-[#151C19] border-b border-[#1F2A25] relative select-none"
      id="before-after"
      aria-labelledby="ba-title"
    >
      <div className="container-editorial">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14 pb-6 border-b border-[#1F2A25]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[5px] bg-[#1B2420] border border-[#2A3832] mb-4 type-timecode text-[#CBD6D0]">
              <span className="text-[#00E5A0] font-bold">03</span>
              <span className="text-[#2A3832]">/</span>
              <span>BEFORE &amp; AFTER</span>
            </div>

            <h2 className="type-section-title text-[#F5F7F6]" id="ba-title">
              {headline} <br />
              <span className="font-editorial text-[#00E5A0] lowercase">
                {headlineHighlight}
              </span>
            </h2>
          </div>

          <p className="type-body text-[#CBD6D0] max-w-md md:text-right">
            {subheadline}
          </p>
        </div>

        {/* Comparison Monitor */}
        <div className="relative w-full max-w-5xl mx-auto aspect-video rounded-[10px] overflow-hidden bg-[#090D0B] border border-[#2A3832] touch-pan-y">
          {/* FINAL MASTER SIDE */}
          <div className="absolute inset-0 z-0">
            <img
              src={afterImage}
              alt="Finished edit frame"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 px-2.5 py-1 rounded-[4px] bg-[#090D0B]/90 backdrop-blur-sm border border-[#1B5E47] text-[10px] font-mono text-[#00E5A0] font-bold tracking-[0.12em]">
              {afterLabel}
            </div>
          </div>

          {/* RAW FLAT LOG SIDE */}
          <div
            className="absolute inset-0 z-10 overflow-hidden"
            style={{
              clipPath: `polygon(0% 0%, ${split}% 0%, ${split}% 100%, 0% 100%)`,
            }}
          >
            <img
              src={beforeImage}
              alt="Raw footage frame"
              loading="lazy"
              className="w-full h-full object-cover"
              style={{ filter: "saturate(0.2) contrast(0.82) brightness(1.12)" }}
            />
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 px-2.5 py-1 rounded-[4px] bg-[#090D0B]/90 backdrop-blur-sm border border-[#2A3832] text-[10px] font-mono text-[#CBD6D0] tracking-[0.12em]">
              {beforeLabel}
            </div>
            {beforeNotice && (
              <div className="hidden sm:block absolute bottom-4 left-4 z-10 px-2.5 py-1 rounded-[4px] bg-[#090D0B]/90 border border-[#C96860]/50 text-[10px] font-mono text-[#C96860] tracking-wider">
                {beforeNotice}
              </div>
            )}
          </div>

          {/* Champagne Gold Scrubber Line & Handle */}
          <div
            className="absolute top-0 bottom-0 z-20 w-[1px] bg-[#00E5A0] pointer-events-none"
            style={{ left: `${split}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-[6px] bg-[#1B2420] border border-[#00E5A0] text-[#00E5A0] flex items-center justify-center touch-none select-none">
              <MoveHorizontal className="w-4 h-4" />
            </div>
          </div>

          {/* Accessible Comparison Range Control */}
          <input
            type="range"
            min="0"
            max="100"
            value={split}
            onChange={(e) => setSplit(parseFloat(e.target.value))}
            className="absolute inset-0 opacity-0 cursor-ew-resize z-30 w-full h-full touch-none select-none"
            aria-label="Comparison slider: raw footage versus final edit"
          />
        </div>

        {/* Comparison Readout & Footer Note */}
        <div className="max-w-5xl mx-auto mt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-[#9BAAA2]">
          <span>{footerNote}</span>
          <span className="text-[#00E5A0] shrink-0">
            RAW {Math.round(split)}% · MASTER {Math.round(100 - split)}%
          </span>
        </div>

        {/* 3 CORE EDITING STANDARDS */}
        <div className="mt-14 sm:mt-16 pt-10 sm:pt-12 border-t border-[#1F2A25]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="type-timecode text-[#00E5A0] mb-2 block">
                OUR EDITING STANDARDS
              </span>
              <h3 className="type-card-title text-[#F5F7F6]">
                Three core elements of every edit
              </h3>
            </div>
            <span className="type-timecode text-[#9BAAA2]">
              POST-PRODUCTION BENCHMARK
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 rounded-[10px] bg-[#1B2420] border border-[#2A3832] divide-y md:divide-y-0 md:divide-x divide-[#1F2A25] overflow-hidden">
            {EDITORIAL_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.index}
                  className="p-6 sm:p-8 flex flex-col justify-between hover:bg-[#222D28]/60 transition-colors duration-300 group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-9 h-9 rounded-[5px] bg-[#151C19] border border-[#2A3832] text-[#00E5A0] flex items-center justify-center group-hover:border-[#1B5E47] transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="type-timecode text-[#9BAAA2]">
                        PILLAR {pillar.index}
                      </span>
                    </div>

                    <h4 className="font-display text-2xl font-medium text-[#F5F7F6] mb-1">
                      {pillar.title}
                    </h4>
                    <span className="type-timecode text-[#00E5A0] block mb-3">
                      {pillar.highlight}
                    </span>

                    <p className="text-sm text-[#CBD6D0] font-sans leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#1F2A25] type-timecode text-[10px] text-[#9BAAA2]">
                    {pillar.spec}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
