"use client";

import React from "react";
import {
  Youtube,
  Sparkles,
  RefreshCw,
  Check,
  Play,
  Smartphone,
  Monitor,
  Eye,
} from "lucide-react";
import { HeroFormState } from "./types";
import { StickySaveBar } from "./admin-ui";

interface HeroSettingsPanelProps {
  form: HeroFormState;
  dirty: boolean;
  saving: boolean;
  fetchingMeta: boolean;
  onChange: (next: HeroFormState) => void;
  onFetchMeta: () => void;
  onSave: () => void;
  onDiscard: () => void;
}

export function HeroSettingsPanel({
  form,
  dirty,
  saving,
  fetchingMeta,
  onChange,
  onFetchMeta,
  onSave,
  onDiscard,
}: HeroSettingsPanelProps) {
  const isVertical = form.aspectRatio !== "16:9";

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: FORM CONTROLS */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave();
          }}
          className="xl:col-span-7 adm-card p-5 sm:p-6 space-y-6"
        >
          <div className="pb-4 border-b border-[var(--adm-border)]">
            <h2 className="text-base sm:text-lg font-semibold text-[var(--adm-text)]">
              Hero Video & Headline Settings
            </h2>
            <p className="text-xs text-[var(--adm-muted)] mt-1">
              This is the very first section visitors see at the top of your portfolio.
            </p>
          </div>

          {/* YouTube URL Auto-Fill */}
          <div>
            <label className="adm-label">YouTube Showreel Link</label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Youtube className="w-4 h-4 text-[var(--adm-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={form.youtubeUrl}
                  onChange={(e) => onChange({ ...form, youtubeUrl: e.target.value })}
                  placeholder="https://youtube.com/shorts/... or https://www.youtube.com/watch?v=..."
                  className="adm-input pl-10"
                />
              </div>
              <button
                type="button"
                onClick={onFetchMeta}
                disabled={fetchingMeta || !form.youtubeUrl.trim()}
                className="adm-btn-secondary whitespace-nowrap"
              >
                {fetchingMeta ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Checking...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-[var(--adm-accent)]" />
                    <span>Auto-Fill Video Info</span>
                  </>
                )}
              </button>
            </div>
            <p className="adm-hint mt-1.5">
              Click Auto-Fill to extract the video ID, title, aspect ratio, and thumbnail automatically.
            </p>
          </div>

          {/* Aspect Ratio + Showreel Title + Video ID */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="adm-label">Player Format</label>
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-[var(--adm-surface-2)] border border-[var(--adm-border)]">
                <button
                  type="button"
                  onClick={() => onChange({ ...form, aspectRatio: "9:16" })}
                  className={`py-1.5 rounded-md text-xs font-medium flex items-center justify-center gap-1 transition-all cursor-pointer ${
                    isVertical
                      ? "bg-[var(--adm-surface)] text-[var(--adm-accent)] shadow-sm border border-[var(--adm-border)]"
                      : "text-[var(--adm-muted)]"
                  }`}
                >
                  <Smartphone className="w-3 h-3" />
                  <span>9:16</span>
                </button>
                <button
                  type="button"
                  onClick={() => onChange({ ...form, aspectRatio: "16:9" })}
                  className={`py-1.5 rounded-md text-xs font-medium flex items-center justify-center gap-1 transition-all cursor-pointer ${
                    !isVertical
                      ? "bg-[var(--adm-surface)] text-[var(--adm-accent)] shadow-sm border border-[var(--adm-border)]"
                      : "text-[var(--adm-muted)]"
                  }`}
                >
                  <Monitor className="w-3 h-3" />
                  <span>16:9</span>
                </button>
              </div>
            </div>

            <div>
              <label className="adm-label">Video Label</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => onChange({ ...form, title: e.target.value })}
                placeholder="Motion-1"
                className="adm-input"
              />
            </div>

            <div>
              <label className="adm-label">YouTube Video ID</label>
              <input
                type="text"
                value={form.youtubeId}
                onChange={(e) => onChange({ ...form, youtubeId: e.target.value })}
                placeholder="ASX9EFdHez0"
                className="adm-input font-mono"
              />
            </div>
          </div>

          {/* Headlines */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[var(--adm-border)]">
            <div>
              <label className="adm-label">Headline (Line 1)</label>
              <input
                type="text"
                value={form.headline}
                onChange={(e) => onChange({ ...form, headline: e.target.value })}
                placeholder="WE EDIT FOR"
                className="adm-input font-semibold"
              />
            </div>

            <div>
              <label className="adm-label">Gold Accent Word (Line 2)</label>
              <input
                type="text"
                value={form.headlineHighlight}
                onChange={(e) =>
                  onChange({ ...form, headlineHighlight: e.target.value })
                }
                placeholder="RETENTION."
                className="adm-input font-semibold text-[var(--adm-accent)]"
              />
            </div>
          </div>

          {/* Subheadline */}
          <div>
            <label className="adm-label">Intro Description</label>
            <textarea
              rows={3}
              value={form.subheadline}
              onChange={(e) => onChange({ ...form, subheadline: e.target.value })}
              className="adm-textarea resize-none"
            />
          </div>

          {/* Thumbnail */}
          <div>
            <label className="adm-label">Poster / Thumbnail URL (Optional)</label>
            <input
              type="text"
              value={form.thumbnail}
              onChange={(e) => onChange({ ...form, thumbnail: e.target.value })}
              placeholder="https://i.ytimg.com/vi/..."
              className="adm-input font-mono text-xs"
            />
          </div>

          <div className="pt-2 border-t border-[var(--adm-border)] flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="adm-btn-primary"
            >
              {saving ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  <span>Save Hero Settings</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* RIGHT COLUMN: LIVE HERO PREVIEW */}
        <aside className="xl:col-span-5 xl:sticky xl:top-24 adm-card p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--adm-text)]">
              <Eye className="w-4 h-4 text-[var(--adm-accent)]" />
              <span>Live Hero Preview</span>
            </div>
            <span className="text-[11px] font-mono text-[var(--adm-muted)]">
              Public Theme: Emerald × Graphite
            </span>
          </div>

          {/* Mini Simulated Hero Card (matches live homepage Emerald × Graphite theme) */}
          <div className="rounded-xl bg-[#090D0B] border border-[#1F2A25] p-5 text-[#F5F7F6] space-y-5 overflow-hidden">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#151C19] border border-[#1F2A25] text-[9px] font-mono text-[#CBD6D0]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C96860]" />
                <span>REC | ZENITH STUDIO</span>
              </div>
              <div className="font-display text-2xl sm:text-3xl leading-[0.95] font-medium">
                <div>{form.headline || "WE EDIT FOR"}</div>
                <div className="italic text-[#00E5A0]">
                  {form.headlineHighlight || "RETENTION."}
                </div>
              </div>
              <p className="text-xs text-[#CBD6D0] leading-relaxed line-clamp-3">
                {form.subheadline}
              </p>
            </div>

            {form.youtubeId && (
              <div
                className={`relative rounded-xl overflow-hidden bg-black border border-[#2A3832] mx-auto ${
                  isVertical
                    ? "aspect-[9/16] max-w-[210px]"
                    : "aspect-video w-full"
                }`}
              >
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${form.youtubeId}?rel=0&modestbranding=1`}
                  title="Hero Showreel Preview"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}

            <div className="flex items-center justify-between text-[11px] font-mono text-[#9BAAA2] pt-2 border-t border-[#1F2A25]">
              <span className="flex items-center gap-1.5 text-[#00E5A0]">
                <Play className="w-3 h-3 fill-current" />
                <span>{form.title || "Showreel"}</span>
              </span>
              <span>{isVertical ? "9:16 Vertical" : "16:9 Wide"}</span>
            </div>
          </div>
        </aside>
      </div>

      <StickySaveBar
        dirty={dirty}
        saving={saving}
        label="Hero section has unsaved changes"
        saveText="Save Hero Settings"
        onDiscard={onDiscard}
        onSave={onSave}
      />
    </div>
  );
}
