"use client";

import React, { useState } from "react";
import {
  PricingPlan,
  PricingSettings,
  formatPlanPrice,
} from "@/data/pricing";
import {
  Plus,
  Trash2,
  MoveUp,
  MoveDown,
  Sparkles,
  Check,
  RefreshCw,
  RotateCcw,
  ArrowUpRight,
  Copy,
  ChevronDown,
  ChevronUp,
  Eye,
} from "lucide-react";
import { CURRENCY_PRESETS } from "./types";
import { StickySaveBar, ToggleSwitch } from "./admin-ui";

interface PricingPanelProps {
  form: PricingSettings;
  showPricingSection: boolean;
  dirty: boolean;
  saving: boolean;
  onChange: (next: PricingSettings) => void;
  onChangeShowPricingSection: (show: boolean) => void;
  onSave: () => void;
  onDiscard: () => void;
  onRequestResetDefaults: () => void;
  onRequestDeletePlan: (index: number, planName: string) => void;
  onNotifyInfo: (msg: string) => void;
}

export function PricingPanel({
  form,
  showPricingSection,
  dirty,
  saving,
  onChange,
  onChangeShowPricingSection,
  onSave,
  onDiscard,
  onRequestResetDefaults,
  onRequestDeletePlan,
  onNotifyInfo,
}: PricingPanelProps) {
  const [expandedPlanIds, setExpandedPlanIds] = useState<Record<string, boolean>>({});
  const [newFeatureInputs, setNewFeatureInputs] = useState<Record<string, string>>({});
  const [showLivePreview, setShowLivePreview] = useState(true);

  const isExpanded = (id: string, idx: number) =>
    expandedPlanIds[id] !== undefined ? expandedPlanIds[id] : idx === 0;

  const toggleExpand = (id: string, idx: number) => {
    setExpandedPlanIds((prev) => ({
      ...prev,
      [id]: !isExpanded(id, idx),
    }));
  };

  const updatePlan = (index: number, updates: Partial<PricingPlan>) => {
    const updatedPlans = [...form.plans];
    updatedPlans[index] = { ...updatedPlans[index], ...updates };
    onChange({ ...form, plans: updatedPlans });
  };

  const toggleRecommended = (index: number) => {
    const updatedPlans = form.plans.map((p, i) => ({
      ...p,
      popular: i === index ? !p.popular : false,
    }));
    onChange({ ...form, plans: updatedPlans });
  };

  const movePlan = (index: number, direction: "up" | "down") => {
    const target = direction === "up" ? index - 1 : index + 1;
    if (target < 0 || target >= form.plans.length) return;
    const updated = [...form.plans];
    const [moved] = updated.splice(index, 1);
    updated.splice(target, 0, moved);
    onChange({ ...form, plans: updated });
  };

  const duplicatePlan = (index: number) => {
    const source = form.plans[index];
    const copyId = `plan-${Date.now()}`;
    const copy: PricingPlan = {
      ...source,
      id: copyId,
      name: `${source.name} COPY`,
      popular: false,
      features: [...source.features],
    };
    const updated = [...form.plans];
    updated.splice(index + 1, 0, copy);
    onChange({ ...form, plans: updated });
    setExpandedPlanIds((prev) => ({ ...prev, [copyId]: true }));
    onNotifyInfo(`Duplicated "${source.name}" package`);
  };

  const addNewPlan = () => {
    const newId = `plan-${Date.now()}`;
    const newPlan: PricingPlan = {
      id: newId,
      name: "ENTERPRISE",
      volume: "CUSTOM VOLUME",
      price: "CUSTOM",
      cadence: "/ month",
      popular: false,
      tagline: "Tailored editing retainer for scale.",
      features: [
        "Dedicated senior lead video editor",
        "Unlimited revisions & fast turnaround",
        "Direct WhatsApp & Slack channel",
      ],
      ctaText: "Discuss Custom Plan",
      whatsappMessage:
        "Hi Zenith! I want to discuss a custom package for my brand.",
    };
    onChange({ ...form, plans: [...form.plans, newPlan] });
    setExpandedPlanIds((prev) => ({ ...prev, [newId]: true }));
  };

  const addFeature = (index: number) => {
    const plan = form.plans[index];
    const text = (newFeatureInputs[plan.id] || "").trim();
    if (!text) return;
    updatePlan(index, { features: [...plan.features, text] });
    setNewFeatureInputs((prev) => ({ ...prev, [plan.id]: "" }));
  };

  const removeFeature = (planIdx: number, featIdx: number) => {
    const features = [...form.plans[planIdx].features];
    features.splice(featIdx, 1);
    updatePlan(planIdx, { features });
  };

  const syncWhatsAppMsg = (index: number) => {
    const plan = form.plans[index];
    const price = formatPlanPrice(plan.price, form.currencySymbol);
    updatePlan(index, {
      whatsappMessage: `Hi Zenith! I want to start a project with the ${plan.name} package (${plan.volume} / ${price}).`,
    });
    onNotifyInfo("Updated WhatsApp inquiry message");
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave();
        }}
        className="space-y-6"
      >
        {/* 0. MAIN PAGE PRICE VISIBILITY TOGGLES */}
        <section className="adm-card p-5 sm:p-6 space-y-4">
          <div className="pb-3 border-b border-[var(--adm-border)]">
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--adm-accent)]">
              MAIN PAGE VISIBILITY
            </div>
            <h2 className="font-display text-2xl font-semibold text-[var(--adm-text)] mt-0.5">
              Show or Hide Pricing on Main Page
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="adm-card-nested p-4">
              <ToggleSwitch
                checked={showPricingSection}
                onChange={onChangeShowPricingSection}
                label="Show Pricing Section on Main Page"
                description="Hide or reveal the entire #pricing section and nav anchor on your homepage."
                showStateBadge
                onText="SHOWN"
                offText="HIDDEN"
              />
            </div>

            <div className="adm-card-nested p-4">
              <ToggleSwitch
                checked={form.showPricesOnMainPage !== false}
                onChange={(checked) =>
                  onChange({ ...form, showPricesOnMainPage: checked })
                }
                disabled={!showPricingSection}
                label="Show Exact Price Numbers ($ / ₹)"
                description="Turn off to hide currency figures and display CUSTOM QUOTE instead."
                showStateBadge
                onText="PRICES ON"
                offText="QUOTE ONLY"
              />
            </div>
          </div>
        </section>

        {/* 1. CURRENCY & SECTION HEADING */}
        <section className="adm-card p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--adm-border)]">
            <div>
              <h2 className="text-base sm:text-lg font-semibold text-[var(--adm-text)]">
                Currency &amp; Section Headings
              </h2>
              <p className="text-xs text-[var(--adm-muted)] mt-0.5">
                Pick a currency symbol and customize the pricing section title.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--adm-surface-2)] border border-[var(--adm-border)] text-xs">
              <span className="text-[var(--adm-muted)]">Active Currency:</span>
              <span className="font-bold text-[var(--adm-accent)] font-mono">
                {form.currencySymbol} {form.currencyCode || "USD"}
              </span>
            </div>
          </div>

          {/* Preset Currency Buttons */}
          <div>
            <label className="adm-label">Quick Currency Presets</label>
            <div className="flex flex-wrap gap-2">
              {CURRENCY_PRESETS.map((curr) => {
                const active = form.currencySymbol === curr.symbol;
                return (
                  <button
                    key={curr.symbol}
                    type="button"
                    onClick={() =>
                      onChange({
                        ...form,
                        currencySymbol: curr.symbol,
                        currencyCode: curr.code,
                      })
                    }
                    className={`px-3 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 border cursor-pointer ${
                      active
                        ? "bg-[var(--adm-accent)] text-[var(--adm-accent-fg)] border-[var(--adm-accent)] font-semibold"
                        : "bg-[var(--adm-surface-2)] text-[var(--adm-text-2)] border-[var(--adm-border)] hover:border-[var(--adm-border-strong)] hover:text-[var(--adm-text)]"
                    }`}
                  >
                    <span className="font-mono font-bold">{curr.symbol}</span>
                    <span>{curr.code}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Currency & Section Copy */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="adm-label">Custom Symbol</label>
              <input
                type="text"
                value={form.currencySymbol}
                onChange={(e) =>
                  onChange({ ...form, currencySymbol: e.target.value })
                }
                placeholder="$"
                className="adm-input font-mono"
              />
            </div>
            <div>
              <label className="adm-label">Currency Code</label>
              <input
                type="text"
                value={form.currencyCode || ""}
                onChange={(e) =>
                  onChange({
                    ...form,
                    currencyCode: e.target.value.toUpperCase(),
                  })
                }
                placeholder="USD"
                className="adm-input font-mono"
              />
            </div>
            <div>
              <label className="adm-label">Headline (Line 1)</label>
              <input
                type="text"
                value={form.headline || ""}
                onChange={(e) => onChange({ ...form, headline: e.target.value })}
                placeholder="SIMPLE PRICING."
                className="adm-input"
              />
            </div>
            <div>
              <label className="adm-label">Accent Highlight (Line 2)</label>
              <input
                type="text"
                value={form.headlineHighlight || ""}
                onChange={(e) =>
                  onChange({ ...form, headlineHighlight: e.target.value })
                }
                placeholder="zero guesswork."
                className="adm-input"
              />
            </div>
          </div>

          <div>
            <label className="adm-label">Section Subtitle</label>
            <input
              type="text"
              value={form.subheadline || ""}
              onChange={(e) => onChange({ ...form, subheadline: e.target.value })}
              placeholder="Choose a package that fits your publishing schedule."
              className="adm-input"
            />
          </div>
        </section>

        {/* 2. PACKAGE TIERS */}
        <section className="adm-card p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--adm-border)]">
            <div>
              <h2 className="text-base sm:text-lg font-semibold text-[var(--adm-text)]">
                Pricing Packages ({form.plans.length})
              </h2>
              <p className="text-xs text-[var(--adm-muted)] mt-0.5">
                Click any tier to expand and edit its rates, features, or WhatsApp link.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onRequestResetDefaults}
                className="adm-btn-secondary min-h-[36px] py-1.5 px-3 text-xs"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Defaults</span>
              </button>

              <button
                type="button"
                onClick={addNewPlan}
                className="adm-btn-primary min-h-[36px] py-1.5 px-3.5 text-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Package</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {form.plans.map((plan, idx) => {
              const expanded = isExpanded(plan.id, idx);
              const displayPrice = formatPlanPrice(plan.price, form.currencySymbol);
              const isPop = !!plan.popular;

              return (
                <div
                  key={plan.id}
                  className={`rounded-xl border transition-all overflow-hidden ${
                    isPop
                      ? "bg-[var(--adm-surface)] border-[var(--adm-accent-border)] ring-1 ring-[var(--adm-accent-soft)]"
                      : "bg-[var(--adm-surface-2)] border-[var(--adm-border)]"
                  }`}
                >
                  {/* Collapsible Summary Bar */}
                  <div className="p-4 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => toggleExpand(plan.id, idx)}
                      className="flex items-center gap-3 text-left min-w-0 flex-1 cursor-pointer"
                    >
                      <span className="w-7 h-7 rounded-lg bg-[var(--adm-surface)] border border-[var(--adm-border)] text-xs font-mono font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-semibold text-[var(--adm-text)]">
                            {plan.name || "Untitled Plan"}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-[var(--adm-accent-soft)] text-[var(--adm-accent)] text-xs font-mono font-semibold">
                            {displayPrice} {plan.cadence || ""}
                          </span>
                          {isPop && (
                            <span className="px-2 py-0.5 rounded-full bg-[var(--adm-accent)] text-[var(--adm-accent-fg)] text-[10px] font-semibold">
                              Recommended
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-[var(--adm-muted)] truncate mt-0.5">
                          {plan.volume} · {plan.features.length} features included
                        </div>
                      </div>
                    </button>

                    {/* Tier Quick Actions */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleRecommended(idx)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border flex items-center gap-1 transition-colors cursor-pointer ${
                          isPop
                            ? "bg-[var(--adm-accent)] text-[var(--adm-accent-fg)] border-[var(--adm-accent)]"
                            : "bg-[var(--adm-surface)] text-[var(--adm-text-2)] border-[var(--adm-border)] hover:text-[var(--adm-text)]"
                        }`}
                      >
                        <Sparkles className="w-3 h-3" />
                        <span className="hidden sm:inline">
                          {isPop ? "Recommended" : "Set Popular"}
                        </span>
                      </button>

                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => movePlan(idx, "up")}
                        aria-label="Move tier up"
                        className="p-1.5 rounded-lg bg-[var(--adm-surface)] border border-[var(--adm-border)] text-[var(--adm-text-2)] hover:text-[var(--adm-text)] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <MoveUp className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        disabled={idx === form.plans.length - 1}
                        onClick={() => movePlan(idx, "down")}
                        aria-label="Move tier down"
                        className="p-1.5 rounded-lg bg-[var(--adm-surface)] border border-[var(--adm-border)] text-[var(--adm-text-2)] hover:text-[var(--adm-text)] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <MoveDown className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => duplicatePlan(idx)}
                        title="Duplicate package"
                        aria-label={`Duplicate ${plan.name}`}
                        className="p-1.5 rounded-lg bg-[var(--adm-surface)] border border-[var(--adm-border)] text-[var(--adm-text-2)] hover:text-[var(--adm-text)] cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onRequestDeletePlan(idx, plan.name)}
                        title="Delete package"
                        aria-label={`Delete ${plan.name}`}
                        className="p-1.5 rounded-lg bg-[var(--adm-surface)] border border-[var(--adm-border)] text-[var(--adm-muted)] hover:text-[var(--adm-danger)] hover:border-[var(--adm-danger-border)] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleExpand(plan.id, idx)}
                        aria-label={expanded ? "Collapse tier" : "Expand tier"}
                        className="p-1.5 rounded-lg bg-[var(--adm-surface)] border border-[var(--adm-border)] text-[var(--adm-text-2)] hover:text-[var(--adm-text)] cursor-pointer"
                      >
                        {expanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Expanded Editor Fields */}
                  {expanded && (
                    <div className="p-4 sm:p-5 pt-4 border-t border-[var(--adm-border)] space-y-5 bg-[var(--adm-surface)]">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="adm-label">Plan Name</label>
                          <input
                            type="text"
                            value={plan.name}
                            onChange={(e) =>
                              updatePlan(idx, {
                                name: e.target.value.toUpperCase(),
                              })
                            }
                            className="adm-input font-semibold"
                          />
                        </div>

                        <div>
                          <label className="adm-label">Volume / Badge</label>
                          <input
                            type="text"
                            value={plan.volume}
                            onChange={(e) =>
                              updatePlan(idx, {
                                volume: e.target.value.toUpperCase(),
                              })
                            }
                            placeholder="30 REELS / MO"
                            className="adm-input"
                          />
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <label className="adm-label mb-0">Price Amount</label>
                            <button
                              type="button"
                              onClick={() =>
                                updatePlan(idx, {
                                  price: plan.price === "CUSTOM" ? "299" : "CUSTOM",
                                  cadence: plan.price === "CUSTOM" ? "/ month" : "",
                                })
                              }
                              className="text-[11px] font-medium text-[var(--adm-accent)] hover:underline cursor-pointer"
                            >
                              {plan.price === "CUSTOM"
                                ? "Set Numeric Price"
                                : "Use CUSTOM Quote"}
                            </button>
                          </div>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono font-bold text-xs text-[var(--adm-accent)]">
                              {form.currencySymbol}
                            </span>
                            <input
                              type="text"
                              value={plan.price}
                              onChange={(e) =>
                                updatePlan(idx, { price: e.target.value })
                              }
                              className="adm-input pl-8 font-mono font-bold"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="adm-label">Billing Cadence</label>
                          <input
                            type="text"
                            value={plan.cadence ?? ""}
                            onChange={(e) =>
                              updatePlan(idx, { cadence: e.target.value })
                            }
                            placeholder="/ month"
                            className="adm-input"
                          />
                        </div>

                        <div>
                          <label className="adm-label">Button Text</label>
                          <input
                            type="text"
                            value={plan.ctaText}
                            onChange={(e) =>
                              updatePlan(idx, { ctaText: e.target.value })
                            }
                            placeholder="Start with 30"
                            className="adm-input"
                          />
                        </div>

                        <div>
                          <label className="adm-label">Short Tagline</label>
                          <input
                            type="text"
                            value={plan.tagline}
                            onChange={(e) =>
                              updatePlan(idx, { tagline: e.target.value })
                            }
                            className="adm-input"
                          />
                        </div>
                      </div>

                      {/* WhatsApp Message */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="adm-label mb-0">
                            Pre-filled WhatsApp Inquiry Message
                          </label>
                          <button
                            type="button"
                            onClick={() => syncWhatsAppMsg(idx)}
                            className="text-xs font-medium text-[var(--adm-accent)] hover:underline cursor-pointer"
                          >
                            Sync with current price
                          </button>
                        </div>
                        <input
                          type="text"
                          value={plan.whatsappMessage}
                          onChange={(e) =>
                            updatePlan(idx, { whatsappMessage: e.target.value })
                          }
                          className="adm-input text-xs"
                        />
                      </div>

                      {/* Deliverables / Features */}
                      <div className="pt-3 border-t border-[var(--adm-border)] space-y-3">
                        <label className="adm-label mb-0">
                          Included Deliverables ({plan.features.length})
                        </label>

                        <div className="space-y-2">
                          {plan.features.map((feat, fIdx) => (
                            <div key={fIdx} className="flex items-center gap-2">
                              <Check className="w-3.5 h-3.5 text-[var(--adm-accent)] shrink-0" />
                              <input
                                type="text"
                                value={feat}
                                onChange={(e) => {
                                  const next = [...plan.features];
                                  next[fIdx] = e.target.value;
                                  updatePlan(idx, { features: next });
                                }}
                                className="adm-input min-h-[36px] py-1.5 flex-1"
                              />
                              <button
                                type="button"
                                onClick={() => removeFeature(idx, fIdx)}
                                aria-label="Remove feature"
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
                            value={newFeatureInputs[plan.id] || ""}
                            onChange={(e) =>
                              setNewFeatureInputs((prev) => ({
                                ...prev,
                                [plan.id]: e.target.value,
                              }))
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                addFeature(idx);
                              }
                            }}
                            placeholder="Add another deliverable bullet..."
                            className="adm-input min-h-[38px] flex-1"
                          />
                          <button
                            type="button"
                            onClick={() => addFeature(idx)}
                            className="adm-btn-secondary min-h-[38px] px-3 text-xs shrink-0"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add Feature</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. LIVE PRICING PREVIEW */}
        <section className="adm-card p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-[var(--adm-accent)]" />
              <h3 className="text-sm sm:text-base font-semibold text-[var(--adm-text)]">
                Live Website Preview
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setShowLivePreview((p) => !p)}
              className="adm-btn-secondary min-h-[32px] py-1 px-3 text-xs"
            >
              {showLivePreview ? "Hide Preview" : "Show Preview"}
            </button>
          </div>

          {showLivePreview && (
            <div className="rounded-xl bg-[#090D0B] p-5 sm:p-6 border border-[#1F2A25]">
              <div
                className={`grid gap-5 items-stretch ${
                  form.plans.length === 1
                    ? "grid-cols-1 max-w-sm mx-auto"
                    : form.plans.length === 2
                    ? "grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto"
                    : "grid-cols-1 lg:grid-cols-3"
                }`}
              >
                {form.plans.map((plan) => {
                  const isPop = !!plan.popular;
                  const showAmounts = form.showPricesOnMainPage !== false;
                  const displayPrice = showAmounts
                    ? formatPlanPrice(plan.price, form.currencySymbol)
                    : "CUSTOM QUOTE";
                  const isCustom = /^custom$/i.test((plan.price || "").trim());
                  const cadence = !showAmounts
                    ? "Tailored to scope"
                    : plan.cadence !== undefined && plan.cadence !== null
                    ? plan.cadence
                    : isCustom
                    ? ""
                    : "/ month";

                  return (
                    <div
                      key={`preview-${plan.id}`}
                      className={`p-5 rounded-xl border relative flex flex-col justify-between ${
                        isPop
                          ? "bg-[#1B2420] border-[#00E5A0] ring-1 ring-[#00E5A0]/40"
                          : "bg-[#151C19] border-[#2A3832]"
                      }`}
                    >
                      {isPop && (
                        <div className="absolute -top-2.5 left-5 px-2.5 py-0.5 rounded bg-[#00E5A0] text-[#090D0B] font-mono text-[9px] font-bold uppercase tracking-wider">
                          RECOMMENDED CHOICE
                        </div>
                      )}

                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="font-sans font-semibold text-xs text-[#F5F7F6] tracking-widest uppercase">
                            {plan.name}
                          </span>
                          {plan.volume && (
                            <span className="text-[10px] font-mono text-[#00E5A0] bg-[#222D28] px-2 py-0.5 rounded border border-[#1B5E47]">
                              {plan.volume}
                            </span>
                          )}
                        </div>

                        <div className="flex items-baseline gap-1.5 my-2">
                          <span className="font-display text-3xl font-medium text-[#F5F7F6]">
                            {displayPrice}
                          </span>
                          {cadence && (
                            <span className="text-xs font-mono text-[#9BAAA2]">
                              {cadence}
                            </span>
                          )}
                        </div>

                        {plan.tagline && (
                          <p className="text-xs text-[#CBD6D0] mb-4">
                            {plan.tagline}
                          </p>
                        )}

                        <div className="space-y-2 pt-3 border-t border-[#1F2A25] mb-5">
                          {plan.features.map((feat, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-2 text-xs text-[#CBD6D0]"
                            >
                              <Check className="w-3.5 h-3.5 text-[#00E5A0] shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div
                        className={`w-full py-2.5 rounded text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 ${
                          isPop
                            ? "bg-[#00E5A0] text-[#090D0B]"
                            : "bg-[#1B2420] text-[#F5F7F6] border border-[#1B5E47]"
                        }`}
                      >
                        <span>{plan.ctaText || "Select Plan"}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-[var(--adm-border)] flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs text-[var(--adm-muted)]">
              Changes apply to your live pricing cards and WhatsApp booking links immediately after saving.
            </span>
            <button type="submit" disabled={saving} className="adm-btn-primary">
              {saving ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Saving Pricing...</span>
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  <span>Save Pricing &amp; Plans</span>
                </>
              )}
            </button>
          </div>
        </section>
      </form>

      <StickySaveBar
        dirty={dirty}
        saving={saving}
        label="Pricing & Plans have unsaved changes"
        saveText="Save Pricing"
        onDiscard={onDiscard}
        onSave={onSave}
      />
    </div>
  );
}
