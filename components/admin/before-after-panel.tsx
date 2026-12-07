"use client";

import React, { useState } from "react";
import { Check, RefreshCw, MoveHorizontal, Image as ImageIcon } from "lucide-react";
import { BeforeAfterFormState, BEFORE_AFTER_IMAGE_PRESETS } from "./types";
import { StickySaveBar } from "./admin-ui";

interface BeforeAfterPanelProps {
  form: BeforeAfterFormState;
  dirty: boolean;
  saving: boolean;
  onChange: (next: BeforeAfterFormState) => void;
  onSave: () => void;
  onDiscard: () => void;
}

export function BeforeAfterPanel({
  form,
  dirty,
  saving,
  onChange,
  onSave,
  onDiscard,
}: BeforeAfterPanelProps) {
  const [previewSplit, setPreviewSplit] = useState(55);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: FORM */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave();
          }}
          className="xl:col-span-6 adm-card p-5 sm:p-6 space-y-6"
        >
          <div className="pb-4 border-b border-[var(--adm-border)]">
            <h2 className="text-base sm:text-lg font-semibold text-[var(--adm-text)]">
              Before &amp; After Slider Configuration
            </h2>
            <p className="text-xs text-[var(--adm-muted)] mt-1">
              Customize the interactive raw-vs-finished comparison shown on your homepage.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="adm-label">Section Headline</label>
              <input
                type="text"
                value={form.headline}
                onChange={(e) => onChange({ ...form, headline: e.target.value })}
                className="adm-input font-semibold"
              />
            </div>

            <div>
              <label className="adm-label">Accent Word (Italic Gold)</label>
              <input
                type="text"
                value={form.headlineHighlight}
                onChange={(e) =>
                  onChange({ ...form, headlineHighlight: e.target.value })
                }
                className="adm-input text-[var(--adm-accent)] font-semibold"
              />
            </div>
          </div>

          <div>
            <label className="adm-label">Section Subtitle</label>
            <textarea
              rows={2}
              value={form.subheadline}
              onChange={(e) => onChange({ ...form, subheadline: e.target.value })}
              className="adm-textarea resize-none"
            />
          </div>

          {/* Left Frame (Before / Raw) */}
          <div className="adm-card-nested p-4 space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--adm-text)]">
                Left Side — Raw Footage Frame
              </span>
              <span className="text-[11px] text-[var(--adm-muted)]">Before Edit</span>
            </div>

            <div>
              <label className="adm-label">Raw Image Path or URL</label>
              <input
                type="text"
                value={form.beforeImage}
                onChange={(e) => onChange({ ...form, beforeImage: e.target.value })}
                className="adm-input font-mono text-xs"
              />
              <div className="flex flex-wrap gap-1.5 mt-2">
                {BEFORE_AFTER_IMAGE_PRESETS.map((preset) => (
                  <button
                    key={`before-${preset.url}`}
                    type="button"
                    onClick={() => onChange({ ...form, beforeImage: preset.url })}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] border cursor-pointer transition-colors ${
                      form.beforeImage === preset.url
                        ? "bg-[var(--adm-accent-soft)] border-[var(--adm-accent-border)] text-[var(--adm-accent)] font-medium"
                        : "bg-[var(--adm-surface)] border-[var(--adm-border)] text-[var(--adm-muted)] hover:text-[var(--adm-text)]"
                    }`}
                  >
                    <ImageIcon className="w-3 h-3" />
                    <span>{preset.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="adm-label">Top-Left Badge</label>
                <input
                  type="text"
                  value={form.beforeLabel}
                  onChange={(e) =>
                    onChange({ ...form, beforeLabel: e.target.value })
                  }
                  placeholder="RAW FOOTAGE"
                  className="adm-input text-xs font-mono"
                />
              </div>
              <div>
                <label className="adm-label">Bottom Callout Notice</label>
                <input
                  type="text"
                  value={form.beforeNotice}
                  onChange={(e) =>
                    onChange({ ...form, beforeNotice: e.target.value })
                  }
                  placeholder="RAW CAMERA TAKE"
                  className="adm-input text-xs font-mono"
                />
              </div>
            </div>
          </div>

          {/* Right Frame (After / Master) */}
          <div className="adm-card-nested p-4 space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--adm-accent)]">
                Right Side — Finished Edit Frame
              </span>
              <span className="text-[11px] text-[var(--adm-muted)]">After Edit</span>
            </div>

            <div>
              <label className="adm-label">Final Image Path or URL</label>
              <input
                type="text"
                value={form.afterImage}
                onChange={(e) => onChange({ ...form, afterImage: e.target.value })}
                className="adm-input font-mono text-xs"
              />
              <div className="flex flex-wrap gap-1.5 mt-2">
                {BEFORE_AFTER_IMAGE_PRESETS.map((preset) => (
                  <button
                    key={`after-${preset.url}`}
                    type="button"
                    onClick={() => onChange({ ...form, afterImage: preset.url })}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] border cursor-pointer transition-colors ${
                      form.afterImage === preset.url
                        ? "bg-[var(--adm-accent-soft)] border-[var(--adm-accent-border)] text-[var(--adm-accent)] font-medium"
                        : "bg-[var(--adm-surface)] border-[var(--adm-border)] text-[var(--adm-muted)] hover:text-[var(--adm-text)]"
                    }`}
                  >
                    <ImageIcon className="w-3 h-3" />
                    <span>{preset.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="adm-label">Top-Right Badge</label>
                <input
                  type="text"
                  value={form.afterLabel}
                  onChange={(e) =>
                    onChange({ ...form, afterLabel: e.target.value })
                  }
                  placeholder="FINISHED EDIT"
                  className="adm-input text-xs font-mono"
                />
              </div>
              <div>
                <label className="adm-label">Footer Quote</label>
                <input
                  type="text"
                  value={form.footerNote}
                  onChange={(e) =>
                    onChange({ ...form, footerNote: e.target.value })
                  }
                  className="adm-input text-xs"
                />
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-[var(--adm-border)] flex justify-end">
            <button type="submit" disabled={saving} className="adm-btn-primary">
              {saving ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  <span>Save Comparison</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* RIGHT COLUMN: INTERACTIVE PREVIEW */}
        <aside className="xl:col-span-6 xl:sticky xl:top-24 adm-card p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-[var(--adm-text)]">
                Interactive Split Preview
              </h3>
              <p className="text-xs text-[var(--adm-muted)]">
                Drag across the frame to test your before &amp; after look
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-md bg-[var(--adm-surface-2)] border border-[var(--adm-border)] text-[11px] font-mono text-[var(--adm-accent)]">
              {Math.round(previewSplit)}% / {Math.round(100 - previewSplit)}%
            </span>
          </div>

          <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black border border-[var(--adm-border-strong)] select-none">
            {/* Final Side */}
            <div className="absolute inset-0">
              <img
                src={form.afterImage}
                alt="After edit preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-black/85 border border-[#00E5A0]/50 text-[10px] font-mono text-[#00E5A0] font-semibold">
                {form.afterLabel}
              </div>
            </div>

            {/* Raw Side */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{
                clipPath: `polygon(0% 0%, ${previewSplit}% 0%, ${previewSplit}% 100%, 0% 100%)`,
              }}
            >
              <img
                src={form.beforeImage}
                alt="Before raw preview"
                className="w-full h-full object-cover"
                style={{ filter: "saturate(0.2) contrast(0.82) brightness(1.12)" }}
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/85 border border-white/20 text-[10px] font-mono text-white/80">
                {form.beforeLabel}
              </div>
              {form.beforeNotice && (
                <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-black/85 border border-[#C96860]/50 text-[10px] font-mono text-[#C96860]">
                  {form.beforeNotice}
                </div>
              )}
            </div>

            {/* Divider Handle */}
            <div
              className="absolute top-0 bottom-0 w-[2px] bg-[#00E5A0] pointer-events-none z-10"
              style={{ left: `${previewSplit}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-lg bg-[#1B2420] border border-[#00E5A0] text-[#00E5A0] flex items-center justify-center shadow-lg">
                <MoveHorizontal className="w-4 h-4" />
              </div>
            </div>

            <input
              type="range"
              min="0"
              max="100"
              value={previewSplit}
              onChange={(e) => setPreviewSplit(parseFloat(e.target.value))}
              aria-label="Test before and after comparison slider"
              className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-20"
            />
          </div>

          <div className="text-xs text-[var(--adm-muted)] italic">
            &ldquo;{form.footerNote}&rdquo;
          </div>
        </aside>
      </div>

      <StickySaveBar
        dirty={dirty}
        saving={saving}
        label="Before & After section has unsaved changes"
        saveText="Save Comparison"
        onDiscard={onDiscard}
        onSave={onSave}
      />
    </div>
  );
}
