"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { MotionConfig } from "framer-motion";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { ScrollProgressBar } from "@/components/scroll-progress";
import { VideoLightbox } from "@/components/video-lightbox";
import { ReelCard } from "@/components/work/reel-card";
import { CategoryFolderCard } from "@/components/work/category-folder-card";
import { Project } from "@/data/projects";
import {
  matchesCategory,
  getActiveCategorySummaries,
} from "@/lib/work-categories";
import {
  Search,
  ArrowLeft,
  X,
  Volume2,
  VolumeX,
  FolderOpen,
  LayoutGrid,
} from "lucide-react";

interface WorkArchiveClientProps {
  initialProjects: Project[];
}

export function WorkArchiveClient({ initialProjects }: WorkArchiveClientProps) {
  const [allProjects, setAllProjects] = useState<Project[]>(initialProjects);
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [viewAllFlat, setViewAllFlat] = useState(false);
  const [formatFilter, setFormatFilter] = useState<"all" | "9:16" | "16:9">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "title" | "duration">("featured");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [audioMonitorEnabled, setAudioMonitorEnabled] = useState(false);

  useEffect(() => {
    if (initialProjects && initialProjects.length > 0) {
      setAllProjects(initialProjects);
    }
  }, [initialProjects]);

  const publishedProjects = useMemo(
    () => allProjects.filter((p) => p.published !== false),
    [allProjects]
  );

  const { categories: folderSummaries, allCount } = useMemo(
    () => getActiveCategorySummaries(publishedProjects),
    [publishedProjects]
  );

  // Determine whether we're browsing inside a folder, searching, or viewing all flat videos
  const isShowingVideos = Boolean(
    selectedFolder || viewAllFlat || searchQuery.trim().length > 0
  );

  const activeCategoryName = selectedFolder || "All Work";

  const hasMixedFormatsInScope = useMemo(() => {
    const scopeProjects = selectedFolder
      ? publishedProjects.filter((p) => matchesCategory(p, selectedFolder))
      : publishedProjects;
    const hasVertical = scopeProjects.some((p) => p.aspectRatio === "9:16");
    const hasHorizontal = scopeProjects.some((p) => p.aspectRatio === "16:9");
    return hasVertical && hasHorizontal;
  }, [publishedProjects, selectedFolder]);

  useEffect(() => {
    if (!hasMixedFormatsInScope && formatFilter !== "all") {
      setFormatFilter("all");
    }
  }, [hasMixedFormatsInScope, formatFilter]);

  const filteredProjects = useMemo(() => {
    return publishedProjects
      .filter((p) => {
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = p.title.toLowerCase().includes(q);
          const matchDesc = p.description.toLowerCase().includes(q);
          const matchClient = p.clientContext.toLowerCase().includes(q);
          const matchCategory = p.category.toLowerCase().includes(q);
          const matchTags = p.editBreakdown?.some((tag) => tag.toLowerCase().includes(q));
          if (!matchTitle && !matchDesc && !matchClient && !matchCategory && !matchTags) {
            return false;
          }
        }

        if (formatFilter === "9:16" && p.aspectRatio !== "9:16") return false;
        if (formatFilter === "16:9" && p.aspectRatio !== "16:9") return false;

        return matchesCategory(p, activeCategoryName);
      })
      .sort((a, b) => {
        if (sortBy === "duration") {
          return a.duration.localeCompare(b.duration);
        }
        if (sortBy === "title") {
          return a.title.localeCompare(b.title);
        }
        return (a.order || 0) - (b.order || 0);
      });
  }, [publishedProjects, searchQuery, formatFilter, activeCategoryName, sortBy]);

  const openFolder = (categoryName: string) => {
    setSelectedFolder(categoryName);
    setViewAllFlat(false);
    setFormatFilter("all");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const backToFolders = () => {
    setSelectedFolder(null);
    setViewAllFlat(false);
    setSearchQuery("");
    setFormatFilter("all");
  };

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <ScrollProgressBar />

        <main className="min-h-screen bg-[#090D0B] text-[#F5F7F6] selection:bg-[#00E5A0] selection:text-[#090D0B]">
          <Navigation isLightboxOpen={!!selectedProject} />

          {/* HERO ARCHIVE HEADER */}
          <section className="pt-28 lg:pt-32 pb-10 sm:pb-14 relative overflow-hidden border-b border-[#1F2A25]">
            <div className="container-editorial relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                {selectedFolder ? (
                  <button
                    type="button"
                    onClick={backToFolders}
                    className="inline-flex items-center gap-2 text-xs font-mono text-[#00E5A0] hover:text-[#63F5C2] transition-colors uppercase tracking-wider group cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span>BACK TO ALL FOLDERS</span>
                  </button>
                ) : (
                  <Link
                    href="/#work"
                    className="inline-flex items-center gap-2 text-xs font-mono text-[#CBD6D0] hover:text-[#00E5A0] transition-colors uppercase tracking-wider group"
                  >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span>BACK TO STUDIO OVERVIEW</span>
                  </Link>
                )}

                <div className="flex items-center gap-2 text-[11px] font-mono text-[#9BAAA2]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00E5A0]" />
                  <span>
                    {selectedFolder
                      ? `FOLDER: ${selectedFolder.toUpperCase()}`
                      : `${folderSummaries.length} CATEGORY FOLDERS · ${allCount} CUTS`}
                  </span>
                </div>
              </div>

              <div className="max-w-4xl">
                <div className="flex items-center gap-2 font-mono text-[10px] text-[#00E5A0] uppercase tracking-[0.18em] mb-4">
                  <span>ARCHIVE 01 / PRODUCTION VAULT</span>
                  <span className="text-[#2A3832]">|</span>
                  <span className="text-[#9BAAA2]">
                    {selectedFolder ? selectedFolder.toUpperCase() : "CATEGORY FOLDERS"}
                  </span>
                </div>

                {selectedFolder ? (
                  <h1 className="type-hero text-[#F5F7F6]">
                    {selectedFolder.toUpperCase()}{" "}
                    <span className="font-editorial text-[#00E5A0] lowercase block sm:inline">
                      collection.
                    </span>
                  </h1>
                ) : (
                  <h1 className="type-hero text-[#F5F7F6]">
                    THE COMPLETE <br />
                    <span className="font-editorial text-[#00E5A0] lowercase">
                      archive.
                    </span>
                  </h1>
                )}

                <p className="mt-5 type-body text-[#CBD6D0] max-w-2xl">
                  {selectedFolder
                    ? `Showing all ${filteredProjects.length} finished cuts inside the ${selectedFolder} folder.`
                    : "Select any category folder below to open all finished video projects in that discipline, or search directly across the entire vault."}
                </p>
              </div>
            </div>
          </section>

          {/* STICKY VAULT CONTROL CONSOLE */}
          <section className="py-4 bg-[#090D0B] border-b border-[#2A3832] sticky top-16 lg:top-[72px] z-30">
            <div className="container-editorial">
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-4">
                {/* Search Input */}
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9BAAA2]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search projects by title, client, category..."
                    className="w-full pl-10 pr-9 py-2.5 rounded-[6px] bg-[#151C19] border border-[#2A3832] text-[#F5F7F6] placeholder-[#9BAAA2] text-xs font-sans focus:outline-none focus:border-[#00E5A0] transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9BAAA2] hover:text-[#F5F7F6]"
                      aria-label="Clear search"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Utility & View Switcher */}
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 self-end md:self-auto">
                  {/* Switch between Folders view and All Videos flat view */}
                  <div className="flex items-center gap-1 p-0.5 rounded-[5px] bg-[#1B2420] border border-[#2A3832] text-[10px] font-mono">
                    <button
                      type="button"
                      onClick={backToFolders}
                      className={`px-2.5 py-1.5 rounded-[4px] flex items-center gap-1.5 transition-colors ${
                        !isShowingVideos
                          ? "bg-[#00E5A0] text-[#090D0B] font-bold"
                          : "text-[#CBD6D0] hover:text-[#F5F7F6]"
                      }`}
                    >
                      <FolderOpen className="w-3 h-3" />
                      <span>FOLDERS</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedFolder(null);
                        setViewAllFlat(true);
                      }}
                      className={`px-2.5 py-1.5 rounded-[4px] flex items-center gap-1.5 transition-colors ${
                        viewAllFlat && !selectedFolder && !searchQuery
                          ? "bg-[#00E5A0] text-[#090D0B] font-bold"
                          : "text-[#CBD6D0] hover:text-[#F5F7F6]"
                      }`}
                    >
                      <LayoutGrid className="w-3 h-3" />
                      <span>ALL CUTS ({allCount})</span>
                    </button>
                  </div>

                  {isShowingVideos && (
                    <>
                      <button
                        type="button"
                        onClick={() => setAudioMonitorEnabled((prev) => !prev)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-[5px] border text-[10px] font-mono transition-colors ${
                          audioMonitorEnabled
                            ? "bg-[#1B2420] border-[#1B5E47] text-[#00E5A0]"
                            : "bg-[#1B2420] border-[#2A3832] text-[#9BAAA2] hover:text-[#F5F7F6]"
                        }`}
                        title="Toggle audio monitor"
                      >
                        {audioMonitorEnabled ? (
                          <>
                            <Volume2 className="w-3.5 h-3.5 text-[#00E5A0]" />
                            <span>AUDIO ON</span>
                          </>
                        ) : (
                          <>
                            <VolumeX className="w-3.5 h-3.5 text-[#9BAAA2]" />
                            <span>MUTED</span>
                          </>
                        )}
                      </button>

                      <div className="flex items-center gap-1.5 px-3 py-2 rounded-[5px] bg-[#1B2420] border border-[#2A3832] text-[10px] font-mono text-[#CBD6D0]">
                        <span className="text-[#9BAAA2] uppercase">SORT</span>
                        <select
                          value={sortBy}
                          onChange={(e) => setSortBy(e.target.value as any)}
                          className="bg-transparent text-[#F5F7F6] focus:outline-none text-[10px] font-mono cursor-pointer"
                        >
                          <option value="featured" className="bg-[#1B2420] text-[#F5F7F6]">
                            Featured
                          </option>
                          <option value="title" className="bg-[#1B2420] text-[#F5F7F6]">
                            Title (A-Z)
                          </option>
                          <option value="duration" className="bg-[#1B2420] text-[#F5F7F6]">
                            Duration
                          </option>
                        </select>
                      </div>

                      {hasMixedFormatsInScope && (
                        <div className="flex items-center gap-1 p-0.5 rounded-[5px] bg-[#1B2420] border border-[#2A3832] text-[10px] font-mono">
                          <button
                            type="button"
                            onClick={() => setFormatFilter("all")}
                            className={`px-2.5 py-1.5 rounded-[4px] transition-colors ${
                              formatFilter === "all"
                                ? "bg-[#F5F7F6] text-[#090D0B] font-bold"
                                : "text-[#9BAAA2] hover:text-[#F5F7F6]"
                            }`}
                          >
                            ALL
                          </button>
                          <button
                            type="button"
                            onClick={() => setFormatFilter("9:16")}
                            className={`px-2.5 py-1.5 rounded-[4px] transition-colors ${
                              formatFilter === "9:16"
                                ? "bg-[#00E5A0] text-[#090D0B] font-bold"
                                : "text-[#9BAAA2] hover:text-[#F5F7F6]"
                            }`}
                          >
                            9:16
                          </button>
                          <button
                            type="button"
                            onClick={() => setFormatFilter("16:9")}
                            className={`px-2.5 py-1.5 rounded-[4px] transition-colors ${
                              formatFilter === "16:9"
                                ? "bg-[#00E5A0] text-[#090D0B] font-bold"
                                : "text-[#9BAAA2] hover:text-[#F5F7F6]"
                            }`}
                          >
                            16:9
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Active Category Breadcrumb Strip when inside a folder or viewing videos */}
              {isShowingVideos && (
                <div className="mt-3 pt-3 border-t border-[#1F2A25] flex items-center gap-2 overflow-x-auto no-scrollbar">
                  <button
                    type="button"
                    onClick={backToFolders}
                    className="px-3 py-1.5 rounded-[5px] bg-[#1B2420] hover:bg-[#222D28] border border-[#2A3832] hover:border-[#1B5E47] text-[11px] font-mono text-[#00E5A0] flex items-center gap-1.5 shrink-0 transition-colors"
                  >
                    <ArrowLeft className="w-3 h-3" />
                    <span>All Folders</span>
                  </button>

                  {folderSummaries.map((folder) => {
                    const isCurrent = selectedFolder === folder.name;
                    return (
                      <button
                        key={folder.name}
                        type="button"
                        onClick={() => openFolder(folder.name)}
                        className={`px-3 py-1.5 rounded-[5px] text-xs font-sans font-medium whitespace-nowrap flex items-center gap-2 shrink-0 border transition-colors ${
                          isCurrent
                            ? "bg-[#00E5A0] border-[#00E5A0] text-[#090D0B] font-semibold"
                            : "bg-[#1B2420] border-[#2A3832] text-[#CBD6D0] hover:text-[#F5F7F6] hover:border-[#1B5E47]"
                        }`}
                      >
                        <span>{folder.name}</span>
                        <span
                          className={`font-mono text-[10px] px-1.5 py-0.5 rounded-[3px] ${
                            isCurrent
                              ? "bg-[#090D0B]/15 text-[#090D0B]"
                              : "bg-[#151C19] text-[#9BAAA2]"
                          }`}
                        >
                          {folder.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* MAIN WORK BODY: EITHER 350x350 CATEGORY FOLDERS OR CATEGORY VIDEOS */}
          <section className="section-editorial bg-[#090D0B] relative">
            <div className="container-editorial">
              {!isShowingVideos ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#9BAAA2] mb-12 pb-3.5 border-b border-[#1F2A25]">
                    <div>
                      SHOWING{" "}
                      <span className="text-[#00E5A0] font-bold">
                        {folderSummaries.length}
                      </span>{" "}
                      ACTIVE CATEGORY FOLDERS
                    </div>
                    <span>CLICK ANY FOLDER TO INSPECT ALL VIDEOS</span>
                  </div>

                  {folderSummaries.length === 0 ? (
                    <div className="py-24 text-center rounded-[10px] border border-[#2A3832] bg-[#1B2420]">
                      <p className="text-[#CBD6D0] font-mono text-xs">
                        NO PUBLISHED VIDEOS AVAILABLE YET.
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-wrap justify-center gap-x-8 gap-y-14 sm:gap-x-10 sm:gap-y-16 pt-4">
                      {folderSummaries.map((folder, idx) => (
                        <CategoryFolderCard
                          key={folder.name}
                          index={idx}
                          categoryName={folder.name}
                          projects={folder.projects}
                          onOpen={openFolder}
                        />
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#9BAAA2] mb-8 pb-3.5 border-b border-[#1F2A25]">
                    <div>
                      {selectedFolder ? (
                        <>
                          FOLDER{" "}
                          <span className="text-[#00E5A0] font-bold uppercase">
                            {selectedFolder}
                          </span>{" "}
                          ·{" "}
                        </>
                      ) : null}
                      SHOWING{" "}
                      <span className="text-[#F5F7F6] font-bold">
                        {filteredProjects.length}
                      </span>{" "}
                      {filteredProjects.length === 1 ? "VIDEO" : "VIDEOS"}
                      {searchQuery && <span> FOR &quot;{searchQuery}&quot;</span>}
                    </div>

                    {(searchQuery || formatFilter !== "all" || selectedFolder) && (
                      <button
                        type="button"
                        onClick={backToFolders}
                        className="text-[#00E5A0] hover:text-[#63F5C2] transition-colors flex items-center gap-1.5"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>BACK TO FOLDERS</span>
                      </button>
                    )}
                  </div>

                  {filteredProjects.length === 0 ? (
                    <div className="py-24 text-center rounded-[10px] border border-[#2A3832] bg-[#1B2420]">
                      <p className="text-[#CBD6D0] font-mono text-xs">
                        NO PROJECTS MATCH YOUR CURRENT CRITERIA.
                      </p>
                      <button
                        type="button"
                        onClick={backToFolders}
                        className="mt-5 px-5 py-2.5 rounded-[5px] bg-[#00E5A0] hover:bg-[#63F5C2] text-[#090D0B] font-sans text-xs font-semibold uppercase tracking-wider transition-colors"
                      >
                        Back to Category Folders
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                      {filteredProjects.map((project, idx) => (
                        <ReelCard
                          key={project.id}
                          project={project}
                          onSelect={setSelectedProject}
                          audioMonitorEnabled={audioMonitorEnabled}
                          index={idx}
                          className="h-full"
                        />
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </section>

          {selectedProject && (
            <VideoLightbox
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
              onNext={() => {
                const curIdx = filteredProjects.findIndex(
                  (p) => p.id === selectedProject.id
                );
                if (curIdx !== -1) {
                  const nextIdx = (curIdx + 1) % filteredProjects.length;
                  setSelectedProject(filteredProjects[nextIdx]);
                }
              }}
              onPrev={() => {
                const curIdx = filteredProjects.findIndex(
                  (p) => p.id === selectedProject.id
                );
                if (curIdx !== -1) {
                  const prevIdx =
                    (curIdx - 1 + filteredProjects.length) % filteredProjects.length;
                  setSelectedProject(filteredProjects[prevIdx]);
                }
              }}
            />
          )}

          <Footer />
        </main>
      </SmoothScroll>
    </MotionConfig>
  );
}
