"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RotateCcw, Home } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Studio Application Error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#090909] text-[#F5F0E8] flex flex-col items-center justify-center p-6 select-none font-mono">
      <div className="w-full max-w-md bg-[#111111] border border-[#303030] rounded-[10px] p-8 text-center">
        <div className="w-12 h-12 rounded-[8px] bg-[#181818] border border-[#C96860]/50 flex items-center justify-center text-[#C96860] mx-auto mb-5">
          <AlertCircle className="w-6 h-6" />
        </div>

        <div className="text-[10px] text-[#C49A5A] uppercase tracking-[0.16em] mb-2">
          STUDIO ENGINE INTERRUPTION
        </div>
        <h2 className="font-display text-3xl font-medium text-[#F5F0E8] mb-3">
          Playback Stalled
        </h2>
        <p className="text-sm text-[#C1BBB2] leading-relaxed mb-6 font-sans">
          An unexpected interruption occurred in the timeline rendering engine. You can reset the stage or return to the top of the portfolio.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:flex-1 py-3 px-4 rounded-[5px] bg-[#C49A5A] hover:bg-[#D6B477] text-[#090909] font-sans font-semibold text-xs uppercase tracking-[0.08em] transition-colors flex items-center justify-center gap-2 min-h-[44px]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Stage</span>
          </button>

          <Link
            href="/"
            className="w-full sm:flex-1 py-3 px-4 rounded-[5px] bg-[#181818] hover:bg-[#222222] border border-[#303030] text-[#F5F0E8] font-sans font-medium text-xs uppercase tracking-[0.08em] transition-colors flex items-center justify-center gap-2 min-h-[44px]"
          >
            <Home className="w-3.5 h-3.5 text-[#C49A5A]" />
            <span>Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
