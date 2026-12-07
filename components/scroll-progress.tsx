"use client";

import React, { useState, useEffect } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";

export function ScrollProgressBar() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  const [percent, setPercent] = useState(0);
  const [timecode, setTimecode] = useState("00:00:00:00");

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      const pct = Math.round(latest * 100);
      setPercent(pct);

      const totalFrames = Math.floor(latest * 1440);
      const frames = totalFrames % 24;
      const seconds = Math.floor(totalFrames / 24) % 60;
      const minutes = Math.floor(totalFrames / (24 * 60));

      const mm = String(minutes).padStart(2, "0");
      const ss = String(seconds).padStart(2, "0");
      const ff = String(frames).padStart(2, "0");
      setTimecode(`00:${mm}:${ss}:${ff}`);
    });
  }, [scrollYProgress]);

  return (
    <>
      {/* 1px Champagne Gold Scrubber at very top */}
      <div className="fixed top-0 left-0 right-0 z-[60] pointer-events-none select-none">
        <div className="w-full h-[1px] bg-[#1F2A25] relative">
          <motion.div
            className="absolute top-0 left-0 bottom-0 bg-[#00E5A0] origin-left"
            style={{ scaleX: shouldReduceMotion ? scrollYProgress : scaleX, right: 0 }}
          />
        </div>
      </div>

      {/* Minimal NLE Transport Readout (Desktop Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 pointer-events-none select-none hidden lg:flex items-center">
        <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-[5px] bg-[#151C19]/95 backdrop-blur-md border border-[#2A3832] text-[10px] font-mono tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00E5A0]" />
          <span className="text-[#9BAAA2]">TC</span>
          <span className="text-[#F5F7F6] tabular-nums">{timecode}</span>
          <span className="text-[#2A3832]">|</span>
          <span className="text-[#00E5A0] tabular-nums">{percent}%</span>
        </div>
      </div>
    </>
  );
}
