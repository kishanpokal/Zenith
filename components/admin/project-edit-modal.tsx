"use client";

import React, { useState, useEffect } from "react";
import { Project } from "@/data/projects";
import {
  X,
  Save,
  Loader2,
  Monitor,
  Smartphone,
  Plus,
  Trash2,
  Sparkles,
  Image as ImageIcon,
  Sliders,
  FileText,
} from "lucide-react";
import { EDITORIAL_CATEGORIES, normalizeCategoryValue } from "./types";
import { ToggleSwitch } from "./admin-ui";

interface ProjectEditModalProps {
  project: Project | null;
  saving: boolean;
  onClose: () => void;
  onSave: (updated: Project) => Promise<void>;
}

export function ProjectEditModal({
  project,
  saving,
  onClose,
  onSave,
}: ProjectEditModalProps) {
  const [draft, setDraft] = useState<Project | null>(project);
  const [sectionTab, setSectionTab] = useState<"basics" | "specs">("basics");
  const [newBullet, setNewBullet] = useState("");

  useEffect(() => {
    setDraft(project ? { ...project } : null);
    setSectionTab("basics");
    setNewBullet("");
  }, [project]);

  useEffect(() => {
    if (!draft) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !saving) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [draft, saving, onClose]);

  if (!draft) return null;

  const currentCat = normalizeCategoryValue(draft.category);
  const isPublished = draft.published !== false;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave(draft);
  };

  const handleAddBullet = () => {
    const clean = newBullet.trim();
    if (!clean) return;
    setDraft({
      ...draft,
      editBreakdown: [...(draft.editBreakdown || []), clean],
    });
    setNewBullet("");
  };

  const handleRemoveBullet = (idx: number) => {
    const list = [...(draft.editBreakdown || [])];
    list.splice(idx, 1);
    setDraft({ ...draft, editBreakdown: list });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Edit ${draft.title}`}
      className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 backdrop-blur-md animate-in fade-in duration-150 overflow-y-auto"
      style={{ backgroundColor: "var(--adm-backdrop)" }}
      onClick={() => !saving && onClose()}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-[var(--adm-surface)] border border-[var(--adm-border-strong)] rounded-2xl shadow-[var(--adm-shadow-lg)] overflow-hidden flex flex-col my-auto max-h-[92vh]"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[var(--adm-border)] bg-[var(--adm-bg-subtle)] flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-semibold text-[var(--adm-text)] truncate">
              Edit Video Project
            </h3>
            <p className="text-xs text-[var(--adm-muted)] truncate">
              Update details, visibility, and editorial notes
            </p>
          </div>
          <button
            type="button"
            disabled={saving}
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-lg bg-[var(--adm-surface-2)] hover:bg-[var(--adm-hover)] border border-[var(--adm-border)] text-[var(--adm-text-2)] hover:text-[var(--adm-text)] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Sub-Tabs */}
        <div className="px-6 pt-3 pb-0 border-b border-[var(--adm-border)] bg-[var(--adm-bg-subtle)] flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSectionTab("basics")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
              sectionTab === "basics"
                ? "border-[var(--adm-accent)] text-[var(--adm-accent)]"
                : "border-transparent text-[var(--adm-muted)] hover:text-[var(--adm-text)]"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Basic Details</span>
          </button>
          <button
            type="button"
            onClick={() => setSectionTab("specs")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
              sectionTab === "specs"
                ? "border-[var(--adm-accent)] text-[var(--adm-accent)]"
                : "border-transparent text-[var(--adm-muted)] hover:text-[var(--adm-text)]"
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Editorial Specs & Notes</span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          {sectionTab === "basics" ? (
            <>
              {/* Title */}
              <div>
                <label className="adm-label">Video Title</label>
                <input
                  type="text"
                  required
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  placeholder="e.g. Brand Commercial Cut"
                  className="adm-input"
                />
              </div>

              {/* Category Pills */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="adm-label mb-0">Category</label>
                  <span className="text-xs font-medium text-[var(--adm-accent)]">
                    Selected: {currentCat}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {EDITORIAL_CATEGORIES.map((cat) => {
                    const active = currentCat === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setDraft({ ...draft, category: cat })}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border cursor-pointer ${
                          active
                            ? "bg-[var(--adm-accent)] text-[var(--adm-accent-fg)] border-[var(--adm-accent)] shadow-sm"
                            : "bg-[var(--adm-surface-2)] text-[var(--adm-text-2)] border-[var(--adm-border)] hover:border-[var(--adm-border-strong)] hover:text-[var(--adm-text)]"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Format Cards */}
              <div>
                <label className="adm-label">Video Aspect Ratio</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDraft({ ...draft, aspectRatio: "9:16" })}
                    className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                      draft.aspectRatio === "9:16"
                        ? "bg-[var(--adm-accent-soft)] border-[var(--adm-accent-border)] text-[var(--adm-text)]"
                        : "bg-[var(--adm-surface-2)] border-[var(--adm-border)] text-[var(--adm-text-2)] hover:border-[var(--adm-border-strong)]"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        draft.aspectRatio === "9:16"
                          ? "bg-[var(--adm-accent)] text-[var(--adm-accent-fg)]"
                          : "bg-[var(--adm-surface)] text-[var(--adm-muted)]"
                      }`}
                    >
                      <Smartphone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold">9:16 Vertical</div>
                      <div className="text-[11px] text-[var(--adm-muted)]">
                        Reels, Shorts & TikTok
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDraft({ ...draft, aspectRatio: "16:9" })}
                    className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                      draft.aspectRatio === "16:9"
                        ? "bg-[var(--adm-accent-soft)] border-[var(--adm-accent-border)] text-[var(--adm-text)]"
                        : "bg-[var(--adm-surface-2)] border-[var(--adm-border)] text-[var(--adm-text-2)] hover:border-[var(--adm-border-strong)]"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        draft.aspectRatio === "16:9"
                          ? "bg-[var(--adm-accent)] text-[var(--adm-accent-fg)]"
                          : "bg-[var(--adm-surface)] text-[var(--adm-muted)]"
                      }`}
                    >
                      <Monitor className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold">16:9 Landscape</div>
                      <div className="text-[11px] text-[var(--adm-muted)]">
                        YouTube & Commercials
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Client & Duration */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="adm-label">Client / Channel Name</label>
                  <input
                    type="text"
                    value={draft.clientContext}
                    onChange={(e) =>
                      setDraft({ ...draft, clientContext: e.target.value })
                    }
                    placeholder="Zenith Digital Studio"
                    className="adm-input"
                  />
                </div>
                <div>
                  <label className="adm-label">Duration (MM:SS)</label>
                  <input
                    type="text"
                    value={draft.duration}
                    onChange={(e) => setDraft({ ...draft, duration: e.target.value })}
                    placeholder="0:30"
                    className="adm-input font-mono"
                  />
                </div>
              </div>

              {/* Thumbnail URL with Preview */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="adm-label mb-0">Thumbnail Image URL</label>
                  {draft.youtubeId && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            thumbnail: `https://i.ytimg.com/vi/${draft.youtubeId}/maxresdefault.jpg`,
                          })
                        }
                        className="text-[11px] font-medium text-[var(--adm-accent)] hover:underline cursor-pointer"
                      >
                        Use MaxRes
                      </button>
                      <span className="text-[var(--adm-border-strong)]">·</span>
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            thumbnail: `https://i.ytimg.com/vi/${draft.youtubeId}/hqdefault.jpg`,
                          })
                        }
                        className="text-[11px] font-medium text-[var(--adm-accent)] hover:underline cursor-pointer"
                      >
                        Use HQ Fallback
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-16 h-11 rounded-lg bg-black border border-[var(--adm-border)] overflow-hidden shrink-0 flex items-center justify-center">
                    {draft.thumbnail ? (
                      <img
                        src={draft.thumbnail}
                        alt={draft.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <ImageIcon className="w-4 h-4 text-[var(--adm-muted)]" />
                    )}
                  </div>
                  <input
                    type="text"
                    value={draft.thumbnail}
                    onChange={(e) =>
                      setDraft({ ...draft, thumbnail: e.target.value })
                    }
                    className="adm-input font-mono text-xs flex-1"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="adm-label">Project Description</label>
                <textarea
                  rows={3}
                  value={draft.description}
                  onChange={(e) =>
                    setDraft({ ...draft, description: e.target.value })
                  }
                  placeholder="Describe the editing goal, pacing, or visual style..."
                  className="adm-textarea resize-none"
                />
              </div>

              {/* Visibility & Featured Toggles */}
              <div className="adm-card-nested p-4 space-y-4">
                <ToggleSwitch
                  checked={isPublished}
                  onChange={(checked) => setDraft({ ...draft, published: checked })}
                  label={isPublished ? "Visible on Website (Live)" : "Hidden Draft (Admin Only)"}
                  description={
                    isPublished
                      ? "Anyone visiting your portfolio can watch this video."
                      : "Hidden from public visitors. Useful while preparing a cut."
                  }
                />
                <div className="border-t border-[var(--adm-border)] pt-4">
                  <ToggleSwitch
                    checked={Boolean(draft.featured)}
                    onChange={(checked) => setDraft({ ...draft, featured: checked })}
                    label="Feature in Selected Work on Homepage"
                    description="Prioritizes this cut in the top Selected Work showcase."
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Technical Specs & Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="adm-label">YouTube Video ID</label>
                  <input
                    type="text"
                    value={draft.youtubeId || ""}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        youtubeId: e.target.value,
                        videoSrc: e.target.value
                          ? `https://www.youtube.com/watch?v=${e.target.value}`
                          : draft.videoSrc,
                      })
                    }
                    className="adm-input font-mono"
                  />
                </div>
                <div>
                  <label className="adm-label">Specs Tag / Quality Badge</label>
                  <input
                    type="text"
                    value={draft.metrics || ""}
                    onChange={(e) => setDraft({ ...draft, metrics: e.target.value })}
                    placeholder="4K 60FPS · Kodak 2383 LUT"
                    className="adm-input"
                  />
                </div>
              </div>

              <div>
                <label className="adm-label">Pacing & Cut Rhythm</label>
                <input
                  type="text"
                  value={draft.pacingStyle || ""}
                  onChange={(e) =>
                    setDraft({ ...draft, pacingStyle: e.target.value })
                  }
                  placeholder="0.8s avg cut rhythm / High Velocity"
                  className="adm-input"
                />
              </div>

              <div>
                <label className="adm-label">Sound Design Notes</label>
                <textarea
                  rows={2}
                  value={draft.soundDesignNotes || ""}
                  onChange={(e) =>
                    setDraft({ ...draft, soundDesignNotes: e.target.value })
                  }
                  placeholder="Multi-track audio mix with layered whooshes..."
                  className="adm-textarea resize-none"
                />
              </div>

              <div>
                <label className="adm-label">
                  Editorial Breakdown Highlights ({(draft.editBreakdown || []).length})
                </label>
                <div className="space-y-2 mb-3">
                  {(draft.editBreakdown || []).map((bullet, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-[var(--adm-accent)] shrink-0" />
                      <input
                        type="text"
                        value={bullet}
                        onChange={(e) => {
                          const list = [...(draft.editBreakdown || [])];
                          list[idx] = e.target.value;
                          setDraft({ ...draft, editBreakdown: list });
                        }}
                        className="adm-input min-h-[36px] py-1.5 flex-1"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveBullet(idx)}
                        aria-label="Remove note"
                        className="p-2 rounded-lg text-[var(--adm-muted)] hover:text-[var(--adm-danger)] hover:bg-[var(--adm-danger-soft)] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newBullet}
                    onChange={(e) => setNewBullet(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddBullet();
                      }
                    }}
                    placeholder="Add a highlight (e.g., Custom kinetic captions)..."
                    className="adm-input min-h-[38px] flex-1"
                  />
                  <button
                    type="button"
                    onClick={handleAddBullet}
                    className="adm-btn-secondary min-h-[38px] px-3 text-xs shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Footer Submit */}
          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-[var(--adm-border)]">
            <button
              type="button"
              disabled={saving}
              onClick={onClose}
              className="adm-btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="adm-btn-primary"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
