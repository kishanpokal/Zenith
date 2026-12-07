"use client";

import React from "react";
import { testimonialsConfig } from "@/data/testimonials";
import { CheckCircle2, ArrowUpRight } from "lucide-react";

export function TestimonialsSection() {
  if (!testimonialsConfig.showSection) return null;

  return (
    <section
      className="section-editorial bg-[#151C19] border-b border-[#1F2A25] relative"
      aria-label="Client Proof & Studio Standard"
    >
      <div className="container-editorial">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#1F2A25]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[5px] bg-[#1B2420] border border-[#2A3832] mb-4 type-timecode text-[#CBD6D0]">
              <span className="text-[#00E5A0] font-bold">07</span>
              <span className="text-[#2A3832]">/</span>
              <span>CLIENT REVIEWS</span>
            </div>

            <h2 className="type-section-title text-[#F5F7F6]">
              {testimonialsConfig.headline}
            </h2>
          </div>

          <p className="type-body text-[#CBD6D0] max-w-md md:text-right">
            {testimonialsConfig.subheadline}
          </p>
        </div>

        {testimonialsConfig.hasVerifiedFeedback && testimonialsConfig.items.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {testimonialsConfig.items.map((item) => (
              <blockquote
                key={item.id}
                className="bg-[#1B2420] border border-[#2A3832] rounded-[10px] p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <span
                    className="font-display text-5xl leading-none text-[#00E5A0] block mb-3 select-none"
                    aria-hidden="true"
                  >
                    &ldquo;
                  </span>
                  <p className="font-display italic text-2xl sm:text-[26px] text-[#F5F7F6] leading-snug mb-8">
                    {item.quote}
                  </p>
                </div>

                <footer className="pt-4 border-t border-[#1F2A25] flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-sans font-semibold text-[#F5F7F6]">
                      {item.clientName}
                    </div>
                    <div className="type-timecode text-[#9BAAA2] text-[10px] mt-0.5">
                      {item.role}
                    </div>
                  </div>
                  {item.verified && (
                    <span className="type-timecode text-[10px] text-[#00E5A0] flex items-center gap-1.5 shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>VERIFIED</span>
                    </span>
                  )}
                </footer>
              </blockquote>
            ))}
          </div>
        ) : (
          <div className="max-w-3xl mx-auto bg-[#1B2420] border border-[#2A3832] rounded-[10px] p-8 sm:p-12 text-center relative">
            <span
              className="font-display text-6xl leading-none text-[#00E5A0] block mb-2 select-none"
              aria-hidden="true"
            >
              &ldquo;
            </span>

            <p className="font-display italic text-2xl sm:text-3xl lg:text-4xl text-[#F5F7F6] leading-snug max-w-2xl mx-auto mb-6">
              {testimonialsConfig.placeholderNotice}
            </p>

            <div className="pt-6 border-t border-[#1F2A25] flex flex-col sm:flex-row items-center justify-center gap-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[5px] bg-[#151C19] border border-[#2A3832] text-[11px] font-mono text-[#00E5A0]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00E5A0]" />
                <span>We prove quality through a single paid test cut before retainers.</span>
              </div>

              <a
                href="#work"
                className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-[#F5F7F6] hover:text-[#00E5A0] transition-colors"
              >
                <span>Explore Finished Work</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#00E5A0]" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
