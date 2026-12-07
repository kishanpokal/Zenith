"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site-config";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-[#090909] border-t border-[#242424] text-[#F5F0E8] pb-24 md:pb-0"
      aria-label="Footer"
    >
      <div className="container-editorial py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 pb-12 sm:pb-14 border-b border-[#242424]">
          {/* Brand Column */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-flex items-center gap-3 mb-4 group">
                <div className="relative w-7 h-7 rounded-[5px] overflow-hidden border border-[#303030] group-hover:border-[#665238] transition-colors bg-[#111111]">
                  <img
                    src="/brand/zenith-badge.png"
                    alt="Zenith Video Editing Studio Logo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-sans font-semibold text-sm tracking-[0.14em] text-[#F5F0E8] uppercase">
                  ZENITH STUDIO
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#C49A5A]" />
              </Link>

              <p className="text-sm text-[#C1BBB2] max-w-sm font-sans leading-relaxed mb-5">
                High-impact video editing for creators and brands. Fast pacing, clean sound, and motion graphics that keep viewers watching.
              </p>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[5px] bg-[#111111] border border-[#242424] text-[10px] font-mono text-[#C1BBB2] tracking-[0.12em]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#779879]" />
                <span className="uppercase">AVAILABLE FOR NEW PROJECTS</span>
              </div>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="md:col-span-2">
            <div className="type-timecode text-[#C49A5A] mb-4 font-bold">
              NAVIGATION
            </div>
            <ul className="space-y-2.5 text-xs font-mono text-[#888078]">
              <li>
                <a href="/#work" className="hover:text-[#C49A5A] transition-colors">
                  01 / Work
                </a>
              </li>
              <li>
                <a href="/#services" className="hover:text-[#C49A5A] transition-colors">
                  02 / Services
                </a>
              </li>
              <li>
                <a href="/#process" className="hover:text-[#C49A5A] transition-colors">
                  03 / How It Works
                </a>
              </li>
              <li>
                <a href="/#pricing" className="hover:text-[#C49A5A] transition-colors">
                  04 / Pricing
                </a>
              </li>
              <li>
                <a href="/#faq" className="hover:text-[#C49A5A] transition-colors">
                  05 / FAQ
                </a>
              </li>
              <li>
                <Link href="/work" className="hover:text-[#C49A5A] transition-colors">
                  06 / Archive
                </Link>
              </li>
            </ul>
          </div>

          {/* Disciplines */}
          <div className="md:col-span-3">
            <div className="type-timecode text-[#C49A5A] mb-4 font-bold">
              WHAT WE DO
            </div>
            <ul className="space-y-2.5 text-sm font-sans text-[#C1BBB2]">
              <li>Shorts &amp; Reels Editing</li>
              <li>YouTube Longform Videos</li>
              <li>Sound Design &amp; Audio Mix</li>
              <li>Cinematic Color Grading</li>
              <li>Animated Subtitles &amp; Motion Graphics</li>
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="md:col-span-3">
            <div className="type-timecode text-[#C49A5A] mb-4 font-bold">
              CONTACT
            </div>
            <ul className="space-y-2.5 text-[11px] font-mono text-[#C1BBB2]">
              <li>
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C49A5A] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span>WhatsApp: {siteConfig.contact.whatsappDisplay}</span>
                  <span className="text-[#C49A5A]">↗</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.phoneUrl || `tel:${siteConfig.contact.whatsappNumber}`}
                  className="hover:text-[#C49A5A] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span>Mobile: {siteConfig.contact.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-[#888078] hover:text-[#C49A5A] transition-colors whitespace-nowrap block"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="text-[#888078] text-[10px] pt-1">
                Direct Communication · Fast Response
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Hairline Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#888078]">
          <div>
            &copy; {currentYear} ZENITH EDITS. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-3">
            <span>PRORES 422 HQ</span>
            <span className="text-[#303030]">·</span>
            <span>4K 60FPS</span>
            <span className="text-[#303030]">·</span>
            <span className="text-[#C49A5A]">LOCKED TIMECODE 24.00</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
