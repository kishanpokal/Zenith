"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function CinematicPreloader() {
  const [progress, setProgress] = useState(0);
  const [isSplitting, setIsSplitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const hasCompletedRef = useRef(false);

  const handleComplete = useCallback(() => {
    if (hasCompletedRef.current) return;
    hasCompletedRef.current = true;
    setIsSplitting(true);
    try {
      sessionStorage.setItem("zenith_preloader_shown", "true");
    } catch {}
    setTimeout(() => {
      setIsComplete(true);
    }, 420);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const alreadyShown = sessionStorage.getItem("zenith_preloader_shown");
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (alreadyShown || reducedMotion) {
          hasCompletedRef.current = true;
          setIsComplete(true);
          return;
        }
      } catch {}
    }

    const duration = 1100;
    const startTime = performance.now();

    const interval = setInterval(() => {
      const elapsed = performance.now() - startTime;
      const rawPct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(rawPct);

      if (rawPct >= 100) {
        clearInterval(interval);
        handleComplete();
      }
    }, 24);

    const safetyTimer = setTimeout(() => {
      clearInterval(interval);
      handleComplete();
    }, 1700);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        handleComplete();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearInterval(interval);
      clearTimeout(safetyTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleComplete]);

  if (isComplete) {
    return null;
  }

  const totalFrames = Math.floor((progress / 100) * 48);
  const seconds = Math.floor(totalFrames / 24);
  const frames = totalFrames % 24;
  const smpte = `00:00:${String(seconds).padStart(2, "0")}:${String(frames).padStart(2, "0")}`;

  let statusText = "LOADING REELS";
  if (progress >= 35 && progress < 70) {
    statusText = "ASSEMBLING CUTS";
  } else if (progress >= 70 && progress < 98) {
    statusText = "CALIBRATING GRADE";
  } else if (progress >= 98) {
    statusText = "READY TO SCREEN";
  }

  return (
    <div
      id="zenith-preloader"
      onClick={handleComplete}
      className="fixed inset-0 z-[99999] select-none overflow-hidden bg-[#090D0B] cursor-pointer"
      title="Click to skip"
    >
      {/* TOP LETTERBOX HALF */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: isSplitting ? "-100%" : 0 }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        className="absolute top-0 inset-x-0 h-1/2 bg-[#090D0B] border-b border-[#1F2A25] flex flex-col justify-between p-6 sm:p-10 pointer-events-auto"
      >
        <div className="flex items-center justify-between text-[11px] font-mono tracking-widest">
          <div className="flex items-center gap-3">
            <span className="text-[#00E5A0] text-sm select-none">┌</span>
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-[4px] bg-[#151C19] border border-[#2A3832]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C96860] animate-pulse-record" />
              <span className="text-[#F5F7F6] font-bold uppercase tracking-widest text-[10px]">
                REC
              </span>
            </div>
            <span className="text-[#9BAAA2] hidden sm:inline">24.00 FPS</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleComplete();
              }}
              className="text-[#CBD6D0] hover:text-[#00E5A0] transition-colors text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-[4px] bg-[#1B2420] border border-[#2A3832]"
            >
              SKIP
            </button>
            <span className="text-[#9BAAA2] text-[10px] hidden sm:inline">
              4K MASTER
            </span>
            <span className="text-[#00E5A0] text-sm select-none">┐</span>
          </div>
        </div>

        <div className="text-center pb-2">
          <div className="inline-flex items-center gap-2 text-[10px] font-mono text-[#00E5A0] uppercase tracking-[0.28em] mb-1.5">
            <span className="w-1 h-1 rounded-full bg-[#00E5A0]" />
            <span>POST-PRODUCTION HOUSE</span>
          </div>
          <h1 className="font-display font-medium text-3xl sm:text-5xl text-[#F5F7F6] tracking-tight">
            ZENITH <span className="italic text-[#00E5A0]">editorial.</span>
          </h1>
        </div>
      </motion.div>

      {/* BOTTOM LETTERBOX HALF */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: isSplitting ? "100%" : 0 }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        className="absolute bottom-0 inset-x-0 h-1/2 bg-[#090D0B] border-t border-[#1F2A25] flex flex-col justify-between p-6 sm:p-10 pointer-events-auto"
      >
        <div className="text-center pt-3">
          <div className="font-mono text-2xl sm:text-4xl font-bold tracking-wider text-[#F5F7F6] tabular-nums mb-1">
            {smpte}
          </div>
          <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#9BAAA2] flex items-center justify-center gap-2">
            <span className="text-[#00E5A0]">TIMELINE HEAD</span>
            <span className="text-[#2A3832]">|</span>
            <span>{progress}%</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#9BAAA2]">
            <span className="text-[#00E5A0] tracking-wider">
              {statusText}
            </span>
            <span className="hidden sm:inline">
              PRORES 422 HQ · REC.709
            </span>
          </div>

          <div className="relative p-2 rounded-[5px] bg-[#151C19] border border-[#1F2A25]">
            <div className="flex justify-between items-center px-1 mb-1.5 opacity-40">
              {Array.from({ length: 25 }).map((_, i) => (
                <span
                  key={i}
                  className={`w-[1px] ${i % 6 === 0 ? "h-2.5 bg-[#00E5A0]" : "h-1 bg-[#9BAAA2]"}`}
                />
              ))}
            </div>

            <div className="relative h-[2px] bg-[#1F2A25] overflow-hidden">
              <div
                className="absolute top-0 left-0 bottom-0 bg-[#00E5A0] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-[#00E5A0] select-none pt-1">
            <span>└</span>
            <span className="text-[9px] font-mono text-[#9BAAA2] uppercase tracking-[0.25em]">
              ACTION SAFE · 90%
            </span>
            <span>┘</span>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isSplitting && (
          <motion.div
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 1, opacity: [1, 0.7, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="absolute top-1/2 left-0 right-0 h-[1px] bg-[#00E5A0] z-50 origin-center"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
