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
      className="section-editorial bg-[#090909] border-b border-[#242424]"
      id="faq"
      aria-labelledby="faq-title"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Editorial Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[5px] bg-[#111111] border border-[#242424] mb-4 type-timecode text-[#C1BBB2]">
              <span className="text-[#C49A5A] font-bold">08</span>
              <span className="text-[#303030]">/</span>
              <span>FREQUENT QUESTIONS</span>
            </div>

            <h2 className="type-section-title text-[#F5F0E8]" id="faq-title">
              QUESTIONS &amp; <br />
              <span className="font-editorial text-[#C49A5A] lowercase">
                answers.
              </span>
            </h2>

            <p className="mt-5 type-body text-[#C1BBB2] max-w-md">
              Quick, honest answers about turnaround time, revisions, file transfer, and pricing.
            </p>
          </div>

          {/* Right Accordion Stack */}
          <div className="lg:col-span-7 divide-y divide-[#242424] border-y border-[#303030]">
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
                    className="w-full py-5 sm:py-6 flex items-center justify-between text-left group gap-4 min-h-[56px] focus:outline-none focus-visible:text-[#C49A5A]"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-5">
                      <span
                        className={cn(
                          "font-mono text-xs shrink-0 transition-colors duration-200",
                          isOpen ? "text-[#C49A5A] font-bold" : "text-[#888078] group-hover:text-[#C49A5A]"
                        )}
                      >
                        {faq.num}
                      </span>
                      <span
                        className={cn(
                          "text-base sm:text-lg font-sans font-medium transition-colors duration-200 leading-snug",
                          isOpen
                            ? "text-[#C49A5A]"
                            : "text-[#F5F0E8] group-hover:text-[#C49A5A]"
                        )}
                      >
                        {faq.question}
                      </span>
                    </div>

                    <span
                      className={cn(
                        "w-8 h-8 rounded-[5px] border flex items-center justify-center shrink-0 transition-colors duration-200",
                        isOpen
                          ? "bg-[#181818] border-[#C49A5A] text-[#C49A5A]"
                          : "bg-[#111111] border-[#303030] text-[#888078] group-hover:border-[#665238] group-hover:text-[#C49A5A]"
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
                        <div className="pb-6 pl-8 sm:pl-10 pr-6 text-sm sm:text-[15px] text-[#C1BBB2] leading-relaxed font-sans max-w-2xl">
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
