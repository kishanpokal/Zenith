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
      className="fixed inset-0 z-[99999] select-none overflow-hidden bg-[#090909] cursor-pointer"
      title="Click to skip"
    >
      {/* TOP LETTERBOX HALF */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: isSplitting ? "-100%" : 0 }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        className="absolute top-0 inset-x-0 h-1/2 bg-[#090909] border-b border-[#242424] flex flex-col justify-between p-6 sm:p-10 pointer-events-auto"
      >
        <div className="flex items-center justify-between text-[11px] font-mono tracking-widest">
          <div className="flex items-center gap-3">
            <span className="text-[#C49A5A] text-sm select-none">┌</span>
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-[4px] bg-[#111111] border border-[#303030]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C96860] animate-pulse-record" />
              <span className="text-[#F5F0E8] font-bold uppercase tracking-widest text-[10px]">
                REC
              </span>
            </div>
            <span className="text-[#888078] hidden sm:inline">24.00 FPS</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleComplete();
              }}
              className="text-[#C1BBB2] hover:text-[#C49A5A] transition-colors text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-[4px] bg-[#181818] border border-[#303030]"
            >
              SKIP
            </button>
            <span className="text-[#888078] text-[10px] hidden sm:inline">
              4K MASTER
            </span>
            <span className="text-[#C49A5A] text-sm select-none">┐</span>
          </div>
        </div>

        <div className="text-center pb-2">
          <div className="inline-flex items-center gap-2 text-[10px] font-mono text-[#C49A5A] uppercase tracking-[0.28em] mb-1.5">
            <span className="w-1 h-1 rounded-full bg-[#C49A5A]" />
            <span>POST-PRODUCTION HOUSE</span>
          </div>
          <h1 className="font-display font-medium text-3xl sm:text-5xl text-[#F5F0E8] tracking-tight">
            ZENITH <span className="italic text-[#C49A5A]">editorial.</span>
          </h1>
        </div>
      </motion.div>

      {/* BOTTOM LETTERBOX HALF */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: isSplitting ? "100%" : 0 }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        className="absolute bottom-0 inset-x-0 h-1/2 bg-[#090909] border-t border-[#242424] flex flex-col justify-between p-6 sm:p-10 pointer-events-auto"
      >
        <div className="text-center pt-3">
          <div className="font-mono text-2xl sm:text-4xl font-bold tracking-wider text-[#F5F0E8] tabular-nums mb-1">
            {smpte}
          </div>
          <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#888078] flex items-center justify-center gap-2">
            <span className="text-[#C49A5A]">TIMELINE HEAD</span>
            <span className="text-[#303030]">|</span>
            <span>{progress}%</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#888078]">
            <span className="text-[#C49A5A] tracking-wider">
              {statusText}
            </span>
            <span className="hidden sm:inline">
              PRORES 422 HQ · REC.709
            </span>
          </div>

          <div className="relative p-2 rounded-[5px] bg-[#111111] border border-[#242424]">
            <div className="flex justify-between items-center px-1 mb-1.5 opacity-40">
              {Array.from({ length: 25 }).map((_, i) => (
                <span
                  key={i}
                  className={`w-[1px] ${i % 6 === 0 ? "h-2.5 bg-[#C49A5A]" : "h-1 bg-[#888078]"}`}
                />
              ))}
            </div>

            <div className="relative h-[2px] bg-[#242424] overflow-hidden">
              <div
                className="absolute top-0 left-0 bottom-0 bg-[#C49A5A] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-[#C49A5A] select-none pt-1">
            <span>└</span>
            <span className="text-[9px] font-mono text-[#888078] uppercase tracking-[0.25em]">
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
            className="absolute top-1/2 left-0 right-0 h-[1px] bg-[#C49A5A] z-50 origin-center"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
