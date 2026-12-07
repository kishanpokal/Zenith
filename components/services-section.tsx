"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ServiceSuite {
  number: string;
  title: string;
  highlight: string;
  tagline: string;
  renderIcon: (isHovered: boolean) => React.ReactNode;
  software: string;
  tags: string[];
  renderPreview: (isHovered: boolean) => React.ReactNode;
}

const SPECTRUM_BARS = [
  22, 38, 56, 42, 74, 88, 62, 95, 50, 78, 92, 64, 40, 82, 96, 58, 72, 90, 52, 68,
  84, 46, 76, 60, 44, 66, 36, 26,
];

/* -------------------------------------------------------------------------- */
/*  CUSTOM ANIMATED SUITE ICONS                                               */
/* -------------------------------------------------------------------------- */

function SuiteIconEditing({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 overflow-visible" fill="none" aria-hidden="true">
      <motion.g
        animate={{ rotate: isHovered ? [-18, 8, -18] : [-6, 4, -6] }}
        transition={{ duration: isHovered ? 0.5 : 2.1, repeat: Infinity, ease: "easeInOut" }}
        style={{ originX: "12px", originY: "12px" }}
      >
        <circle cx="6" cy="6.5" r="2.5" stroke="currentColor" strokeWidth="1.75" />
        <path d="M8.1 8.2L19.5 17.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </motion.g>
      <motion.g
        animate={{ rotate: isHovered ? [18, -8, 18] : [6, -4, 6] }}
        transition={{ duration: isHovered ? 0.5 : 2.1, repeat: Infinity, ease: "easeInOut" }}
        style={{ originX: "12px", originY: "12px" }}
      >
        <circle cx="6" cy="17.5" r="2.5" stroke="currentColor" strokeWidth="1.75" />
        <path d="M8.1 15.8L19.5 6.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </motion.g>
      <motion.circle
        cx="13"
        cy="12"
        r="1.5"
        fill="currentColor"
        animate={{ scale: isHovered ? [0.6, 1.7, 0.6] : [0.8, 1.25, 0.8], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: isHovered ? 0.5 : 2.1, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

function SuiteIconMotion({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 overflow-visible" fill="none" aria-hidden="true">
      <motion.path
        d="M12 3.5L15.2 8.8L20.5 12L15.2 15.2L12 20.5L8.8 15.2L3.5 12L8.8 8.8Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
        animate={{
          scale: isHovered ? [1, 1.15, 0.95, 1] : [1, 1.07, 1],
          rotate: isHovered ? [0, 90] : [0, 12, 0],
        }}
        transition={{ duration: isHovered ? 1 : 2.6, repeat: Infinity, ease: "easeInOut" }}
        style={{ originX: "12px", originY: "12px" }}
      />
      <motion.circle
        cx="19"
        cy="5"
        r="1.4"
        fill="currentColor"
        animate={{ opacity: [0.2, 1, 0.2], scale: [0.7, 1.4, 0.7] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.circle
        cx="5"
        cy="19"
        r="1.2"
        fill="currentColor"
        animate={{ opacity: [1, 0.2, 1], scale: [1.3, 0.7, 1.3] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

function SuiteIconSound({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 overflow-visible" fill="none" aria-hidden="true">
      <path
        d="M11 5.5L6.5 9H3.5V15H6.5L11 18.5V5.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <motion.path
        d="M14.5 9.2C15.6 10.1 16.2 11 16.2 12C16.2 13 15.6 13.9 14.5 14.8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        animate={{ opacity: [0.3, 1, 0.3], x: [0, 1.2, 0] }}
        transition={{ duration: isHovered ? 0.55 : 1.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.path
        d="M17.5 6.8C19.4 8.3 20.5 10.1 20.5 12C20.5 13.9 19.4 15.7 17.5 17.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        animate={{ opacity: [0.15, 1, 0.15], x: [0, 1.8, 0] }}
        transition={{ duration: isHovered ? 0.55 : 1.4, delay: 0.18, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

function SuiteIconColor({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 overflow-visible" fill="none" aria-hidden="true">
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: isHovered ? 2.4 : 6, repeat: Infinity, ease: "linear" }}
        style={{ originX: "12px", originY: "12px" }}
      >
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" strokeDasharray="10 4" />
        <circle cx="12" cy="7.2" r="1.5" fill="currentColor" />
        <circle cx="16.2" cy="14.5" r="1.5" fill="currentColor" fillOpacity="0.7" />
        <circle cx="7.8" cy="14.5" r="1.5" fill="currentColor" fillOpacity="0.45" />
      </motion.g>
      <circle cx="12" cy="12" r="1.8" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  01 / VIDEO EDITING — LIVE VIEWPORT + MULTI-TRACK NLE SCRUBBER             */
/* -------------------------------------------------------------------------- */

function TimelinePreview({ isHovered }: { isHovered: boolean }) {
  return (
    <div className="relative h-[132px] flex flex-col justify-between font-mono text-[9px] select-none overflow-hidden">
      {/* Top Bar: Mini Program Monitor + Live Cut Telemetry */}
      <div className="grid grid-cols-[1.1fr_1.9fr] gap-2 items-center">
        {/* Mini 16:9 Program Viewport */}
        <div className="relative h-10 rounded-[4px] bg-[#101613] border border-[#2A3832] overflow-hidden flex items-center justify-center">
          <motion.div
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,229,160,0.22),transparent_70%)]"
            animate={{ scale: [0.9, 1.25, 0.9], opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: isHovered ? 1.1 : 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Animated Viewfinder Reticle */}
          <motion.div
            className="relative z-10 px-2 py-0.5 border border-[#00E5A0]/60 rounded-[2px] text-[8px] font-bold tracking-widest text-[#F5F7F6] flex items-center gap-1.5"
            animate={{ scale: isHovered ? [1, 1.08, 0.97, 1] : [1, 1.03, 1] }}
            transition={{ duration: isHovered ? 0.9 : 1.8, repeat: Infinity }}
          >
            <motion.span
              className="w-1.5 h-1.5 rounded-full bg-[#00E5A0]"
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ duration: 0.7, repeat: Infinity }}
            />
            CUT SYNC
          </motion.div>
          {/* Corner Brackets */}
          <span className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-[#00E5A0]/70" />
          <span className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-[#00E5A0]/70" />
        </div>

        {/* Timecode + Frame Telemetry */}
        <div className="h-10 rounded-[4px] bg-[#151C19] border border-[#1F2A25] px-2.5 py-1.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[8px]">
            <span className="text-[#9BAAA2]">SEQ_01 · MASTER</span>
            <span className="text-[#00E5A0] font-bold">60.00 FPS</span>
          </div>
          <div className="flex items-center justify-between text-[8px] text-[#CBD6D0]">
            <span>00:00:04:18</span>
            <motion.span
              className="text-[#63F5C2]"
              animate={{ opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            >
              RIPPLE DELETE ON
            </motion.span>
          </div>
        </div>
      </div>

      {/* Multi-Track NLE Timeline */}
      <div className="relative flex-1 mt-2 rounded-[4px] bg-[#111714] border border-[#1F2A25] p-1.5 flex flex-col justify-between overflow-hidden">
        {/* Track V2 (FX / Overlay) */}
        <div className="h-4 flex items-center gap-1">
          <span className="text-[7px] text-[#9BAAA2] w-4 shrink-0">V2</span>
          <div className="flex-1 h-full flex items-center gap-1">
            <div className="w-[18%] h-full rounded-[2px] bg-[#00E5A0]/15 border border-[#00E5A0]/40 flex items-center justify-center text-[7px] text-[#63F5C2]">
              ZOOM
            </div>
            <div className="w-[24%]" />
            <motion.div
              animate={{ opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-[26%] h-full rounded-[2px] bg-[#00E5A0]/20 border border-[#00E5A0]/50 flex items-center justify-center text-[7px] text-[#00E5A0]"
            >
              SPEED RAMP
            </motion.div>
          </div>
        </div>

        {/* Track V1 (Primary Cuts) */}
        <div className="h-6 flex items-center gap-1">
          <span className="text-[7px] text-[#9BAAA2] font-bold w-4 shrink-0">V1</span>
          <div className="flex-1 h-full flex items-center gap-1">
            <motion.div
              animate={{
                backgroundColor: isHovered ? "rgba(0, 229, 160, 0.95)" : "rgba(0, 229, 160, 0.22)",
                color: isHovered ? "#090D0B" : "#00E5A0",
              }}
              transition={{ duration: 0.25 }}
              className="h-full rounded-[3px] flex-[1.1] flex items-center justify-center font-bold tracking-[0.05em] border border-[#00E5A0]/50"
            >
              0.8s HOOK
            </motion.div>
            <div className="h-full rounded-[3px] bg-[#1B2420] border border-[#2A3832] flex-[1.35] flex items-center justify-center text-[#F5F7F6]/90">
              STORY CUT
            </div>
            <div className="h-full rounded-[3px] bg-[#1B2420] border border-[#1F2A25] flex-[0.9] flex items-center justify-center text-[#9BAAA2]">
              B-ROLL
            </div>
          </div>
        </div>

        {/* Track A1 (Animated Audio Waveform) */}
        <div className="h-5 flex items-center gap-1">
          <span className="text-[7px] text-[#9BAAA2] w-4 shrink-0">A1</span>
          <div className="h-full flex-1 rounded-[2px] bg-[#161E1B] border border-[#1F2A25] px-1.5 flex items-center overflow-hidden">
            <svg viewBox="0 0 220 18" preserveAspectRatio="none" className="w-full h-3.5" aria-hidden="true">
              <motion.path
                d="M0 9 L8 4 L14 14 L22 2 L30 15 L38 5 L46 12 L54 3 L62 16 L70 6 L78 13 L86 2 L94 16 L102 5 L110 13 L118 3 L126 15 L134 6 L142 12 L150 2 L158 16 L166 4 L174 13 L182 5 L190 14 L198 4 L206 12 L214 7 L220 9"
                fill="none"
                stroke="#00E5A0"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                animate={{ opacity: [0.45, 1, 0.45] }}
                transition={{ duration: isHovered ? 0.9 : 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
            </svg>
          </div>
        </div>

        {/* Sweeping Laser Playhead */}
        <motion.div
          className="pointer-events-none absolute top-0 bottom-0 left-5 w-[2px] bg-[#00E5A0] shadow-[0_0_12px_#00E5A0]"
          animate={{ x: [0, 235, 35, 250, 0] }}
          transition={{ duration: isHovered ? 2.6 : 5.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="block -ml-[3px] w-2 h-2 rotate-45 bg-[#63F5C2] shadow-[0_0_8px_#63F5C2]" />
        </motion.div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  02 / CAPTIONS & MOTION — KINETIC STAGE + LIVE BEZIER COMET                */
/* -------------------------------------------------------------------------- */

function MotionPreview({ isHovered }: { isHovered: boolean }) {
  const curvePath = isHovered
    ? "M 6 42 C 60 42, 42 6, 104 6"
    : "M 6 42 C 44 42, 58 6, 104 6";

  return (
    <div className="h-[132px] grid grid-cols-[1.4fr_1fr] gap-2.5 items-stretch font-mono select-none">
      {/* Kinetic Typography Stage */}
      <div className="relative rounded-[4px] bg-[#121815] border border-[#1F2A25] p-2.5 flex flex-col justify-between overflow-hidden">
        {/* Subtle Grid Background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, #1F2A25 1px, transparent 1px), linear-gradient(to bottom, #1F2A25 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        />

        <div className="relative z-10 flex items-center justify-between text-[8px] text-[#9BAAA2]">
          <span className="tracking-[0.12em]">KINETIC STAGE</span>
          <span className="text-[#00E5A0]">SPRING + BLUR</span>
        </div>

        {/* Animated Kinetic Words */}
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-1.5 font-sans font-extrabold text-xs sm:text-[13px] tracking-tight py-1">
          <motion.span
            className="text-[#CBD6D0]"
            animate={{ y: [0, -2, 0], opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            EVERY
          </motion.span>

          <motion.span
            animate={{
              scale: isHovered ? [1, 1.16, 0.96, 1] : [1, 1.09, 1],
              rotate: isHovered ? [0, -2, 2, 0] : 0,
            }}
            transition={{ duration: isHovered ? 0.95 : 1.8, repeat: Infinity, ease: "easeInOut" }}
            className={cn(
              "relative px-2 py-0.5 rounded-[3px] transition-colors duration-300",
              isHovered
                ? "bg-[#00E5A0] text-[#090D0B] shadow-[0_0_18px_rgba(0,229,160,0.55)]"
                : "bg-[#1C2A24] text-[#00E5A0] border border-[#00E5A0]/60 shadow-[0_0_10px_rgba(0,229,160,0.2)]"
            )}
          >
            {/* Transform Bounding Box Handles */}
            <span className="absolute -top-1 -left-1 w-1.5 h-1.5 border border-[#63F5C2] bg-[#090D0B]" />
            <span className="absolute -top-1 -right-1 w-1.5 h-1.5 border border-[#63F5C2] bg-[#090D0B]" />
            <span className="absolute -bottom-1 -left-1 w-1.5 h-1.5 border border-[#63F5C2] bg-[#090D0B]" />
            <span className="absolute -bottom-1 -right-1 w-1.5 h-1.5 border border-[#63F5C2] bg-[#090D0B]" />
            FRAME
          </motion.span>

          <motion.span
            className="text-[#F5F7F6]"
            animate={{ y: [0, -2, 0], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 1.8, delay: 0.35, repeat: Infinity, ease: "easeInOut" }}
          >
            COUNTS
          </motion.span>
        </div>

        {/* Keyframe Timeline Scrub */}
        <div className="relative z-10 flex items-center gap-2 text-[8px] text-[#9BAAA2]">
          <span className="inline-flex items-center gap-1 text-[#00E5A0]">
            <span className="w-1.5 h-1.5 rotate-45 bg-[#00E5A0]" />
            00:04
          </span>
          <span className="relative flex-1 h-[3px] rounded-full bg-[#1F2A25] overflow-hidden">
            <motion.span
              className="absolute inset-y-0 left-0 w-2/5 rounded-full bg-gradient-to-r from-transparent via-[#00E5A0] to-[#63F5C2]"
              animate={{ x: ["-100%", "260%"] }}
              transition={{ duration: isHovered ? 0.95 : 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-1.5 h-1.5 rotate-45 border border-[#00E5A0]" />
            00:18
          </span>
        </div>
      </div>

      {/* Live Bezier Speed Graph with Comet Tracer */}
      <div className="rounded-[4px] bg-[#121815] border border-[#1F2A25] p-2.5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[8px] text-[#9BAAA2]">
          <span>SPEED</span>
          <span className={cn("font-bold", isHovered ? "text-[#63F5C2]" : "text-[#00E5A0]")}>
            {isHovered ? "EASE 96%" : "EASE 84%"}
          </span>
        </div>

        <svg viewBox="0 0 110 48" className="w-full h-16 overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="curveArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00E5A0" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#00E5A0" stopOpacity="0" />
            </linearGradient>
          </defs>

          <line x1="6" y1="42" x2="104" y2="42" stroke="#1F2A25" strokeWidth="1" />
          <line x1="6" y1="6" x2="6" y2="42" stroke="#1F2A25" strokeWidth="1" />
          <line x1="6" y1="24" x2="104" y2="24" stroke="#1F2A25" strokeDasharray="2 3" strokeWidth="1" />

          {/* Area Under Curve */}
          <path d={`${curvePath} L 104 42 L 6 42 Z`} fill="url(#curveArea)" />

          {/* Tangent Handles */}
          <line x1="6" y1="42" x2={isHovered ? "60" : "44"} y2="42" stroke="#1B5E47" strokeWidth="1.2" />
          <line x1={isHovered ? "42" : "58"} y1="6" x2="104" y2="6" stroke="#1B5E47" strokeWidth="1.2" />

          {/* Base + Animated Stroke */}
          <path d={curvePath} fill="none" stroke="#1B5E47" strokeWidth="2" strokeLinecap="round" />
          <motion.path
            d={curvePath}
            fill="none"
            stroke={isHovered ? "#63F5C2" : "#00E5A0"}
            strokeWidth="2.2"
            strokeLinecap="round"
            animate={{ pathLength: [0, 1] }}
            transition={{ duration: isHovered ? 0.95 : 1.9, repeat: Infinity, ease: [0.84, 0, 0.16, 1] }}
          />

          {/* Glowing Comet Bead */}
          <circle r="3.4" fill="#63F5C2">
            <animateMotion
              dur={isHovered ? "0.95s" : "1.9s"}
              repeatCount="indefinite"
              path={curvePath}
              keyPoints="0;1"
              keyTimes="0;1"
              calcMode="spline"
              keySplines="0.84 0 0.16 1"
            />
          </circle>

          <polygon points="6,38 10,42 6,46 2,42" fill="#00E5A0" />
          <polygon points="104,2 108,6 104,10 100,6" fill="#F5F7F6" stroke="#00E5A0" strokeWidth="1" />
          <circle cx={isHovered ? "60" : "44"} cy="42" r="2.2" fill="#9BAAA2" />
          <circle cx={isHovered ? "42" : "58"} cy="6" r="2.2" fill="#9BAAA2" />
        </svg>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  03 / SOUND DESIGN — LIVE 28-BAND SPECTRUM + DUAL VU TOWER                  */
/* -------------------------------------------------------------------------- */

function SoundPreview({ isHovered }: { isHovered: boolean }) {
  return (
    <div className="h-[132px] flex flex-col justify-between font-mono select-none">
      {/* Header */}
      <div className="flex items-center justify-between text-[8px] text-[#9BAAA2]">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[#00E5A0] font-bold">
            <motion.span
              className="w-1.5 h-1.5 rounded-full bg-[#00E5A0] shadow-[0_0_6px_#00E5A0]"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 0.75, repeat: Infinity }}
            />
            MASTER BUS
          </span>
          <span className="px-1.5 py-0.5 rounded-[3px] bg-[#18201D] border border-[#1F2A25] text-[#CBD6D0]">
            VOX + SCORE + SFX
          </span>
        </div>
        <span className={cn("font-bold transition-colors", isHovered ? "text-[#63F5C2]" : "text-[#CBD6D0]")}>
          48kHz · -14 LUFS
        </span>
      </div>

      {/* Live Spectrum + Stereo VU Meters */}
      <div className="flex items-center gap-2.5 flex-1 min-h-0 py-1.5">
        <div className="relative flex-1 h-full rounded-[4px] bg-[#121815] border border-[#1F2A25] px-2 py-1.5 flex items-center overflow-hidden">
          <svg viewBox="0 0 280 56" preserveAspectRatio="none" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F5F7F6" />
                <stop offset="35%" stopColor="#63F5C2" />
                <stop offset="100%" stopColor="#00E5A0" />
              </linearGradient>
            </defs>

            <line x1="0" y1="12" x2="280" y2="12" stroke="#1F2A25" strokeWidth="0.75" />
            <line x1="0" y1="28" x2="280" y2="28" stroke="#1F2A25" strokeWidth="1" />
            <line x1="0" y1="44" x2="280" y2="44" stroke="#1F2A25" strokeWidth="0.75" />

            {SPECTRUM_BARS.map((amp, i) => {
              const x = 5 + i * 9.8;
              const baseHalfH = (amp / 100) * 23;
              const minHalfH = Math.max(3, baseHalfH * 0.32);
              const maxHalfH = Math.min(26, baseHalfH * (isHovered ? 1.15 : 1));
              const highlight = i === 7 || i === 10 || i === 14 || i === 17;

              return (
                <motion.rect
                  key={i}
                  x={x - 1.3}
                  width={highlight ? 3 : 2.2}
                  rx="1.2"
                  fill={highlight ? "url(#barGrad)" : "#00E5A0"}
                  fillOpacity={highlight ? 0.95 : i % 2 === 0 ? 0.8 : 0.45}
                  animate={{
                    y: [28 - minHalfH, 28 - maxHalfH, 28 - minHalfH * 1.4, 28 - maxHalfH * 0.8, 28 - minHalfH],
                    height: [minHalfH * 2, maxHalfH * 2, minHalfH * 2.8, maxHalfH * 1.6, minHalfH * 2],
                  }}
                  transition={{
                    duration: isHovered ? 0.6 + (i % 4) * 0.1 : 1.1 + (i % 5) * 0.14,
                    delay: (i % 6) * 0.06,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              );
            })}
          </svg>
        </div>

        {/* Dual L/R VU Tower */}
        <div className="w-11 h-full rounded-[4px] bg-[#121815] border border-[#1F2A25] px-1.5 py-1.5 flex flex-col justify-between items-center text-[7px] text-[#9BAAA2]">
          <div className="w-full flex items-end justify-center gap-1.5 flex-1 pb-1">
            <div className="w-2 h-full rounded-[2px] bg-[#1B2420] overflow-hidden flex flex-col justify-end">
              <motion.div
                className="w-full rounded-[2px] bg-gradient-to-t from-[#00E5A0] via-[#63F5C2] to-[#F5F7F6]"
                animate={{
                  height: isHovered ? ["50%", "96%", "68%", "90%", "55%"] : ["38%", "78%", "52%", "70%", "38%"],
                }}
                transition={{ duration: isHovered ? 0.75 : 1.35, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
            <div className="w-2 h-full rounded-[2px] bg-[#1B2420] overflow-hidden flex flex-col justify-end">
              <motion.div
                className="w-full rounded-[2px] bg-gradient-to-t from-[#00E5A0] via-[#63F5C2] to-[#F5F7F6]"
                animate={{
                  height: isHovered ? ["58%", "88%", "98%", "64%", "74%"] : ["44%", "68%", "82%", "48%", "60%"],
                }}
                transition={{ duration: isHovered ? 0.82 : 1.48, delay: 0.12, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>
          <span className="tracking-wider">L / R</span>
        </div>
      </div>

      {/* Bottom SFX Triggers */}
      <div className="flex items-center justify-between text-[8px] text-[#9BAAA2]">
        <span>-24dB NOISE FLOOR</span>
        <div className="flex items-center gap-1.5 text-[#00E5A0]">
          {["WHOOSH", "HIT", "RISER"].map((fx, i) => (
            <motion.span
              key={fx}
              animate={{ opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 1.5, delay: i * 0.45, repeat: Infinity }}
              className="px-1.5 py-0.5 rounded-[2px] bg-[#151C19] border border-[#1F2A25]"
            >
              {fx}
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  04 / COLOR GRADING — LIVE COLOR WHEELS + 2383 LUT SPLIT WIPE              */
/* -------------------------------------------------------------------------- */

function ColorPreview({ isHovered }: { isHovered: boolean }) {
  return (
    <div className="h-[132px] grid grid-cols-[1.05fr_1.45fr] gap-2.5 items-stretch font-mono select-none">
      {/* 3-Way Color Wheels + Luma S-Curve */}
      <div className="rounded-[4px] bg-[#121815] border border-[#1F2A25] p-2.5 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-[8px] text-[#9BAAA2]">
          <span>WHEELS</span>
          <span className="text-[#00E5A0]">LIFT · GAM · GAIN</span>
        </div>

        {/* 3 Animated DaVinci Color Wheels */}
        <div className="grid grid-cols-3 gap-1.5 items-center py-1">
          {[
            { label: "LIFT", dx: [0, 3, -2, 0], dy: [0, 2, -2, 0] },
            { label: "GAMMA", dx: [0, -3, 2, 0], dy: [0, -2, 2, 0] },
            { label: "GAIN", dx: [0, 2, 3, 0], dy: [0, -3, 1, 0] },
          ].map((wheel, i) => (
            <div key={wheel.label} className="flex flex-col items-center gap-1">
              <div className="relative w-9 h-9 rounded-full border border-[#2A3832] bg-[conic-gradient(from_0deg,#00E5A0_0deg,#1B5E47_120deg,#63F5C2_240deg,#00E5A0_360deg)] p-[2px]">
                <div className="w-full h-full rounded-full bg-[#090D0B]/90 flex items-center justify-center relative">
                  <motion.span
                    className="w-2 h-2 rounded-full bg-[#00E5A0] shadow-[0_0_6px_#00E5A0]"
                    animate={{ x: wheel.dx, y: wheel.dy }}
                    transition={{
                      duration: isHovered ? 1.4 : 2.8,
                      delay: i * 0.25,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </div>
              </div>
              <span className="text-[7px] text-[#9BAAA2]">{wheel.label}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[8px] text-[#9BAAA2]">
          <span>LUMA S-CURVE</span>
          <span className="text-[#63F5C2]">ACTIVE</span>
        </div>
      </div>

      {/* LOG -> Kodak 2383 Print LUT Live Split Wipe */}
      <div className="rounded-[4px] bg-[#121815] border border-[#1F2A25] p-2.5 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-[8px]">
          <span className="text-[#9BAAA2]">CAMERA LOG</span>
          <span className={cn("font-bold transition-colors", isHovered ? "text-[#63F5C2]" : "text-[#00E5A0]")}>
            2383 PRINT LUT
          </span>
        </div>

        {/* Dramatic Split-Screen Wipe Bar */}
        <div className="relative h-12 rounded-[4px] overflow-hidden border border-[#2A3832] bg-[#18201D]">
          {/* Base: Flat Desaturated Camera LOG */}
          <div
            className="absolute inset-0 flex items-center justify-between px-2.5 text-[8px] text-[#9BAAA2]"
            style={{
              background: "linear-gradient(90deg, #2D3531 0%, #58635D 55%, #848F89 100%)",
            }}
          >
            <span>FLAT LOG</span>
            <span className="opacity-60">RAW</span>
          </div>

          {/* Revealed: Rich Graded Kodak 2383 Print LUT */}
          <motion.div
            className="absolute inset-0 overflow-hidden"
            animate={{
              clipPath: isHovered
                ? ["inset(0 82% 0 0)", "inset(0 6% 0 0)", "inset(0 82% 0 0)"]
                : ["inset(0 72% 0 0)", "inset(0 16% 0 0)", "inset(0 72% 0 0)"],
            }}
            transition={{ duration: isHovered ? 2 : 3.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <div
              className="w-full h-full flex items-center justify-between px-2.5 text-[8px] font-bold"
              style={{
                background:
                  "linear-gradient(90deg, #060A08 0%, #0E3E2D 38%, #00E5A0 78%, #F5F7F6 100%)",
              }}
            >
              <span className="text-[#00E5A0]">2383 LUT</span>
              <span className="text-[#090D0B]">GRADED</span>
            </div>
          </motion.div>

          {/* Glowing Vertical Wipe Scanner */}
          <motion.div
            className="absolute top-0 bottom-0 w-[2px] bg-[#63F5C2] shadow-[0_0_12px_#00E5A0]"
            animate={{
              left: isHovered ? ["18%", "94%", "18%"] : ["28%", "84%", "28%"],
            }}
            transition={{ duration: isHovered ? 2 : 3.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="flex items-center justify-between text-[8px] text-[#9BAAA2]">
          <span>REC.709 · 10-BIT</span>
          <span className="inline-flex items-center gap-1 text-[#CBD6D0]">
            <motion.span
              className="w-1.5 h-1.5 rounded-full bg-[#00E5A0]"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
            SKIN TONE LOCK
          </span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  MAIN SECTION                                                              */
/* -------------------------------------------------------------------------- */

export function ServicesSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const suites: ServiceSuite[] = [
    {
      number: "01",
      title: "Video",
      highlight: "Editing",
      tagline:
        "Fast cuts, hook structure, and smooth transitions that eliminate all boring pauses.",
      renderIcon: (isHovered) => <SuiteIconEditing isHovered={isHovered} />,
      software: "Premiere / DaVinci",
      tags: ["Fast Pacing", "Hook Structure", "Zero Dead Air", "Smooth Flow"],
      renderPreview: (isHovered) => <TimelinePreview isHovered={isHovered} />,
    },
    {
      number: "02",
      title: "Captions &",
      highlight: "Motion",
      tagline:
        "Eye-catching animated subtitles, on-screen callouts, and clean motion graphics.",
      renderIcon: (isHovered) => <SuiteIconMotion isHovered={isHovered} />,
      software: "After Effects",
      tags: ["Animated Subtitles", "Custom Graphics", "Popups & Icons", "High Retention"],
      renderPreview: (isHovered) => <MotionPreview isHovered={isHovered} />,
    },
    {
      number: "03",
      title: "Sound",
      highlight: "Design",
      tagline:
        "Clear voice audio, punchy sound effects (whooshes, pops, impacts), and balanced music.",
      renderIcon: (isHovered) => <SuiteIconSound isHovered={isHovered} />,
      software: "Pro Audio Mix",
      tags: ["Voice Clean-up", "Sound Effects", "Background Music", "Balanced Levels"],
      renderPreview: (isHovered) => <SoundPreview isHovered={isHovered} />,
    },
    {
      number: "04",
      title: "Color",
      highlight: "Grading",
      tagline:
        "Rich, cinematic color adjustments that make your camera footage look vibrant and professional.",
      renderIcon: (isHovered) => <SuiteIconColor isHovered={isHovered} />,
      software: "DaVinci Resolve",
      tags: ["Cinematic Grade", "Vibrant Colors", "Skin Tone Fix", "4K Export"],
      renderPreview: (isHovered) => <ColorPreview isHovered={isHovered} />,
    },
  ];

  return (
    <section
      className="section-editorial bg-[#090D0B] relative overflow-hidden border-b border-[#1F2A25]"
      id="services"
      aria-labelledby="services-title"
    >
      <div className="container-editorial relative z-10">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14 pb-6 border-b border-[#1F2A25]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[5px] bg-[#151C19] border border-[#1F2A25] mb-4 type-timecode text-[#CBD6D0]">
              <span className="text-[#00E5A0] font-bold">04</span>
              <span className="text-[#2A3832]">/</span>
              <span>SERVICES</span>
            </div>

            <h2 id="services-title" className="type-section-title text-[#F5F7F6]">
              WHAT WE <br />
              <span className="font-editorial text-[#00E5A0] lowercase">
                do.
              </span>
            </h2>
          </div>

          <p className="type-body text-[#CBD6D0] max-w-md md:text-right">
            Everything you need to turn raw video files into polished, high-performing content.
          </p>
        </div>

        {/* ARCHITECTURAL 2x2 EDITORIAL GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 rounded-[10px] bg-[#151C19] border border-[#2A3832] overflow-hidden">
          {suites.map((suite, idx) => {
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
                  "group p-7 sm:p-9 lg:p-10 flex flex-col justify-between transition-colors duration-300 relative hover:bg-[#1B2420]",
                  idx < 2 && "border-b border-[#1F2A25]",
                  idx === 2 && "border-b md:border-b-0 border-[#1F2A25]",
                  idx % 2 === 0 && "md:border-r md:border-[#1F2A25]"
                )}
              >
                {/* Top Accent Bar */}
                <span
                  className={cn(
                    "absolute top-0 left-0 h-[2px] bg-[#00E5A0] transition-all duration-300",
                    isHovered ? "w-16 shadow-[0_0_8px_#00E5A0]" : "w-6 opacity-60"
                  )}
                />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="type-timecode text-[#00E5A0] font-bold">
                      {suite.number} / SUITE
                    </span>
                    <span className="px-2.5 py-1 rounded-[4px] bg-[#090D0B] border border-[#1F2A25] text-[10px] font-mono text-[#9BAAA2]">
                      {suite.software}
                    </span>
                  </div>

                  <div className="flex items-center gap-3.5 mb-3">
                    <div className="w-9 h-9 rounded-[5px] bg-[#1B2420] text-[#00E5A0] border border-[#2A3832] flex items-center justify-center group-hover:bg-[#00E5A0] group-hover:text-[#090D0B] group-hover:border-[#00E5A0] group-hover:shadow-[0_0_16px_rgba(0,229,160,0.35)] transition-all duration-200 shrink-0">
                      {suite.renderIcon(isHovered)}
                    </div>
                    <h3 className="type-card-title text-[#F5F7F6]">
                      {suite.title}{" "}
                      <span className="font-editorial text-[#00E5A0]">{suite.highlight}</span>
                    </h3>
                  </div>

                  <p className="text-sm sm:text-[15px] text-[#CBD6D0] font-sans leading-relaxed mb-7">
                    {suite.tagline}
                  </p>
                </div>

                <div>
                  <div className="mb-5 p-3 rounded-[6px] bg-[#090D0B] border border-[#1F2A25] group-hover:border-[#2A3832] transition-colors duration-300">
                    {suite.renderPreview(isHovered)}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-[#1F2A25]">
                    {suite.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-[4px] bg-[#090D0B] border border-[#1F2A25] text-[10px] font-mono text-[#9BAAA2] group-hover:text-[#CBD6D0] transition-colors duration-200"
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
