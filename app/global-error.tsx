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
      <body className="bg-[#090909] text-[#F5F0E8] min-h-screen flex items-center justify-center p-6 font-mono">
        <div className="w-full max-w-md bg-[#111111] border border-[#303030] rounded-[10px] p-8 text-center">
          <div className="w-12 h-12 rounded-[8px] bg-[#181818] border border-[#C96860]/50 flex items-center justify-center text-[#C96860] mx-auto mb-5">
            <AlertCircle className="w-6 h-6" />
          </div>

          <h2 className="font-display text-3xl font-medium text-[#F5F0E8] mb-2">
            System Reset Required
          </h2>
          <p className="text-sm text-[#C1BBB2] mb-6 font-sans">
            A critical rendering interruption was caught by the root error boundary.
          </p>

          <button
            type="button"
            onClick={() => reset()}
            className="w-full py-3 px-4 rounded-[5px] bg-[#C49A5A] hover:bg-[#D6B477] text-[#090909] font-sans font-semibold text-xs uppercase tracking-[0.08em] flex items-center justify-center gap-2 min-h-[44px]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reload Studio Engine</span>
          </button>
        </div>
      </body>
    </html>
  );
}
