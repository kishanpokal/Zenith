"use client";

import React, { useEffect } from "react";
import { Project } from "@/data/projects";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { CustomVideoStage } from "@/components/cinema-player/custom-video-stage";
import { cn } from "@/lib/utils";

interface VideoLightboxProps {
  project: Project | null;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
}

export function VideoLightbox({ project, onClose, onNext, onPrev }: VideoLightboxProps) {
  useEffect(() => {
    if (!project) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && onNext) onNext();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose, onNext, onPrev]);

  if (!project) return null;

  const isVertical = project.aspectRatio === "9:16";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Project playback: ${project.title}`}
      className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6 bg-[#090D0B]/95 select-none overflow-y-auto"
      onClick={onClose}
    >
      {/* Controls */}
      <div className="fixed top-3.5 right-3.5 sm:top-5 sm:right-5 z-50 flex items-center gap-2">
        {onPrev && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-[5px] bg-[#1B2420] hover:bg-[#222D28] border border-[#2A3832] hover:border-[#1B5E47] text-[#F5F7F6] flex items-center justify-center transition-colors"
            title="Previous project (←)"
            aria-label="Previous project"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}

        {onNext && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-[5px] bg-[#1B2420] hover:bg-[#222D28] border border-[#2A3832] hover:border-[#1B5E47] text-[#F5F7F6] flex items-center justify-center transition-colors"
            title="Next project (→)"
            aria-label="Next project"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={onClose}
          className="h-11 min-w-[44px] min-h-[44px] px-4 rounded-[5px] bg-[#1B2420] hover:bg-[#00E5A0] border border-[#1B5E47] hover:border-[#00E5A0] text-[#00E5A0] hover:text-[#090D0B] font-mono text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          title="Close viewer (ESC)"
          aria-label="Close video player"
        >
          <X className="w-4 h-4" />
          <span className="hidden sm:inline">CLOSE</span>
        </button>
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "relative my-auto mx-auto w-full",
          isVertical
            ? "max-w-[390px]"
            : "max-w-5xl px-2 sm:px-6"
        )}
      >
        <div className="bg-[#151C19] border border-[#2A3832] rounded-[10px] overflow-hidden p-3 sm:p-4">
          <CustomVideoStage
            youtubeId={project.youtubeId}
            videoSrc={project.videoSrc}
            thumbnail={project.thumbnail}
            title={project.title}
            aspectRatio={project.aspectRatio}
            timecode={project.timecode}
            duration={project.duration}
            mode="lightbox"
          />
        </div>
      </div>
    </div>
  );
}
