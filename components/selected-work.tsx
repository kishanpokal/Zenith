"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import { projects as fallbackProjects, Project } from "@/data/projects";
import { VideoLightbox } from "@/components/video-lightbox";
import { WorkHeader, ViewMode, FormatFilter } from "@/components/work/work-header";
import { BentoGrid } from "@/components/work/bento-grid";
import { ReelsFeed } from "@/components/work/reels-feed";
import {
  matchesCategory,
  getActiveCategorySummaries,
  getActiveFolderSummaries,
} from "@/lib/work-categories";
import type {
  CustomCategoryItem,
  WorkFolderItem,
  MainPageControlsSettings,
} from "@/lib/settings-service";

const DEFAULT_HOME_LIMIT = 4;

interface SelectedWorkProps {
  onSelectProject?: (project: Project) => void;
  initialProjects?: Project[];
  customCategories?: CustomCategoryItem[];
  customFolders?: WorkFolderItem[];
  mainPageControls?: Partial<MainPageControlsSettings>;
}

export function SelectedWork({
  onSelectProject,
  initialProjects,
  customCategories = [],
  customFolders = [],
  mainPageControls,
}: SelectedWorkProps = {}) {
  const [allProjects, setAllProjects] = useState<Project[]>(
    initialProjects && initialProjects.length > 0 ? initialProjects : fallbackProjects
  );
  const [selectedFilter, setSelectedFilter] = useState<string>("All Work");
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [formatFilter, setFormatFilter] = useState<FormatFilter>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [audioMonitorEnabled, setAudioMonitorEnabled] = useState(false);

  const maxHomeReels =
    mainPageControls?.selectedWorkLimit && mainPageControls.selectedWorkLimit >= 2
      ? mainPageControls.selectedWorkLimit
      : DEFAULT_HOME_LIMIT;
  const showCustomFolders = mainPageControls?.showCustomFoldersOnMainPage !== false;
  const showArchiveCta = mainPageControls?.showArchiveCta !== false;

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
    () =>
      getActiveCategorySummaries(publishedProjects, {
        customCategories,
        scope: "mainPage",
        hiddenCategories: mainPageControls?.hiddenHomeCategories,
      }),
    [publishedProjects, customCategories, mainPageControls?.hiddenHomeCategories]
  );

  const activeFolders = useMemo(
    () =>
      showCustomFolders
        ? getActiveFolderSummaries(publishedProjects, customFolders, "mainPage")
        : [],
    [publishedProjects, customFolders, showCustomFolders]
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

  useEffect(() => {
    if (selectedFilter !== "All Work" && !filterCategories.includes(selectedFilter)) {
      setSelectedFilter("All Work");
    }
  }, [filterCategories, selectedFilter]);

  useEffect(() => {
    if (selectedFolderId && !activeFolders.some((f) => f.id === selectedFolderId)) {
      setSelectedFolderId(null);
    }
  }, [activeFolders, selectedFolderId]);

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

  const activeCustomFolder = useMemo(
    () => activeFolders.find((f) => f.id === selectedFolderId) || null,
    [activeFolders, selectedFolderId]
  );

  const filteredProjects = useMemo(() => {
    const source = activeCustomFolder ? activeCustomFolder.projects : publishedProjects;
    return source.filter((p) => {
      if (formatFilter === "9:16" && p.aspectRatio !== "9:16") return false;
      if (formatFilter === "16:9" && p.aspectRatio !== "16:9") return false;
      if (activeCustomFolder) return true;
      return matchesCategory(p, selectedFilter);
    });
  }, [activeCustomFolder, publishedProjects, formatFilter, selectedFilter]);

  const displayList = useMemo(
    () => filteredProjects.slice(0, maxHomeReels),
    [filteredProjects, maxHomeReels]
  );

  return (
    <>
      <section
        className="work section-editorial relative overflow-hidden bg-[#151C19] border-b border-[#1F2A25]"
        id="work"
        aria-labelledby="work-title"
      >
        <div className="container-editorial relative z-10">
          <WorkHeader
            categories={filterCategories}
            selectedFilter={selectedFolderId ? "" : selectedFilter}
            onSelectFilter={(cat) => {
              setSelectedFolderId(null);
              setSelectedFilter(cat);
            }}
            viewMode={viewMode}
            onChangeViewMode={setViewMode}
            totalProjects={filteredProjects.length}
            categoryCounts={categoryCounts}
            audioMonitorEnabled={audioMonitorEnabled}
            onToggleAudioMonitor={() => setAudioMonitorEnabled((prev) => !prev)}
            formatFilter={formatFilter}
            onChangeFormatFilter={hasMixedFormats ? setFormatFilter : undefined}
          />

          {/* CUSTOM WORK FOLDERS STRIP (Admin-Created Curated Folders) */}
          {activeFolders.length > 0 && (
            <div className="mb-8 p-4 rounded-[8px] bg-[#0F1412] border border-[#26322D]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#00E5A0]">
                  <FolderOpen className="w-3.5 h-3.5" />
                  <span>CURATED WORK FOLDERS</span>
                </div>
                {activeCustomFolder && (
                  <button
                    type="button"
                    onClick={() => setSelectedFolderId(null)}
                    className="text-[11px] font-mono text-[#CBD6D0] hover:text-[#00E5A0] transition-colors cursor-pointer"
                  >
                    Clear folder filter
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {activeFolders.map((folder) => {
                  const isActive = selectedFolderId === folder.id;
                  return (
                    <button
                      key={folder.id}
                      type="button"
                      onClick={() =>
                        setSelectedFolderId((prev) =>
                          prev === folder.id ? null : folder.id
                        )
                      }
                      className={`text-left p-3.5 rounded-[6px] border transition-colors duration-200 cursor-pointer flex items-start justify-between gap-3 ${
                        isActive
                          ? "bg-[#1B2420] border-[#00E5A0] text-[#F5F7F6]"
                          : "bg-[#151C19] border-[#26322D] hover:border-[#1B5E47] text-[#CBD6D0]"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#F5F7F6] truncate">
                          {folder.name}
                        </div>
                        {folder.description && (
                          <p className="text-xs text-[#9BAAA2] line-clamp-1 mt-0.5">
                            {folder.description}
                          </p>
                        )}
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-[4px] font-mono text-[10px] font-bold shrink-0 ${
                          isActive
                            ? "bg-[#00E5A0] text-[#090D0B]"
                            : "bg-[#1B2420] text-[#00E5A0] border border-[#26322D]"
                        }`}
                      >
                        {folder.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {viewMode === "grid" && (
            <BentoGrid
              projects={displayList}
              onSelectProject={handleProjectSelect}
              selectedFilter={activeCustomFolder ? activeCustomFolder.name : selectedFilter}
              audioMonitorEnabled={audioMonitorEnabled}
              limit={maxHomeReels}
              showViewAllCta={false}
            />
          )}

          {viewMode === "reels" && (
            <ReelsFeed
              projects={displayList}
              onSelectProject={handleProjectSelect}
            />
          )}

          {/* SEE ALL WORK ARCHIVE CALLOUT */}
          {showArchiveCta && (
            <div className="mt-12 sm:mt-14 p-6 sm:p-8 rounded-[10px] bg-[#1B2420] border border-[#2A3832] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 type-timecode text-[#00E5A0] mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00E5A0]" />
                  <span>FULL CATEGORY FOLDERS · {allCount} TOTAL CUTS</span>
                </div>
                <h4 className="type-card-title text-[#F5F7F6]">
                  Want to explore every edit by category?
                </h4>
                <p className="text-sm text-[#CBD6D0] font-sans mt-1.5 max-w-xl">
                  Open our organized studio folders to browse every Reels, Talking Head, and Motion Graphics project in full.
                </p>
              </div>

              <Link
                href={
                  activeCustomFolder
                    ? `/work?folder=${encodeURIComponent(activeCustomFolder.id)}`
                    : "/work"
                }
                className="px-6 py-3.5 rounded-[5px] bg-[#00E5A0] hover:bg-[#63F5C2] active:bg-[#00B880] text-[#090D0B] font-sans font-semibold text-xs uppercase tracking-[0.08em] transition-colors duration-200 flex items-center gap-2 whitespace-nowrap group shrink-0 min-h-[44px]"
              >
                <span>See All Work</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </Link>
            </div>
          )}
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
