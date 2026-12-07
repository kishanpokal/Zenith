"use client";

import React from "react";
import Link from "next/link";
import { Film, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#090D0B] text-[#F5F7F6] flex flex-col items-center justify-center p-6 select-none font-mono">
      <div className="w-full max-w-lg bg-[#151C19] border border-[#2A3832] rounded-[10px] p-8 sm:p-10 text-center relative overflow-hidden">
        <div className="w-14 h-14 rounded-[8px] bg-[#1B2420] border border-[#2A3832] flex items-center justify-center text-[#00E5A0] mx-auto mb-6">
          <Film className="w-7 h-7" />
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[#1B2420] border border-[#C96860]/40 text-[#C96860] text-[11px] font-bold uppercase tracking-[0.14em] mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C96860]" />
          <span>404 · MISSING CLIP</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#F5F7F6] mb-3">
          Off-Line Media
        </h1>
        <p className="text-sm text-[#CBD6D0] leading-relaxed mb-8 font-sans max-w-sm mx-auto">
          The requested reel or project sequence does not exist or has been archived from the timeline.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto px-6 py-3.5 rounded-[5px] bg-[#00E5A0] hover:bg-[#63F5C2] active:bg-[#00B880] text-[#090D0B] font-sans font-semibold text-xs uppercase tracking-[0.08em] transition-colors flex items-center justify-center gap-2 min-h-[44px]"
          >
            <Home className="w-4 h-4" />
            <span>Return to Portfolio</span>
          </Link>

          <button
            type="button"
            onClick={() => window.history.back()}
            className="w-full sm:w-auto px-6 py-3.5 rounded-[5px] bg-[#1B2420] hover:bg-[#222D28] border border-[#2A3832] hover:border-[#1B5E47] text-[#F5F7F6] font-sans font-medium text-xs uppercase tracking-[0.08em] transition-colors flex items-center justify-center gap-2 min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4 text-[#00E5A0]" />
            <span>Go Back</span>
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-[#1F2A25] text-[10px] text-[#9BAAA2] flex items-center justify-between">
          <span>TC: 00:04:04:00</span>
          <span className="text-[#00E5A0]">ZENITH POST-PRODUCTION</span>
        </div>
      </div>
    </div>
  );
}
