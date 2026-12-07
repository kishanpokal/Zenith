"use client";

import React from "react";
import { Project } from "@/data/projects";
import {
  Smartphone,
  Check,
  RefreshCw,
  Eye,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Play,
} from "lucide-react";
import { normalizeCategoryValue } from "./types";
import { StickySaveBar } from "./admin-ui";

interface RetentionReelsPanelProps {
  projects: Project[];
  reelIds: string[];
  dirty: boolean;
  saving: boolean;
  onChangeReelIds: (nextIds: string[]) => void;
  onSave: () => void;
  onDiscard: () => void;
  onPreviewProject: (project: Project) => void;
  onQuickPublishProject: (project: Project) => void;
}

export function RetentionReelsPanel({
  projects,
  reelIds,
  dirty,
  saving,
  onChangeReelIds,
  onSave,
  onDiscard,
  onPreviewProject,
  onQuickPublishProject,
}: RetentionReelsPanelProps) {
  // Sort vertical 9:16 reels first so they are easiest to pick
  const sortedOptions = [...projects].sort((a, b) => {
    if (a.aspectRatio === "9:16" && b.aspectRatio !== "9:16") return -1;
    if (a.aspectRatio !== "9:16" && b.aspectRatio === "9:16") return 1;
    return (a.order || 0) - (b.order || 0);
  });

  const handleSwapSlot = (fromIdx: number, toIdx: number) => {
    if (toIdx < 0 || toIdx > 2) return;
    const next = [...reelIds];
    while (next.length < 3) next.push("");
    const tmp = next[fromIdx];
    next[fromIdx] = next[toIdx];
    next[toIdx] = tmp;
    onChangeReelIds(next.slice(0, 3));
  };

  return (
    <div className="space-y-6">
      <section className="adm-card p-5 sm:p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[var(--adm-border)]">
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-[var(--adm-text)]">
              Featured 3 Reels Strip
            </h2>
            <p className="text-xs sm:text-sm text-[var(--adm-muted)] mt-1 max-w-2xl">
              Choose the exact 3 vertical reels displayed in the &quot;High-Retention Shorts &amp; Reels&quot; section on your homepage.
            </p>
          </div>

          <button
            type="button"
            onClick={onSave}
            disabled={saving}
            className="adm-btn-primary shrink-0"
          >
            {saving ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Check className="w-4 h-4" />
                <span>Save 3 Reels</span>
              </>
            )}
          </button>
        </div>

        {/* 3 Visual Slots */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[0, 1, 2].map((slotIdx) => {
            const currentId = reelIds[slotIdx] || "";
            const currentProject = projects.find((p) => p.id === currentId);
            const isDraft = currentProject && currentProject.published === false;

            return (
              <div
                key={slotIdx}
                className="adm-card-nested p-4 sm:p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3.5">
                  {/* Slot Top Header + Swap Arrows */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-[var(--adm-accent-soft)] border border-[var(--adm-accent-border)] text-[var(--adm-accent)] text-xs font-semibold">
                      Slot #{slotIdx + 1}
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={slotIdx === 0}
                        onClick={() => handleSwapSlot(slotIdx, slotIdx - 1)}
                        title="Swap left"
                        aria-label={`Move Slot ${slotIdx + 1} left`}
                        className="p-1.5 rounded-md bg-[var(--adm-surface)] border border-[var(--adm-border)] text-[var(--adm-text-2)] hover:text-[var(--adm-text)] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={slotIdx === 2}
                        onClick={() => handleSwapSlot(slotIdx, slotIdx + 1)}
                        title="Swap right"
                        aria-label={`Move Slot ${slotIdx + 1} right`}
                        className="p-1.5 rounded-md bg-[var(--adm-surface)] border border-[var(--adm-border)] text-[var(--adm-text-2)] hover:text-[var(--adm-text)] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Select Dropdown */}
                  <div>
                    <label className="adm-label">Select Video</label>
                    <select
                      value={currentId}
                      onChange={(e) => {
                        const next = [...reelIds];
                        while (next.length < 3) next.push("");
                        next[slotIdx] = e.target.value;
                        onChangeReelIds(next.slice(0, 3));
                      }}
                      className="adm-select"
                    >
                      <option value="">-- Choose a video --</option>
                      {sortedOptions.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title} ({p.aspectRatio})
                          {p.published === false ? " [Draft]" : ""}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Draft Warning if selected video isn't published */}
                  {isDraft && currentProject && (
                    <div
                      className="p-2.5 rounded-lg border text-xs flex items-center justify-between gap-2"
                      style={{
                        backgroundColor: "var(--adm-warning-soft)",
                        borderColor: "var(--adm-warning-border)",
                        color: "var(--adm-warning)",
                      }}
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate font-medium">
                          Hidden Draft (won&apos;t appear live)
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onQuickPublishProject(currentProject)}
                        className="px-2 py-0.5 rounded bg-[var(--adm-surface)] border border-[var(--adm-border)] text-[var(--adm-text)] font-medium hover:border-[var(--adm-accent)] shrink-0 cursor-pointer"
                      >
                        Make Live
                      </button>
                    </div>
                  )}

                  {/* Poster Preview */}
                  {currentProject ? (
                    <div
                      onClick={() => onPreviewProject(currentProject)}
                      className="relative aspect-[9/16] max-h-[320px] mx-auto rounded-xl overflow-hidden border border-[var(--adm-border-strong)] bg-black group cursor-pointer shadow-md"
                    >
                      <img
                        src={currentProject.thumbnail}
                        alt={currentProject.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent p-3.5 flex flex-col justify-end">
                        <div className="text-sm font-semibold text-white truncate">
                          {currentProject.title}
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-white/80 mt-0.5">
                          <span>{normalizeCategoryValue(currentProject.category)}</span>
                          <span className="font-mono">{currentProject.duration}</span>
                        </div>
                      </div>

                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-11 h-11 rounded-full bg-white/90 text-black flex items-center justify-center shadow-lg">
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="aspect-[9/16] max-h-[320px] mx-auto rounded-xl border border-dashed border-[var(--adm-border-strong)] flex flex-col items-center justify-center p-4 text-center">
                      <Smartphone className="w-8 h-8 text-[var(--adm-muted)] mb-2 opacity-60" />
                      <span className="text-xs font-medium text-[var(--adm-muted)]">
                        No Reel Assigned
                      </span>
                    </div>
                  )}
                </div>

                {currentProject && (
                  <div className="pt-3 border-t border-[var(--adm-border)] flex items-center justify-between text-xs">
                    <span className="font-mono text-[var(--adm-muted)]">
                      {currentProject.aspectRatio} · {currentProject.duration}
                    </span>
                    <button
                      type="button"
                      onClick={() => onPreviewProject(currentProject)}
                      className="inline-flex items-center gap-1 font-medium text-[var(--adm-accent)] hover:underline cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Preview</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <StickySaveBar
        dirty={dirty}
        saving={saving}
        label="Featured 3 Reels selection has unsaved changes"
        saveText="Save 3 Reels"
        onDiscard={onDiscard}
        onSave={onSave}
      />
    </div>
  );
}
