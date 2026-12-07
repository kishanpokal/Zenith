"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    num: "01",
    question: "What types of videos do you edit?",
    answer:
      "We edit short-form Reels, TikToks, YouTube Shorts, podcasts, talking-head videos, and long-form YouTube videos. All videos are edited to keep viewers watching longer.",
  },
  {
    num: "02",
    question: "How do I send my raw video files?",
    answer:
      "You can upload your video files to Google Drive, Dropbox, or OneDrive and share the link with us. It takes less than 2 minutes.",
  },
  {
    num: "03",
    question: "Can you match my brand or channel style?",
    answer:
      "Yes. Share 2–3 links or past videos you like, and we will match your exact font, colors, subtitle style, and cut pacing.",
  },
  {
    num: "04",
    question: "How do revisions work?",
    answer:
      "We send you a private preview link where you can watch the video and leave notes. We make quick edits until you are 100% happy with the final video.",
  },
  {
    num: "05",
    question: "Do you include sound effects and music?",
    answer:
      "Yes. Every video includes sound effects (whooshes, pops, impacts) and clean background music that fits your content without copyright strikes.",
  },
  {
    num: "06",
    question: "How fast is delivery?",
    answer:
      "First cuts are delivered within 24 to 48 hours so you can post consistently without delays.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      className="section-editorial bg-[#090D0B] border-b border-[#1F2A25]"
      id="faq"
      aria-labelledby="faq-title"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Editorial Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[5px] bg-[#151C19] border border-[#1F2A25] mb-4 type-timecode text-[#CBD6D0]">
              <span className="text-[#00E5A0] font-bold">08</span>
              <span className="text-[#2A3832]">/</span>
              <span>FREQUENT QUESTIONS</span>
            </div>

            <h2 className="type-section-title text-[#F5F7F6]" id="faq-title">
              QUESTIONS &amp; <br />
              <span className="font-editorial text-[#00E5A0] lowercase">
                answers.
              </span>
            </h2>

            <p className="mt-5 type-body text-[#CBD6D0] max-w-md">
              Quick, honest answers about turnaround time, revisions, file transfer, and pricing.
            </p>
          </div>

          {/* Right Accordion Stack */}
          <div className="lg:col-span-7 divide-y divide-[#1F2A25] border-y border-[#2A3832]">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const triggerId = `faq-trigger-${faq.num}`;
              const panelId = `faq-panel-${faq.num}`;

              return (
                <div key={faq.num}>
                  <button
                    id={triggerId}
                    type="button"
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full py-5 sm:py-6 flex items-center justify-between text-left group gap-4 min-h-[56px] focus:outline-none focus-visible:text-[#00E5A0]"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-5">
                      <span
                        className={cn(
                          "font-mono text-xs shrink-0 transition-colors duration-200",
                          isOpen ? "text-[#00E5A0] font-bold" : "text-[#9BAAA2] group-hover:text-[#00E5A0]"
                        )}
                      >
                        {faq.num}
                      </span>
                      <span
                        className={cn(
                          "text-base sm:text-lg font-sans font-medium transition-colors duration-200 leading-snug",
                          isOpen
                            ? "text-[#00E5A0]"
                            : "text-[#F5F7F6] group-hover:text-[#00E5A0]"
                        )}
                      >
                        {faq.question}
                      </span>
                    </div>

                    <span
                      className={cn(
                        "w-8 h-8 rounded-[5px] border flex items-center justify-center shrink-0 transition-colors duration-200",
                        isOpen
                          ? "bg-[#1B2420] border-[#00E5A0] text-[#00E5A0]"
                          : "bg-[#151C19] border-[#2A3832] text-[#9BAAA2] group-hover:border-[#1B5E47] group-hover:text-[#00E5A0]"
                      )}
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pl-8 sm:pl-10 pr-6 text-sm sm:text-[15px] text-[#CBD6D0] leading-relaxed font-sans max-w-2xl">
                          <p>{faq.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export const FAQSection = FaqSection;
