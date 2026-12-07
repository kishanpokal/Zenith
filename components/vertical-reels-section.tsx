"use client";

import React, { useState, useEffect } from "react";
import { Project, projects as fallbackProjects } from "@/data/projects";
import { ReelsFeed } from "@/components/work/reels-feed";
import { Smartphone, ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface VerticalReelsSectionProps {
  onSelectProject: (project: Project) => void;
  projects?: Project[];
  retentionReelIds?: string[];
}

export function VerticalReelsSection({
  onSelectProject,
  projects: initialProjects,
  retentionReelIds,
}: VerticalReelsSectionProps) {
  const [allProjects, setAllProjects] = useState<Project[]>(
    initialProjects || fallbackProjects
  );

  useEffect(() => {
    if (initialProjects && initialProjects.length > 0) {
      setAllProjects(initialProjects);
      return;
    }

    async function loadProjects() {
      try {
        const res = await fetch("/api/projects");
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setAllProjects(data.filter((p: Project) => p.published !== false));
          }
        }
      } catch {
        // Fallback
      }
    }
    loadProjects();
  }, [initialProjects]);

  const configuredReels = (retentionReelIds || [])
    .map((id) => allProjects.find((p) => p.id === id))
    .filter((p): p is Project => Boolean(p && p.published !== false));

  const fallbackFeaturedReels = allProjects.filter(
    (p) => p.aspectRatio === "9:16" && p.featured && p.published !== false
  );

  const fallbackAllReels = allProjects.filter(
    (p) => p.aspectRatio === "9:16" && p.published !== false
  );

  const combinedReels: Project[] = [];
  const seenIds = new Set<string>();

  for (const list of [configuredReels, fallbackFeaturedReels, fallbackAllReels]) {
    for (const r of list) {
      if (!seenIds.has(r.id)) {
        seenIds.add(r.id);
        combinedReels.push(r);
      }
      if (combinedReels.length === 3) break;
    }
    if (combinedReels.length === 3) break;
  }

  const displayReels = combinedReels.length > 0 ? combinedReels : allProjects.slice(0, 3);

  return (
    <section
      className="section-editorial bg-[#090909] border-b border-[#242424] relative select-none"
      id="vertical-reels"
      aria-label="9:16 Vertical Reels & Shorts Showcase"
    >
      <div className="container-editorial relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12 pb-6 border-b border-[#242424]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[5px] bg-[#111111] border border-[#242424] mb-4 type-timecode text-[#C1BBB2]">
              <span className="text-[#C49A5A] font-bold">02</span>
              <span className="text-[#303030]">/</span>
              <Smartphone className="w-3.5 h-3.5 text-[#C49A5A]" />
              <span>SHORTS &amp; REELS</span>
            </div>

            <h2 className="type-section-title text-[#F5F0E8]">
              HIGH-RETENTION <br />
              <span className="font-editorial text-[#C49A5A] lowercase">
                shorts &amp; reels.
              </span>
            </h2>
          </div>

          <div className="max-w-md md:text-right">
            <p className="type-body text-[#C1BBB2] mb-3">
              Short videos made for Instagram, TikTok, and YouTube Shorts. Strong hooks, animated captions, and sound effects that keep viewers engaged.
            </p>
            <div className="inline-flex items-center gap-2 type-timecode text-[#C49A5A]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C49A5A]" />
              <span>{displayReels.length} FEATURED REELS</span>
            </div>
          </div>
        </div>

        <ReelsFeed projects={displayReels} onSelectProject={onSelectProject} />

        {/* Bottom CTA to View Full Archive */}
        <div className="mt-10 text-center">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-xs font-sans font-semibold tracking-[0.08em] uppercase text-[#F5F0E8] hover:text-[#090909] bg-[#181818] hover:bg-[#C49A5A] border border-[#665238] hover:border-[#C49A5A] transition-colors duration-200 py-3 px-6 rounded-[5px] min-h-[44px]"
          >
            <span>View All Archived Work</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#C49A5A] group-hover:text-[#090909]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
