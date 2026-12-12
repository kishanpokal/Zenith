"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Eye,
  EyeOff,
  DollarSign,
  FolderKanban,
  Film,
  Inbox,
  ArrowUpRight,
  Check,
  RefreshCw,
  Sliders,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import type {
  SectionVisibilitySettings,
  MainPageControlsSettings,
  CustomCategoryItem,
  WorkFolderItem,
} from "@/lib/settings-service";
import { CANONICAL_CATEGORIES } from "@/lib/work-categories";
import { AdminTab, MAIN_PAGE_SECTIONS_META } from "./types";
import { ToggleSwitch, StickySaveBar } from "./admin-ui";

interface MainPageControlPanelProps {
  sectionVisibility: SectionVisibilitySettings;
  mainPageControls: MainPageControlsSettings;
  showPricesOnMainPage: boolean;
  customCategories: CustomCategoryItem[];
  customFolders: WorkFolderItem[];
  projectsCount: number;
  liveProjectsCount: number;
  newLeadsCount: number;
  dirty: boolean;
  saving: boolean;
  onChangeSectionVisibility: (next: SectionVisibilitySettings) => void;
  onChangeMainPageControls: (next: MainPageControlsSettings) => void;
  onChangeShowPrices: (show: boolean) => void;
  onSave: () => void;
  onDiscard: () => void;
  onNavigateTab: (tab: AdminTab) => void;
}

const PANEL_EASE = [0.16, 1, 0.3, 1] as const;

