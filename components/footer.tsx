"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site-config";

import type { SectionVisibilitySettings } from "@/lib/settings-service";

interface FooterProps {
  sectionVisibility?: Partial<SectionVisibilitySettings>;
}

export function Footer({ sectionVisibility }: FooterProps = {}) {
  const currentYear = new Date().getFullYear();

  const footerNav = [
    { label: "Work", href: "/#work", visKey: "selectedWork" as const },
    { label: "Services", href: "/#services", visKey: "services" as const },
    { label: "How It Works", href: "/#process", visKey: "process" as const },
    { label: "Pricing", href: "/#pricing", visKey: "pricing" as const },
    { label: "FAQ", href: "/#faq", visKey: "faq" as const },
  ].filter((item) => !sectionVisibility || sectionVisibility[item.visKey] !== false);

  return (
    <footer
      className="bg-[#090D0B] border-t border-[#1F2A25] text-[#F5F7F6] pb-24 md:pb-0"
      aria-label="Footer"
    >
      <div className="container-editorial py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 pb-12 sm:pb-14 border-b border-[#1F2A25]">
          {/* Brand Column */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-flex items-center gap-3 mb-4 group">
                <div className="relative w-7 h-7 rounded-[5px] overflow-hidden border border-[#2A3832] group-hover:border-[#1B5E47] transition-colors bg-[#151C19]">
                  <img
                    src="/brand/zenith-badge.png"
                    alt="Zenith Video Editing Studio Logo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-sans font-semibold text-sm tracking-[0.14em] text-[#F5F7F6] uppercase">
                  ZENITH STUDIO
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#00E5A0]" />
              </Link>

              <p className="text-sm text-[#CBD6D0] max-w-sm font-sans leading-relaxed mb-5">
                High-impact video editing for creators and brands. Fast pacing, clean sound, and motion graphics that keep viewers watching.
              </p>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[5px] bg-[#151C19] border border-[#1F2A25] text-[10px] font-mono text-[#CBD6D0] tracking-[0.12em]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00E5A0]" />
                <span className="uppercase">AVAILABLE FOR NEW PROJECTS</span>
              </div>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="md:col-span-2">
            <div className="type-timecode text-[#00E5A0] mb-4 font-bold">
              NAVIGATION
            </div>
            <ul className="space-y-2.5 text-xs font-mono text-[#9BAAA2]">
              {footerNav.map((item, idx) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-[#00E5A0] transition-colors">
                    {String(idx + 1).padStart(2, "0")} / {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/work" className="hover:text-[#00E5A0] transition-colors">
                  {String(footerNav.length + 1).padStart(2, "0")} / Archive
                </Link>
              </li>
            </ul>
          </div>

          {/* Disciplines */}
          <div className="md:col-span-3">
            <div className="type-timecode text-[#00E5A0] mb-4 font-bold">
              WHAT WE DO
            </div>
            <ul className="space-y-2.5 text-sm font-sans text-[#CBD6D0]">
              <li>Shorts &amp; Reels Editing</li>
              <li>YouTube Longform Videos</li>
              <li>Sound Design &amp; Audio Mix</li>
              <li>Cinematic Color Grading</li>
              <li>Animated Subtitles &amp; Motion Graphics</li>
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="md:col-span-3">
            <div className="type-timecode text-[#00E5A0] mb-4 font-bold">
              CONTACT
            </div>
            <ul className="space-y-2.5 text-[11px] font-mono text-[#CBD6D0]">
              <li>
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00E5A0] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span>WhatsApp: {siteConfig.contact.whatsappDisplay}</span>
                  <span className="text-[#00E5A0]">↗</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.phoneUrl || `tel:${siteConfig.contact.whatsappNumber}`}
                  className="hover:text-[#00E5A0] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span>Mobile: {siteConfig.contact.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-[#9BAAA2] hover:text-[#00E5A0] transition-colors whitespace-nowrap block"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="text-[#9BAAA2] text-[10px] pt-1">
                Direct Communication · Fast Response
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Hairline Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#9BAAA2]">
          <div>
            &copy; {currentYear} ZENITH EDITS. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-3">
            <span>PRORES 422 HQ</span>
            <span className="text-[#2A3832]">·</span>
            <span>4K 60FPS</span>
            <span className="text-[#2A3832]">·</span>
            <span className="text-[#00E5A0]">LOCKED TIMECODE 24.00</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
