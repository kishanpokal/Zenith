"use client";

import React, { useEffect } from "react";
import { AlertCircle, RotateCcw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global Layout Error:", error);
  }, [error]);

  return (
    <html lang="en" className="dark">
      <body className="bg-[#090D0B] text-[#F5F7F6] min-h-screen flex items-center justify-center p-6 font-mono">
        <div className="w-full max-w-md bg-[#151C19] border border-[#2A3832] rounded-[10px] p-8 text-center">
          <div className="w-12 h-12 rounded-[8px] bg-[#1B2420] border border-[#C96860]/50 flex items-center justify-center text-[#C96860] mx-auto mb-5">
            <AlertCircle className="w-6 h-6" />
          </div>

          <h2 className="font-display text-3xl font-medium text-[#F5F7F6] mb-2">
            System Reset Required
          </h2>
          <p className="text-sm text-[#CBD6D0] mb-6 font-sans">
            A critical rendering interruption was caught by the root error boundary.
          </p>

          <button
            type="button"
            onClick={() => reset()}
            className="w-full py-3 px-4 rounded-[5px] bg-[#00E5A0] hover:bg-[#63F5C2] text-[#090D0B] font-sans font-semibold text-xs uppercase tracking-[0.08em] flex items-center justify-center gap-2 min-h-[44px]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reload Studio Engine</span>
          </button>
        </div>
      </body>
    </html>
  );
}
