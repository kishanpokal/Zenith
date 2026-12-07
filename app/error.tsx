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
    <div className="min-h-screen bg-[#090D0B] text-[#F5F7F6] flex flex-col items-center justify-center p-6 select-none font-mono">
      <div className="w-full max-w-md bg-[#151C19] border border-[#2A3832] rounded-[10px] p-8 text-center">
        <div className="w-12 h-12 rounded-[8px] bg-[#1B2420] border border-[#C96860]/50 flex items-center justify-center text-[#C96860] mx-auto mb-5">
          <AlertCircle className="w-6 h-6" />
        </div>

        <div className="text-[10px] text-[#00E5A0] uppercase tracking-[0.16em] mb-2">
          STUDIO ENGINE INTERRUPTION
        </div>
        <h2 className="font-display text-3xl font-medium text-[#F5F7F6] mb-3">
          Playback Stalled
        </h2>
        <p className="text-sm text-[#CBD6D0] leading-relaxed mb-6 font-sans">
          An unexpected interruption occurred in the timeline rendering engine. You can reset the stage or return to the top of the portfolio.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:flex-1 py-3 px-4 rounded-[5px] bg-[#00E5A0] hover:bg-[#63F5C2] text-[#090D0B] font-sans font-semibold text-xs uppercase tracking-[0.08em] transition-colors flex items-center justify-center gap-2 min-h-[44px]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Stage</span>
          </button>

          <Link
            href="/"
            className="w-full sm:flex-1 py-3 px-4 rounded-[5px] bg-[#1B2420] hover:bg-[#222D28] border border-[#2A3832] text-[#F5F7F6] font-sans font-medium text-xs uppercase tracking-[0.08em] transition-colors flex items-center justify-center gap-2 min-h-[44px]"
          >
            <Home className="w-3.5 h-3.5 text-[#00E5A0]" />
            <span>Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
