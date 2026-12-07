"use client";

import React from "react";
import Link from "next/link";
import { Film, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#090909] text-[#F5F0E8] flex flex-col items-center justify-center p-6 select-none font-mono">
      <div className="w-full max-w-lg bg-[#111111] border border-[#303030] rounded-[10px] p-8 sm:p-10 text-center relative overflow-hidden">
        <div className="w-14 h-14 rounded-[8px] bg-[#181818] border border-[#303030] flex items-center justify-center text-[#C49A5A] mx-auto mb-6">
          <Film className="w-7 h-7" />
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[#181818] border border-[#C96860]/40 text-[#C96860] text-[11px] font-bold uppercase tracking-[0.14em] mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C96860]" />
          <span>404 · MISSING CLIP</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#F5F0E8] mb-3">
          Off-Line Media
        </h1>
        <p className="text-sm text-[#C1BBB2] leading-relaxed mb-8 font-sans max-w-sm mx-auto">
          The requested reel or project sequence does not exist or has been archived from the timeline.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto px-6 py-3.5 rounded-[5px] bg-[#C49A5A] hover:bg-[#D6B477] active:bg-[#A98245] text-[#090909] font-sans font-semibold text-xs uppercase tracking-[0.08em] transition-colors flex items-center justify-center gap-2 min-h-[44px]"
          >
            <Home className="w-4 h-4" />
            <span>Return to Portfolio</span>
          </Link>

          <button
            type="button"
            onClick={() => window.history.back()}
            className="w-full sm:w-auto px-6 py-3.5 rounded-[5px] bg-[#181818] hover:bg-[#222222] border border-[#303030] hover:border-[#665238] text-[#F5F0E8] font-sans font-medium text-xs uppercase tracking-[0.08em] transition-colors flex items-center justify-center gap-2 min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4 text-[#C49A5A]" />
            <span>Go Back</span>
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-[#242424] text-[10px] text-[#888078] flex items-center justify-between">
          <span>TC: 00:04:04:00</span>
          <span className="text-[#C49A5A]">ZENITH POST-PRODUCTION</span>
        </div>
      </div>
    </div>
  );
}
