"use client";

import React, { useState } from "react";
import { CloudUpload, Scissors, Sparkles, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface PipelineStep {
  num: string;
  phase: string;
  title: string;
  highlight: string;
  tagline: string;
  spec: string;
  icon: any;
}

const STEPS: PipelineStep[] = [
  {
    num: "01",
    phase: "STEP 01",
    title: "Send",
    highlight: "Footage",
    tagline: "Upload your raw video files to Google Drive or Dropbox with a short note on what you need.",
    spec: "GOOGLE DRIVE / DROPBOX",
    icon: CloudUpload,
  },
  {
    num: "02",
    phase: "STEP 02",
    title: "First",
    highlight: "Cut",
    tagline: "We remove pauses, build a strong hook, and edit the main story so the video flows smoothly.",
    spec: "FAST PACING & FLOW",
    icon: Scissors,
  },
  {
    num: "03",
    phase: "STEP 03",
    title: "Sound &",
    highlight: "Effects",
    tagline: "We add animated captions, sound effects, background music, and vibrant cinematic colors.",
    spec: "CAPTIONS, SFX & COLOR",
    icon: Sparkles,
  },
  {
    num: "04",
    phase: "STEP 04",
    title: "Final",
    highlight: "Delivery",
    tagline: "You get your finished 4K video within 24 to 48 hours, ready to post on your channels.",
    spec: "READY TO POST",
    icon: CheckCircle2,
  },
];

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      className="section-editorial bg-[#151C19] relative overflow-hidden select-none border-b border-[#1F2A25]"
      id="process"
      aria-label="Zenith Post-Production Process"
    >
      <div className="container-editorial relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 pb-6 border-b border-[#1F2A25]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[5px] bg-[#1B2420] border border-[#2A3832] mb-4 type-timecode text-[#CBD6D0]">
              <span className="text-[#00E5A0] font-bold">05</span>
              <span className="text-[#2A3832]">/</span>
              <span>HOW IT WORKS</span>
            </div>

            <h2 className="type-section-title text-[#F5F7F6]">
              RAW FOOTAGE TO <br />
              <span className="font-editorial text-[#00E5A0] lowercase">
                ready-to-post.
              </span>
            </h2>
          </div>

          <p className="type-body text-[#CBD6D0] max-w-md md:text-right">
            A simple 4-step editing process with direct access to your lead editor.
          </p>
        </div>

        {/* MOBILE EDITORIAL VERTICAL TIMELINE (< md) */}
        <div className="md:hidden border-l border-[#2A3832] pl-6 space-y-9 mb-10 ml-2">
          {STEPS.map((step) => {
            const StepIcon = step.icon;
            return (
              <div key={step.num} className="relative">
                <span className="absolute -left-[30px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#151C19] border-2 border-[#00E5A0]" />

                <div className="flex items-center gap-2 mb-1.5 type-timecode text-[#00E5A0]">
                  <span className="font-bold">{step.num}</span>
                  <span className="text-[#2A3832]">/</span>
                  <span className="text-[#9BAAA2]">{step.phase}</span>
                </div>

                <h3 className="type-card-title text-[#F5F7F6]">
                  {step.title}{" "}
                  <span className="font-editorial text-[#00E5A0] lowercase">
                    {step.highlight}
                  </span>
                </h3>

                <p className="text-sm text-[#CBD6D0] font-sans leading-relaxed mt-2 mb-3">
                  {step.tagline}
                </p>

                <div className="inline-flex items-center gap-2 text-[10px] font-mono text-[#CBD6D0] bg-[#1B2420] px-2.5 py-1 rounded-[4px] border border-[#2A3832]">
                  <StepIcon className="w-3 h-3 text-[#00E5A0]" />
                  <span>{step.spec}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* DESKTOP EDITORIAL NUMBERED TIMELINE (>= md) */}
        <div className="hidden md:block mb-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 rounded-[10px] bg-[#090D0B]/60 border border-[#2A3832] divide-y md:divide-y-0 md:divide-x divide-[#1F2A25] overflow-hidden">
            {STEPS.map((step, idx) => {
              const isCurrent = activeStep === idx;
              const StepIcon = step.icon;

              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  className={cn(
                    "text-left p-7 lg:p-8 transition-colors duration-300 relative group flex flex-col justify-between min-h-[290px] focus:outline-none focus-visible:bg-[#1B2420]",
                    isCurrent ? "bg-[#1B2420]" : "bg-transparent hover:bg-[#1B2420]/60",
                    idx < 2 && "md:border-b lg:border-b-0 border-[#1F2A25]"
                  )}
                >
                  {/* Top Timeline Rail Accent */}
                  <span
                    className={cn(
                      "absolute top-0 left-0 right-0 h-[2px] transition-colors duration-300",
                      isCurrent ? "bg-[#00E5A0]" : "bg-transparent"
                    )}
                  />

                  <div className="w-full">
                    <div className="flex items-center justify-between mb-6">
                      <span
                        className={cn(
                          "font-display text-4xl font-medium transition-colors duration-200",
                          isCurrent ? "text-[#00E5A0]" : "text-[#00E5A0]/65 group-hover:text-[#00E5A0]"
                        )}
                      >
                        {step.num}
                      </span>
                      <span className="type-timecode text-[#9BAAA2] px-2.5 py-1 rounded-[4px] bg-[#151C19] border border-[#1F2A25]">
                        {step.phase}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-medium text-[#F5F7F6] leading-snug mb-1">
                      {step.title}{" "}
                      <span className="italic text-[#00E5A0] lowercase">
                        {step.highlight}
                      </span>
                    </h3>

                    <p className="text-sm text-[#CBD6D0] font-sans leading-relaxed mt-3">
                      {step.tagline}
                    </p>
                  </div>

                  <div className="w-full pt-4 mt-6 border-t border-[#1F2A25] flex items-center justify-between type-timecode text-[#9BAAA2]">
                    <span className="flex items-center gap-2 truncate">
                      <StepIcon className="w-3.5 h-3.5 text-[#00E5A0] shrink-0" />
                      <span className="truncate">{step.spec}</span>
                    </span>
                    <span
                      className={cn(
                        "transition-transform duration-200 shrink-0 ml-2",
                        isCurrent ? "translate-x-1 text-[#00E5A0]" : "text-[#9BAAA2]"
                      )}
                    >
                      →
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Turnaround Specifications Bar */}
        <div className="p-4 sm:px-6 rounded-[6px] bg-[#1B2420] border border-[#2A3832] flex flex-wrap items-center justify-between gap-3 type-timecode text-[#9BAAA2]">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E5A0]" />
            <span className="text-[#CBD6D0]">FAST DELIVERY:</span>
            <span className="text-[#00E5A0] font-bold">24 TO 48 HOURS</span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-[#9BAAA2]">
            <span>FAST REVISIONS UNTIL APPROVED</span>
            <span className="text-[#2A3832]">·</span>
            <span>DIRECT CHAT WITH YOUR EDITOR</span>
          </div>
        </div>
      </div>
    </section>
  );
}
