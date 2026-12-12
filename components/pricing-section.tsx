"use client";

import React from "react";
import { siteConfig } from "@/data/site-config";
import { Check, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  PricingSettings,
  DEFAULT_PRICING_SETTINGS,
  formatPlanPrice,
} from "@/data/pricing";

interface PricingSectionProps {
  onSelectPackage?: (pkg: string) => void;
  pricingSettings?: PricingSettings;
}

export function PricingSection({
  onSelectPackage,
  pricingSettings,
}: PricingSectionProps = {}) {
  const config = pricingSettings || DEFAULT_PRICING_SETTINGS;
  const showExplicitPrices = config.showPricesOnMainPage !== false;
  const currencySymbol = config.currencySymbol || "$";
  const plans =
    config.plans && config.plans.length > 0
      ? config.plans
      : DEFAULT_PRICING_SETTINGS.plans;

  return (
    <section
      className="section-editorial bg-[#090D0B] relative overflow-hidden select-none border-b border-[#1F2A25]"
      id="pricing"
      aria-label="Zenith Post-Production Investment"
    >
      <div className="container-editorial relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 pb-6 border-b border-[#1F2A25]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[5px] bg-[#151C19] border border-[#1F2A25] mb-4 type-timecode text-[#CBD6D0]">
              <span className="text-[#00E5A0] font-bold">06</span>
              <span className="text-[#2A3832]">/</span>
              <span>PACKAGES &amp; PRICING</span>
            </div>

            <h2 className="type-section-title text-[#F5F7F6]">
              {config.headline || "SIMPLE PRICING."} <br />
              <span className="font-editorial text-[#00E5A0] lowercase">
                {config.headlineHighlight || "zero guesswork."}
              </span>
            </h2>
          </div>

          <p className="type-body text-[#CBD6D0] max-w-md md:text-right">
            {config.subheadline ||
              "Choose a package that fits your publishing schedule. No surprise fees."}
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div
          className={cn(
            "grid gap-6 sm:gap-8 items-stretch",
            plans.length === 1 && "grid-cols-1 max-w-md mx-auto",
            plans.length === 2 && "grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto",
            plans.length >= 3 && "grid-cols-1 lg:grid-cols-3"
          )}
        >
          {plans.map((plan) => {
            const isPop = !!plan.popular;
            const rawDisplayPrice = formatPlanPrice(plan.price, currencySymbol);
            const isCustom = /^custom$/i.test((plan.price || "").trim());
            const displayPrice = showExplicitPrices ? rawDisplayPrice : "CUSTOM QUOTE";
            const cadence = !showExplicitPrices
              ? "Tailored to scope"
              : plan.cadence !== undefined && plan.cadence !== null
              ? plan.cadence
              : isCustom
              ? ""
              : "/ month";

            let whatsappMsg = showExplicitPrices
              ? plan.whatsappMessage ||
                `Hi Zenith! I want to start a project with the ${plan.name} package (${plan.volume} / ${rawDisplayPrice}).`
              : `Hi Zenith! I want to inquire about the ${plan.name} package (${plan.volume}).`;
            if (showExplicitPrices && !isCustom) {
              whatsappMsg = whatsappMsg.replace(
                /(?:C\$|A\$|[$€£₹¥]|(?:USD|EUR|GBP|INR|AED|Rs\.?)\s*)\s*[0-9,]+(?:\.[0-9]+)?/gi,
                rawDisplayPrice
              );
            }

            const whatsappBase = siteConfig.contact.whatsappNumber
              ? `https://wa.me/${siteConfig.contact.whatsappNumber}`
              : siteConfig.contact.whatsappUrl.split("?")[0];
            const planWhatsAppUrl = `${whatsappBase}?text=${encodeURIComponent(whatsappMsg)}`;

            return (
              <div
                key={plan.id}
                className={cn(
                  "p-7 xl:p-9 rounded-[10px] border transition-colors duration-300 relative flex flex-col justify-between h-full",
                  isPop
                    ? "bg-[#1B2420] border-[#1B5E47] border-t-2 border-t-[#00E5A0]"
                    : isCustom
                    ? "bg-[#151C19] border-[#2A3832] hover:border-[#1B5E47]"
                    : "bg-[#151C19] border-[#2A3832] hover:border-[#1B5E47]"
                )}
              >
                {isPop && (
                  <div className="absolute -top-3 left-7 px-3 py-1 rounded-[4px] bg-[#00E5A0] text-[#090D0B] font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
                    RECOMMENDED CHOICE
                  </div>
                )}

                <div className="flex-1 flex flex-col">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-sans font-semibold text-sm text-[#F5F7F6] tracking-[0.14em] uppercase">
                      {plan.name}
                    </span>
                    {plan.volume && (
                      <span
                        className={cn(
                          "text-[10px] font-mono uppercase tracking-[0.12em] px-2.5 py-1 rounded-[4px] border",
                          isPop
                            ? "bg-[#222D28] border-[#1B5E47] text-[#00E5A0]"
                            : "bg-[#1B2420] border-[#1F2A25] text-[#CBD6D0]"
                        )}
                      >
                        {plan.volume}
                      </span>
                    )}
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 my-3">
                    <span className="font-display text-4xl sm:text-5xl font-medium text-[#F5F7F6] tracking-tight">
                      {displayPrice}
                    </span>
                    {cadence && (
                      <span className="text-xs font-mono text-[#9BAAA2]">
                        {cadence}
                      </span>
                    )}
                  </div>

                  {/* Tagline */}
                  {plan.tagline && (
                    <p className="text-sm text-[#CBD6D0] font-sans leading-relaxed mb-7">
                      {plan.tagline}
                    </p>
                  )}

                  {/* Features List */}
                  <div className="space-y-3 pt-6 border-t border-[#1F2A25] mb-8 flex-1">
                    {plan.features.map((feat, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-[#CBD6D0]"
                      >
                        <Check className="w-4 h-4 text-[#00E5A0] shrink-0 mt-0.5" />
                        <span className="font-sans leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <a
                  href={planWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onSelectPackage?.(plan.name)}
                  className={cn(
                    "w-full py-3.5 px-5 rounded-[5px] text-xs font-sans font-semibold uppercase tracking-[0.08em] flex items-center justify-center gap-2 transition-colors duration-200 min-h-[46px]",
                    isPop
                      ? "bg-[#00E5A0] text-[#090D0B] hover:bg-[#63F5C2] active:bg-[#00B880]"
                      : isCustom
                      ? "bg-transparent text-[#00E5A0] hover:bg-[#00E5A0] hover:text-[#090D0B] border border-[#00E5A0]"
                      : "bg-[#1B2420] text-[#F5F7F6] hover:bg-[#00E5A0] hover:text-[#090D0B] border border-[#1B5E47] hover:border-[#00E5A0]"
                  )}
                >
                  <span>{plan.ctaText || "Discuss your project"}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Reassurance Strip */}
        <div className="mt-12 text-center type-timecode text-[#9BAAA2] flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <span>NO HIDDEN FEES</span>
          <span className="text-[#2A3832]">·</span>
          <span>CANCEL OR PAUSE ANYTIME</span>
          <span className="text-[#2A3832]">·</span>
          <span>100% SATISFACTION GUARANTEED</span>
        </div>
      </div>
    </section>
  );
}
