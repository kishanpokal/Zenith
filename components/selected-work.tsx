"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects as fallbackProjects, Project } from "@/data/projects";
import { VideoLightbox } from "@/components/video-lightbox";
import { WorkHeader, ViewMode, FormatFilter } from "@/components/work/work-header";
import { BentoGrid } from "@/components/work/bento-grid";
import { ReelsFeed } from "@/components/work/reels-feed";
import {
  matchesCategory,
  getActiveCategorySummaries,
} from "@/lib/work-categories";

const MAX_HOME_REELS = 4;

interface SelectedWorkProps {
  onSelectProject?: (project: Project) => void;
  initialProjects?: Project[];
}

export function SelectedWork({
  onSelectProject,
  initialProjects,
}: SelectedWorkProps = {}) {
  const [allProjects, setAllProjects] = useState<Project[]>(
    initialProjects && initialProjects.length > 0 ? initialProjects : fallbackProjects
  );
  const [selectedFilter, setSelectedFilter] = useState<string>("All Work");
  const [formatFilter, setFormatFilter] = useState<FormatFilter>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [audioMonitorEnabled, setAudioMonitorEnabled] = useState(false);

  const handleProjectSelect = (p: Project) => {
    if (onSelectProject) {
      onSelectProject(p);
    } else {
      setSelectedProject(p);
    }
  };

  useEffect(() => {
    if (initialProjects && initialProjects.length > 0) {
      setAllProjects(initialProjects);
      return;
    }

    async function fetchLiveProjects() {
      try {
        const res = await fetch("/api/projects");
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data)) {
            setAllProjects(data.filter((p: Project) => p.published !== false));
          }
        }
      } catch {
        // Fallback to static DEFAULT_PROJECTS
      }
    }
    fetchLiveProjects();
  }, [initialProjects]);

  const publishedProjects = useMemo(() => {
    return allProjects
      .filter((p) => p.published !== false)
      .sort(
        (a, b) =>
          Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
          (a.order || 0) - (b.order || 0)
      );
  }, [allProjects]);

  const { categories: activeSummaries, allCount } = useMemo(
    () => getActiveCategorySummaries(publishedProjects),
    [publishedProjects]
  );

  const filterCategories = useMemo(
    () => ["All Work", ...activeSummaries.map((s) => s.name)],
    [activeSummaries]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { "All Work": allCount };
    for (const s of activeSummaries) {
      counts[s.name] = s.count;
    }
    return counts;
  }, [activeSummaries, allCount]);

  // Reset active filter cleanly if dataset changes and selected category has 0 items
  useEffect(() => {
    if (selectedFilter !== "All Work" && !filterCategories.includes(selectedFilter)) {
      setSelectedFilter("All Work");
    }
  }, [filterCategories, selectedFilter]);

  const hasMixedFormats = useMemo(() => {
    const hasVertical = publishedProjects.some((p) => p.aspectRatio === "9:16");
    const hasHorizontal = publishedProjects.some((p) => p.aspectRatio === "16:9");
    return hasVertical && hasHorizontal;
  }, [publishedProjects]);

  useEffect(() => {
    if (!hasMixedFormats && formatFilter !== "all") {
      setFormatFilter("all");
    }
  }, [hasMixedFormats, formatFilter]);

  const filteredProjects = useMemo(() => {
    return publishedProjects.filter((p) => {
      if (formatFilter === "9:16" && p.aspectRatio !== "9:16") return false;
      if (formatFilter === "16:9" && p.aspectRatio !== "16:9") return false;
      return matchesCategory(p, selectedFilter);
    });
  }, [publishedProjects, formatFilter, selectedFilter]);

  // Always cap main-page showcase at 4 reels/videos regardless of active filter
  const displayList = useMemo(
    () => filteredProjects.slice(0, MAX_HOME_REELS),
    [filteredProjects]
  );

  return (
    <>
      <section
        className="work section-editorial relative overflow-hidden bg-[#111111] border-b border-[#242424]"
        id="work"
        aria-labelledby="work-title"
      >
        <div className="container-editorial relative z-10">
          <WorkHeader
            categories={filterCategories}
            selectedFilter={selectedFilter}
            onSelectFilter={(cat) => setSelectedFilter(cat)}
            viewMode={viewMode}
            onChangeViewMode={setViewMode}
            totalProjects={filteredProjects.length}
            categoryCounts={categoryCounts}
            audioMonitorEnabled={audioMonitorEnabled}
            onToggleAudioMonitor={() => setAudioMonitorEnabled((prev) => !prev)}
            formatFilter={formatFilter}
            onChangeFormatFilter={hasMixedFormats ? setFormatFilter : undefined}
          />

          {viewMode === "grid" && (
            <BentoGrid
              projects={displayList}
              onSelectProject={handleProjectSelect}
              selectedFilter={selectedFilter}
              audioMonitorEnabled={audioMonitorEnabled}
              limit={MAX_HOME_REELS}
              showViewAllCta={false}
            />
          )}

          {viewMode === "reels" && (
            <ReelsFeed
              projects={displayList}
              onSelectProject={handleProjectSelect}
            />
          )}

          {/* SEE ALL WORK ARCHIVE CALLOUT (Always shown below showcase) */}
          <div className="mt-12 sm:mt-14 p-6 sm:p-8 rounded-[10px] bg-[#181818] border border-[#303030] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 type-timecode text-[#C49A5A] mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C49A5A]" />
                <span>FULL CATEGORY FOLDERS · {allCount} TOTAL CUTS</span>
              </div>
              <h4 className="type-card-title text-[#F5F0E8]">
                Want to explore every edit by category?
              </h4>
              <p className="text-sm text-[#C1BBB2] font-sans mt-1.5 max-w-xl">
                Open our organized studio folders to browse every Reels, Talking Head, and Motion Graphics project in full.
              </p>
            </div>

            <Link
              href="/work"
              className="px-6 py-3.5 rounded-[5px] bg-[#C49A5A] hover:bg-[#D6B477] active:bg-[#A98245] text-[#090909] font-sans font-semibold text-xs uppercase tracking-[0.08em] transition-colors duration-200 flex items-center gap-2 whitespace-nowrap group shrink-0 min-h-[44px]"
            >
              <span>See All Work</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </Link>
          </div>
        </div>
      </section>

      {selectedProject && (
        <VideoLightbox
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNext={() => {
            const curIdx = displayList.findIndex((p) => p.id === selectedProject.id);
            if (curIdx !== -1) {
              const nextIdx = (curIdx + 1) % displayList.length;
              setSelectedProject(displayList[nextIdx]);
            }
          }}
          onPrev={() => {
            const curIdx = displayList.findIndex((p) => p.id === selectedProject.id);
            if (curIdx !== -1) {
              const prevIdx = (curIdx - 1 + displayList.length) % displayList.length;
              setSelectedProject(displayList[prevIdx]);
            }
          }}
        />
      )}
    </>
  );
}
