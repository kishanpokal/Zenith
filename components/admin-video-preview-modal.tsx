"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "@/data/projects";
import {
  X,
  ExternalLink,
  Eye,
  EyeOff,
  Edit3,
  Copy,
  Check,
  Film,
  Scissors,
  Sparkles,
  Layers,
  Smartphone,
  Monitor,
} from "lucide-react";

interface AdminVideoPreviewModalProps {
  project: Project | null;
  onClose: () => void;
  onEdit?: (project: Project) => void;
  onTogglePublish?: (project: Project) => void;
}

export function AdminVideoPreviewModal({
  project,
  onClose,
  onEdit,
  onTogglePublish,
}: AdminVideoPreviewModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!project) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) {
    return <AnimatePresence>{null}</AnimatePresence>;
  }

  const isVertical = project.aspectRatio === "9:16";
  const isPublished = project.published !== false;
  const youtubeUrl = project.youtubeId
    ? `https://www.youtube.com/watch?v=${project.youtubeId}`
    : project.videoSrc;

  const handleCopyLink = () => {
    if (youtubeUrl) {
      navigator.clipboard.writeText(youtubeUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        key={`preview-${project.id}`}
        role="dialog"
        aria-modal="true"
        aria-label={`Preview ${project.title}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        style={{ backgroundColor: "var(--adm-backdrop)" }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 6, scale: 0.96 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-5xl bg-[var(--adm-surface)] border border-[var(--adm-border-strong)] rounded-[10px] shadow-[var(--adm-shadow-lg)] overflow-hidden flex flex-col my-auto max-h-[92vh]"
        >
        {/* Header */}
        <header className="px-5 py-4 border-b border-[var(--adm-border)] bg-[var(--adm-bg-subtle)] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[var(--adm-accent-soft)] border border-[var(--adm-accent-border)] flex items-center justify-center text-[var(--adm-accent)] shrink-0">
              <Film className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-semibold text-base sm:text-lg text-[var(--adm-text)] truncate">
                  {project.title}
                </h2>
                <span className="px-2 py-0.5 rounded-md bg-[var(--adm-accent-soft)] text-[var(--adm-accent)] text-xs font-medium">
                  {project.category === "Short-Form / Reel"
                    ? "Shorts & Reels"
                    : project.category}
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[var(--adm-surface-2)] border border-[var(--adm-border)] text-xs text-[var(--adm-text-2)] font-mono">
                  {isVertical ? (
                    <Smartphone className="w-3 h-3" />
                  ) : (
                    <Monitor className="w-3 h-3" />
                  )}
                  <span>{project.aspectRatio}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {youtubeUrl && (
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex adm-btn-secondary min-h-[36px] py-1.5 px-3 text-xs"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>YouTube</span>
              </a>
            )}

            {onEdit && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEdit(project);
                }}
                className="hidden sm:inline-flex adm-btn-primary min-h-[36px] py-1.5 px-3.5 text-xs"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Details</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="p-2 rounded-lg bg-[var(--adm-surface-2)] hover:bg-[var(--adm-hover)] border border-[var(--adm-border)] text-[var(--adm-text-2)] hover:text-[var(--adm-text)] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Video Stage */}
          <div
            className={`w-full flex flex-col items-center justify-center ${
              isVertical ? "lg:col-span-5" : "lg:col-span-7"
            }`}
          >
            <div
              className={`relative w-full rounded-xl overflow-hidden bg-black border border-[var(--adm-border-strong)] shadow-lg flex items-center justify-center ${
                isVertical
                  ? "aspect-[9/16] max-h-[68vh] max-w-[360px] mx-auto"
                  : "aspect-video w-full"
              }`}
            >
              {project.youtubeId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                  title={project.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : project.videoSrc ? (
                <video
                  src={project.videoSrc}
                  controls
                  autoPlay
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center p-8 text-white/50 text-xs">
                  No video source configured for this item.
                </div>
              )}
            </div>
          </div>

          {/* Inspector Details */}
          <div
            className={`w-full space-y-4 ${
              isVertical ? "lg:col-span-7" : "lg:col-span-5"
            }`}
          >
            {/* Visibility Banner */}
            <div
              className="p-4 rounded-xl border flex items-center justify-between gap-3"
              style={{
                backgroundColor: isPublished
                  ? "var(--adm-success-soft)"
                  : "var(--adm-warning-soft)",
                borderColor: isPublished
                  ? "var(--adm-success-border)"
                  : "var(--adm-warning-border)",
              }}
            >
              <div className="flex items-start gap-2.5">
                {isPublished ? (
                  <Eye className="w-4 h-4 text-[var(--adm-success)] shrink-0 mt-0.5" />
                ) : (
                  <EyeOff className="w-4 h-4 text-[var(--adm-warning)] shrink-0 mt-0.5" />
                )}
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-wide"
                    style={{
                      color: isPublished
                        ? "var(--adm-success)"
                        : "var(--adm-warning)",
                    }}
                  >
                    {isPublished ? "Live on Public Website" : "Hidden Draft"}
                  </p>
                  <p className="text-xs text-[var(--adm-text-2)] mt-0.5">
                    {isPublished
                      ? "Visitors can see and play this video on your portfolio."
                      : "Only visible inside this admin console."}
                  </p>
                </div>
              </div>

              {onTogglePublish && (
                <button
                  type="button"
                  onClick={() => onTogglePublish(project)}
                  className="adm-btn-secondary min-h-[34px] py-1 px-3 text-xs shrink-0"
                >
                  {isPublished ? "Make Draft" : "Publish Live"}
                </button>
              )}
            </div>

            {/* Technical Specs */}
            <div className="adm-card-nested p-4 space-y-3">
              <h4 className="text-xs font-semibold text-[var(--adm-accent)] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Video Details</span>
              </h4>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[var(--adm-muted)] block">Client / Channel</span>
                  <span className="font-medium text-[var(--adm-text)]">
                    {project.clientContext || "Zenith Studio"}
                  </span>
                </div>
                <div>
                  <span className="text-[var(--adm-muted)] block">Duration</span>
                  <span className="font-medium font-mono text-[var(--adm-text)]">
                    {project.duration || "0:30"}
                  </span>
                </div>
                <div>
                  <span className="text-[var(--adm-muted)] block">Format</span>
                  <span className="font-medium text-[var(--adm-text)]">
                    {isVertical ? "9:16 Vertical Reel" : "16:9 Landscape"}
                  </span>
                </div>
                <div>
                  <span className="text-[var(--adm-muted)] block">Selected Work</span>
                  <span className="font-medium text-[var(--adm-text)]">
                    {project.featured ? "Featured on Home" : "Archive Only"}
                  </span>
                </div>
              </div>

              {project.metrics && (
                <div className="pt-2.5 border-t border-[var(--adm-border)]">
                  <span className="text-[11px] text-[var(--adm-muted)] block">
                    Specs Tag
                  </span>
                  <span className="text-xs font-mono text-[var(--adm-accent)]">
                    {project.metrics}
                  </span>
                </div>
              )}
            </div>

            {/* Editorial Notes */}
            {project.editBreakdown && project.editBreakdown.length > 0 && (
              <div className="adm-card-nested p-4 space-y-2">
                <h4 className="text-xs font-semibold text-[var(--adm-text)] flex items-center gap-1.5">
                  <Scissors className="w-3.5 h-3.5 text-[var(--adm-accent)]" />
                  <span>Edit Highlights</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-[var(--adm-text-2)]">
                  {project.editBreakdown.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[var(--adm-accent)]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Description */}
            {project.description && (
              <div className="adm-card-nested p-4 space-y-1.5">
                <h4 className="text-xs font-semibold text-[var(--adm-text)] flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[var(--adm-accent)]" />
                  <span>Description</span>
                </h4>
                <p className="text-xs text-[var(--adm-text-2)] leading-relaxed">
                  {project.description}
                </p>
              </div>
            )}

            {/* Footer Actions */}
            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleCopyLink}
                className="adm-btn-secondary flex-1 text-xs"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--adm-success)]" />
                    <span className="text-[var(--adm-success)]">Link Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Video Link</span>
                  </>
                )}
              </button>

              {onEdit && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onEdit(project);
                  }}
                  className="adm-btn-primary text-xs sm:hidden"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
              )}
            </div>
          </div>
        </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