export function MainPageControlPanel({
  sectionVisibility,
  mainPageControls,
  showPricesOnMainPage,
  customCategories,
  customFolders,
  projectsCount,
  liveProjectsCount,
  newLeadsCount,
  dirty,
  saving,
  onChangeSectionVisibility,
  onChangeMainPageControls,
  onChangeShowPrices,
  onSave,
  onDiscard,
  onNavigateTab,
}: MainPageControlPanelProps) {
  const liveSectionsCount = Object.values(sectionVisibility).filter(Boolean).length;
  const totalSectionsCount = MAIN_PAGE_SECTIONS_META.length;

  const toggleSection = (key: keyof SectionVisibilitySettings) => {
    onChangeSectionVisibility({
      ...sectionVisibility,
      [key]: !sectionVisibility[key],
    });
  };

  const setAllSections = (visible: boolean) => {
    const next = { ...sectionVisibility };
    for (const meta of MAIN_PAGE_SECTIONS_META) {
      next[meta.key] = visible;
    }
    onChangeSectionVisibility(next);
  };

  const toggleHomeCategory = (categoryName: string) => {
    const current = mainPageControls.hiddenHomeCategories || [];
    const exists = current.some(
      (c) => c.toLowerCase() === categoryName.toLowerCase()
    );
    const next = exists
      ? current.filter((c) => c.toLowerCase() !== categoryName.toLowerCase())
      : [...current, categoryName];
    onChangeMainPageControls({
      ...mainPageControls,
      hiddenHomeCategories: next,
    });
  };

  const allCategoryNames = Array.from(
    new Set([
      ...CANONICAL_CATEGORIES,
      ...customCategories.map((c) => c.name),
    ])
  );

  return (
    <div className="space-y-6">
      {/* TOP KPI STRIP (Real Live Data) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="adm-card p-4">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--adm-muted)]">
            Main Page Sections
          </div>
          <div className="mt-2 flex items-baseline justify-between gap-2">
            <span className="font-mono text-2xl font-bold tabular-nums text-[var(--adm-text)]">
              {liveSectionsCount}/{totalSectionsCount}
            </span>
            <span className="text-xs font-mono text-[var(--adm-accent)]">
              {liveSectionsCount === totalSectionsCount ? "ALL LIVE" : "CUSTOM"}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onChangeShowPrices(!showPricesOnMainPage)}
          className="adm-card adm-vault-interactive overflow-hidden p-4 text-left cursor-pointer"
        >
          <span className="adm-vault-tally-bar" aria-hidden="true" />
          <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--adm-muted)] flex items-center justify-between gap-2">
            <span>Prices on Main Page</span>
            <DollarSign className="w-3.5 h-3.5 text-[var(--adm-accent)]" />
          </div>
          <div className="mt-2 flex items-baseline justify-between gap-2">
            <span className="font-mono text-xl font-bold text-[var(--adm-text)]">
              {sectionVisibility.pricing
                ? showPricesOnMainPage
                  ? "VISIBLE"
                  : "QUOTE ONLY"
                : "SECTION OFF"}
            </span>
            <span
              className="text-[11px] font-mono font-semibold"
              style={{
                color:
                  sectionVisibility.pricing && showPricesOnMainPage
                    ? "var(--adm-accent)"
                    : "var(--adm-amber)",
              }}
            >
              Click to toggle
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab("folders")}
          className="adm-card adm-vault-interactive overflow-hidden p-4 text-left cursor-pointer"
        >
          <span className="adm-vault-tally-bar" aria-hidden="true" />
          <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--adm-muted)] flex items-center justify-between gap-2">
            <span>Vault Folders &amp; Tags</span>
            <FolderKanban
              className="w-3.5 h-3.5"
              style={{ color: "var(--adm-amber)" }}
            />
          </div>
          <div className="mt-2 flex items-baseline justify-between gap-2">
            <span className="font-mono text-2xl font-bold tabular-nums text-[var(--adm-text)]">
              {customFolders.length}
            </span>
            <span className="text-xs font-mono text-[var(--adm-muted)]">
              +{customCategories.length} categories
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab(newLeadsCount > 0 ? "leads" : "projects")}
          className="adm-card adm-vault-interactive overflow-hidden p-4 text-left cursor-pointer"
        >
          <span className="adm-vault-tally-bar" aria-hidden="true" />
          <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--adm-muted)] flex items-center justify-between gap-2">
            <span>Live Cuts / Leads</span>
            {newLeadsCount > 0 ? (
              <Inbox className="w-3.5 h-3.5 text-[var(--adm-accent)]" />
            ) : (
              <Film className="w-3.5 h-3.5 text-[var(--adm-accent)]" />
            )}
          </div>
          <div className="mt-2 flex items-baseline justify-between gap-2">
            <span className="font-mono text-2xl font-bold tabular-nums text-[var(--adm-text)]">
              {liveProjectsCount}/{projectsCount}
            </span>
            <span className="text-xs font-mono text-[var(--adm-accent)]">
              {newLeadsCount > 0 ? `${newLeadsCount} new leads` : "Library"}
            </span>
          </div>
        </button>
      </div>

      {/* MASTER PRICING VISIBILITY GATE */}
      <section className="adm-card p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--adm-border)]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--adm-accent)]">
              PRICING GATEKEEPER
            </div>
            <h2 className="font-display text-2xl font-semibold text-[var(--adm-text)] mt-0.5">
              Pricing &amp; Price Visibility on Main Page
            </h2>
            <p className="adm-hint mt-1">
              Decide whether visitors see your pricing section and exact numbers on the homepage, or switch to inquiry-only quotes.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigateTab("pricing")}
            className="adm-btn-secondary text-xs min-h-[36px] shrink-0"
          >
            <span>Edit Plans &amp; Currency</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="adm-card-nested p-4">
            <ToggleSwitch
              checked={sectionVisibility.pricing}
              onChange={(checked) =>
                onChangeSectionVisibility({
                  ...sectionVisibility,
                  pricing: checked,
                })
              }
              label="Show Pricing Section on Main Page"
              description="Turns the entire #pricing section and its navigation links on or off."
              showStateBadge
              onText="SHOWN"
              offText="HIDDEN"
            />
          </div>

          <div className="adm-card-nested p-4">
            <ToggleSwitch
              checked={showPricesOnMainPage}
              onChange={onChangeShowPrices}
              disabled={!sectionVisibility.pricing}
              label="Show Exact Price Amounts ($ / ₹)"
              description="When off, package cards stay visible but show CUSTOM QUOTE instead of rates."
              showStateBadge
              onText="PRICES ON"
              offText="QUOTE ONLY"
            />
          </div>
        </div>
      </section>

      {/* MAIN PAGE SECTIONS & FINE CONTROLS */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT: ALL 10 MAIN PAGE SECTIONS */}
        <section className="xl:col-span-7 adm-card p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--adm-border)]">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--adm-accent)]">
                HOMEPAGE BLUEPRINT
              </div>
              <h2 className="font-display text-2xl font-semibold text-[var(--adm-text)] mt-0.5">
                Main Page Section Visibility
              </h2>
              <p className="adm-hint mt-0.5">
                Toggle any section on or off. Navigation and footer links update automatically.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setAllSections(true)}
                className="adm-btn-secondary min-h-[34px] py-1 px-2.5 text-xs"
              >
                Show All
              </button>
              <button
                type="button"
                onClick={() => setAllSections(false)}
                className="adm-btn-secondary min-h-[34px] py-1 px-2.5 text-xs"
              >
                Hide All
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            {MAIN_PAGE_SECTIONS_META.map((sec, idx) => {
              const isLive = sectionVisibility[sec.key];
              return (
                <motion.div
                  key={sec.key}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.28,
                    delay: Math.min(idx * 0.035, 0.28),
                    ease: PANEL_EASE,
                  }}
                  className={`adm-vault-interactive overflow-hidden p-3.5 sm:p-4 rounded-[6px] border transition-colors ${
                    isLive
                      ? "bg-[var(--adm-surface-2)] border-[var(--adm-border)]"
                      : "bg-[var(--adm-bg-subtle)] border-dashed border-[var(--adm-amber-border)] opacity-85"
                  }`}
                >
                  <span
                    className="adm-vault-tally-bar"
                    style={{
                      backgroundColor: isLive
                        ? "var(--adm-accent)"
                        : "var(--adm-amber)",
                    }}
                    aria-hidden="true"
                  />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="mt-0.5 px-2 py-0.5 rounded-[4px] bg-[var(--adm-surface)] border border-[var(--adm-border)] font-mono text-[10px] font-bold tabular-nums text-[var(--adm-muted)] shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-semibold text-[var(--adm-text)]">
                            {sec.title}
                          </span>
                          <span className="text-[10px] font-mono text-[var(--adm-muted)]">
                            {sec.anchor}
                          </span>
                        </div>
                        <p className="text-xs text-[var(--adm-muted)] mt-0.5">
                          {sec.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                      {sec.editorTab && (
                        <button
                          type="button"
                          onClick={() => onNavigateTab(sec.editorTab!)}
                          className="text-xs font-medium text-[var(--adm-accent)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>{sec.editorLabel}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                      )}

                      <ToggleSwitch
                        checked={isLive}
                        onChange={() => toggleSection(sec.key)}
                        ariaLabel={`Toggle ${sec.title}`}
                        showStateBadge
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* RIGHT: HEADER, SHOWCASE & CATEGORY VISIBILITY CONTROLS */}
        <aside className="xl:col-span-5 space-y-6">
          {/* Header & Availability */}
          <section className="adm-card p-5 sm:p-6 space-y-4">
            <div className="pb-3 border-b border-[var(--adm-border)]">
              <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--adm-accent)]">
                HEADER &amp; WORK SHOWCASE
              </div>
              <h3 className="font-display text-xl font-semibold text-[var(--adm-text)] mt-0.5">
                Main Page Layout Options
              </h3>
            </div>

            <div className="adm-card-nested p-4 space-y-3.5">
              <ToggleSwitch
                checked={mainPageControls.showAvailabilityBadge}
                onChange={(checked) =>
                  onChangeMainPageControls({
                    ...mainPageControls,
                    showAvailabilityBadge: checked,
                  })
                }
                label="Show Availability Pill in Header"
                description="Displays your live booking status beside the Start a Project button."
              />

              {mainPageControls.showAvailabilityBadge && (
                <div className="pt-2 border-t border-[var(--adm-border)]">
                  <label className="adm-label" htmlFor="availability-text">
                    Availability Status Label
                  </label>
                  <input
                    id="availability-text"
                    type="text"
                    value={mainPageControls.availabilityText}
                    onChange={(e) =>
                      onChangeMainPageControls({
                        ...mainPageControls,
                        availabilityText: e.target.value,
                      })
                    }
                    placeholder="Available"
                    className="adm-input"
                  />
                </div>
              )}
            </div>

            <div className="adm-card-nested p-4 space-y-3.5">
              <ToggleSwitch
                checked={mainPageControls.showCustomFoldersOnMainPage}
                onChange={(checked) =>
                  onChangeMainPageControls({
                    ...mainPageControls,
                    showCustomFoldersOnMainPage: checked,
                  })
                }
                label="Show Custom Work Folders on Main Page"
                description="Renders your curated work folders directly inside Selected Work."
              />

              <div className="border-t border-[var(--adm-border)] pt-3.5">
                <ToggleSwitch
                  checked={mainPageControls.showArchiveCta}
                  onChange={(checked) =>
                    onChangeMainPageControls({
                      ...mainPageControls,
                      showArchiveCta: checked,
                    })
                  }
                  label="Show See All Work Archive Banner"
                  description="Shows the callout linking visitors to the full /work vault."
                />
              </div>

              <div className="border-t border-[var(--adm-border)] pt-3.5 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-[var(--adm-text)]">
                    Selected Work Grid Limit
                  </div>
                  <p className="text-xs text-[var(--adm-muted)]">
                    Max video cards displayed on the main page at once.
                  </p>
                </div>
                <select
                  aria-label="Selected Work Grid Limit"
                  value={mainPageControls.selectedWorkLimit}
                  onChange={(e) =>
                    onChangeMainPageControls({
                      ...mainPageControls,
                      selectedWorkLimit: Number(e.target.value),
                    })
                  }
                  className="adm-select w-24 font-mono"
                >
                  {[2, 4, 6, 8, 12].map((n) => (
                    <option key={n} value={n}>
                      {n} cuts
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* Category Filter Visibility on Main Page */}
          <section className="adm-card p-5 sm:p-6 space-y-4">
            <div className="flex items-start justify-between gap-2 pb-3 border-b border-[var(--adm-border)]">
              <div>
                <div
                  className="text-[11px] font-mono uppercase tracking-[0.14em]"
                  style={{ color: "var(--adm-amber)" }}
                >
                  MAIN PAGE FILTERS
                </div>
                <h3 className="font-display text-xl font-semibold text-[var(--adm-text)] mt-0.5">
                  Visible Categories on Home
                </h3>
                <p className="adm-hint mt-0.5">
                  Click any category chip to show or hide it from the Selected Work filter bar.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab("folders")}
                className="text-xs font-medium text-[var(--adm-accent)] hover:underline shrink-0 cursor-pointer"
              >
                + Custom
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {allCategoryNames.map((cat) => {
                const isHidden = (mainPageControls.hiddenHomeCategories || []).some(
                  (h) => h.toLowerCase() === cat.toLowerCase()
                );
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleHomeCategory(cat)}
                    className="px-3 py-1.5 rounded-[4px] border text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    style={{
                      backgroundColor: isHidden
                        ? "var(--adm-amber-soft)"
                        : "var(--adm-accent-soft)",
                      borderColor: isHidden
                        ? "var(--adm-amber-border)"
                        : "var(--adm-accent-border)",
                      color: isHidden
                        ? "var(--adm-amber)"
                        : "var(--adm-accent)",
                    }}
                  >
                    {isHidden ? (
                      <EyeOff className="w-3 h-3" />
                    ) : (
                      <Eye className="w-3 h-3" />
                    )}
                    <span>{cat}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[var(--adm-border)] flex items-center justify-between gap-3">
              <Link
                href="/"
                target="_blank"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--adm-text-2)] hover:text-[var(--adm-accent)] transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-[var(--adm-accent)]" />
                <span>Preview Live Main Page</span>
                <ExternalLink className="w-3 h-3" />
              </Link>

              <button
                type="button"
                onClick={onSave}
                disabled={saving}
                className="adm-btn-primary text-xs min-h-[38px]"
              >
                {saving ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Publish Main Page</span>
                  </>
                )}
              </button>
            </div>
          </section>
        </aside>
      </div>

      <StickySaveBar
        dirty={dirty}
        saving={saving}
        label="Main Page visibility & layout settings have unsaved changes"
        saveText="Publish Main Page"
        onDiscard={onDiscard}
        onSave={onSave}
      />
    </div>
  );
}
