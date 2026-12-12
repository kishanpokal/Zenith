"use client";

import React, { useMemo, useState } from "react";
import { Project } from "@/data/projects";
import type {
  CustomCategoryItem,
  WorkFolderItem,
} from "@/lib/settings-service";
import {
  Youtube,
  Sparkles,
  RefreshCw,
  AlertCircle,
  Check,
  Search,
  X,
  LayoutList,
  LayoutGrid,
  MoveUp,
  MoveDown,
  Play,
  Eye,
  EyeOff,
  Star,
  Edit3,
  Trash2,
  Copy,
  Smartphone,
  Monitor,
  ChevronDown,
  Film,
  Plus,
  FolderOpen,
} from "lucide-react";
import {
  EDITORIAL_CATEGORIES,
  StagedProject,
  normalizeCategoryValue,
} from "./types";
import { ToggleSwitch } from "./admin-ui";

interface ProjectsManagerProps {
  projects: Project[];
  loading: boolean;
  retentionReelIds: string[];
  customCategories?: CustomCategoryItem[];
  customFolders?: WorkFolderItem[];
  youtubeUrl: string;
  onChangeYoutubeUrl: (url: string) => void;
  fetchingMeta: boolean;
  metaError: string;
  onInspectYoutube: (url?: string) => void;
  newProject: StagedProject | null;
  onChangeNewProject: (next: StagedProject | null) => void;
  publishing: boolean;
  onPublishProject: (e: React.FormEvent) => void;
  onRefresh: () => void;
  onMoveProject: (index: number, direction: "up" | "down") => void;
  onTogglePublish: (project: Project) => void;
  onToggleFeatured: (project: Project) => void;
  onQuickCategoryChange: (project: Project, newCategory: string) => void;
  onEditProject: (project: Project) => void;
  onPreviewProject: (project: Project) => void;
  onDeleteProject: (project: Project) => void;
  onNotifyInfo: (msg: string) => void;
}

type StatusFilter = "all" | "live" | "draft" | "featured";
type FormatFilter = "all" | "9:16" | "16:9";

export function ProjectsManager({
  projects,
  loading,
  retentionReelIds,
  customCategories = [],
  customFolders = [],
  youtubeUrl,
  onChangeYoutubeUrl,
  fetchingMeta,
  metaError,
  onInspectYoutube,
  newProject,
  onChangeNewProject,
  publishing,
  onPublishProject,
  onRefresh,
  onMoveProject,
  onTogglePublish,
  onToggleFeatured,
  onQuickCategoryChange,
  onEditProject,
  onPreviewProject,
  onDeleteProject,
  onNotifyInfo,
}: ProjectsManagerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [formatFilter, setFormatFilter] = useState<FormatFilter>("all");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [addPanelExpanded, setAddPanelExpanded] = useState(true);

  const stats = useMemo(() => {
    const live = projects.filter((p) => p.published !== false).length;
    const draft = projects.length - live;
    const featured = projects.filter((p) => p.featured).length;
    const reels = projects.filter((p) => p.aspectRatio === "9:16").length;
    return { total: projects.length, live, draft, featured, reels };
  }, [projects]);

  const availableCategories = useMemo(() => {
    const list: string[] = [...EDITORIAL_CATEGORIES];
    customCategories.forEach((c) => {
      const clean = c.name.trim();
      if (clean && !list.some((x) => x.toLowerCase() === clean.toLowerCase())) {
        list.push(clean);
      }
    });
    projects.forEach((p) => {
      const normalized = normalizeCategoryValue(p.category);
      if (
        normalized &&
        !list.some((x) => x.toLowerCase() === normalized.toLowerCase())
      ) {
        list.push(normalized);
      }
    });
    return list;
  }, [projects, customCategories]);

  const isFiltered =
    searchQuery.trim().length > 0 ||
    statusFilter !== "all" ||
    categoryFilter !== "all" ||
    formatFilter !== "all";

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      if (statusFilter === "live" && p.published === false) return false;
      if (statusFilter === "draft" && p.published !== false) return false;
      if (statusFilter === "featured" && !p.featured) return false;

      if (formatFilter !== "all" && p.aspectRatio !== formatFilter) return false;

      if (categoryFilter !== "all") {
        if (normalizeCategoryValue(p.category) !== categoryFilter) return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hit =
          p.title.toLowerCase().includes(q) ||
          (p.clientContext || "").toLowerCase().includes(q) ||
          normalizeCategoryValue(p.category).toLowerCase().includes(q) ||
          (p.youtubeId || "").toLowerCase().includes(q);
        if (!hit) return false;
      }

      return true;
    });
  }, [projects, statusFilter, formatFilter, categoryFilter, searchQuery]);

  const clearFilters = () => {
    setSearchQuery("");
    setStatusFilter("all");
    setCategoryFilter("all");
    setFormatFilter("all");
  };

  const handleCopyVideoUrl = (project: Project) => {
    const url = project.youtubeId
      ? `https://www.youtube.com/watch?v=${project.youtubeId}`
      : project.videoSrc;
    if (url) {
      navigator.clipboard.writeText(url);
      onNotifyInfo(`Copied link for "${project.title}"`);
    }
  };

  return (
    <div className="space-y-6">
      {/* KPI OVERVIEW STRIP */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <button
          type="button"
          onClick={() => setStatusFilter("all")}
          className={`adm-card p-4 text-left transition-all cursor-pointer ${
            statusFilter === "all"
              ? "border-[var(--adm-accent-border)] ring-1 ring-[var(--adm-accent-soft)]"
              : "hover:border-[var(--adm-border-strong)]"
          }`}
        >
          <div className="text-xs font-medium text-[var(--adm-muted)]">
            Total Videos
          </div>
          <div className="mt-1.5 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-[var(--adm-text)] font-mono">
              {stats.total}
            </span>
            <span className="text-[11px] text-[var(--adm-muted)]">
              {stats.reels} vertical
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setStatusFilter(statusFilter === "live" ? "all" : "live")}
          className={`adm-card p-4 text-left transition-all cursor-pointer ${
            statusFilter === "live"
              ? "border-[var(--adm-success-border)] ring-1 ring-[var(--adm-success-soft)]"
              : "hover:border-[var(--adm-border-strong)]"
          }`}
        >
          <div className="text-xs font-medium text-[var(--adm-muted)] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[var(--adm-success)]" />
            <span>Live on Website</span>
          </div>
          <div className="mt-1.5 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-[var(--adm-text)] font-mono">
              {stats.live}
            </span>
            <span className="text-[11px] text-[var(--adm-success)] font-medium">
              Public
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setStatusFilter(statusFilter === "draft" ? "all" : "draft")}
          className={`adm-card p-4 text-left transition-all cursor-pointer ${
            statusFilter === "draft"
              ? "border-[var(--adm-warning-border)] ring-1 ring-[var(--adm-warning-soft)]"
              : "hover:border-[var(--adm-border-strong)]"
          }`}
        >
          <div className="text-xs font-medium text-[var(--adm-muted)] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[var(--adm-warning)]" />
            <span>Hidden Drafts</span>
          </div>
          <div className="mt-1.5 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-[var(--adm-text)] font-mono">
              {stats.draft}
            </span>
            <span className="text-[11px] text-[var(--adm-warning)] font-medium">
              Admin only
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() =>
            setStatusFilter(statusFilter === "featured" ? "all" : "featured")
          }
          className={`adm-card p-4 text-left transition-all cursor-pointer ${
            statusFilter === "featured"
              ? "border-[var(--adm-accent-border)] ring-1 ring-[var(--adm-accent-soft)]"
              : "hover:border-[var(--adm-border-strong)]"
          }`}
        >
          <div className="text-xs font-medium text-[var(--adm-muted)] flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 text-[var(--adm-accent)] fill-current" />
            <span>Featured on Home</span>
          </div>
          <div className="mt-1.5 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-[var(--adm-text)] font-mono">
              {stats.featured}
            </span>
            <span className="text-[11px] text-[var(--adm-accent)] font-medium">
              Selected Work
            </span>
          </div>
        </button>
      </div>

      {/* SECTION 1: ADD VIDEO FROM YOUTUBE */}
      <section className="adm-card overflow-hidden">
        <div className="px-5 sm:px-6 py-4 flex items-center justify-between gap-4 border-b border-[var(--adm-border)]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[var(--adm-accent-soft)] border border-[var(--adm-accent-border)] flex items-center justify-center text-[var(--adm-accent)] shrink-0">
              <Plus className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-semibold text-[var(--adm-text)]">
                Add New Video from YouTube
              </h2>
              <p className="text-xs text-[var(--adm-muted)] truncate">
                Paste any Public or Unlisted YouTube / Shorts link: title, thumbnail, and ratio load automatically
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setAddPanelExpanded((prev) => !prev)}
            className="adm-btn-secondary min-h-[34px] px-3 py-1.5 text-xs shrink-0"
          >
            {addPanelExpanded ? "Minimize" : "Expand"}
          </button>
        </div>

        {addPanelExpanded && (
          <div className="p-5 sm:p-6 space-y-6">
            {/* URL Input Row */}
            <div className="flex flex-col sm:flex-row items-stretch gap-3">
              <div className="relative flex-1">
                <Youtube className="w-4 h-4 text-[var(--adm-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={youtubeUrl}
                  onChange={(e) => onChangeYoutubeUrl(e.target.value)}
                  onPaste={(e) => {
                    const pasted = e.clipboardData.getData("text");
                    setTimeout(() => onInspectYoutube(pasted), 60);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      onInspectYoutube();
                    }
                  }}
                  placeholder="Paste YouTube URL (e.g. https://youtube.com/shorts/... or https://www.youtube.com/watch?v=...)"
                  className="adm-input pl-10 pr-9 min-h-[44px]"
                />
                {youtubeUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      onChangeYoutubeUrl("");
                      onChangeNewProject(null);
                    }}
                    aria-label="Clear URL"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[var(--adm-muted)] hover:text-[var(--adm-text)] hover:bg-[var(--adm-hover)] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => onInspectYoutube()}
                disabled={fetchingMeta || !youtubeUrl.trim()}
                className="adm-btn-primary min-h-[44px] px-5 whitespace-nowrap"
              >
                {fetchingMeta ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Fetching Info...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Fetch Video</span>
                  </>
                )}
              </button>
            </div>

            {metaError && (
              <div
                role="alert"
                className="p-3 rounded-xl border text-xs flex items-center gap-2"
                style={{
                  backgroundColor: "var(--adm-danger-soft)",
                  borderColor: "var(--adm-danger-border)",
                  color: "var(--adm-danger)",
                }}
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{metaError}</span>
              </div>
            )}

            {/* STAGED VIDEO FORM */}
            {newProject && (
              <form
                onSubmit={onPublishProject}
                className="pt-6 border-t border-[var(--adm-border)] space-y-6 animate-in fade-in duration-200"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Live Video Preview */}
                  <div className="lg:col-span-4 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[var(--adm-text-2)]">
                        Video Preview
                      </span>
                      <span className="font-mono text-[var(--adm-accent)] font-medium">
                        {newProject.aspectRatio}
                      </span>
                    </div>

                    <div
                      className={`relative rounded-xl overflow-hidden bg-black border border-[var(--adm-border-strong)] shadow-md ${
                        newProject.aspectRatio === "9:16"
                          ? "aspect-[9/16] max-w-[230px] mx-auto"
                          : "aspect-video w-full"
                      }`}
                    >
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${newProject.youtubeId}?autoplay=0&rel=0&modestbranding=1`}
                        title={newProject.title}
                        className="w-full h-full border-0"
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>

                    <div className="text-[11px] font-mono text-[var(--adm-muted)] text-center">
                      YouTube ID: {newProject.youtubeId}
                    </div>
                  </div>

                  {/* Easy Fields */}
                  <div className="lg:col-span-8 space-y-4">
                    <div>
                      <label className="adm-label">Video Title</label>
                      <input
                        type="text"
                        required
                        value={newProject.title}
                        onChange={(e) =>
                          onChangeNewProject({ ...newProject, title: e.target.value })
                        }
                        className="adm-input"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="adm-label mb-0">Category</label>
                        <span className="text-xs font-medium text-[var(--adm-accent)]">
                          {newProject.category}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {availableCategories.map((cat) => {
                          const isSelected =
                            newProject.category.toLowerCase() === cat.toLowerCase();
                          return (
                            <button
                              key={cat}
                              type="button"
                              onClick={() =>
                                onChangeNewProject({ ...newProject, category: cat })
                              }
                              className={`px-3 py-1.5 rounded-[4px] text-xs font-medium transition-colors border cursor-pointer ${
                                isSelected
                                  ? "bg-[var(--adm-accent)] text-[var(--adm-accent-fg)] border-[var(--adm-accent)]"
                                  : "bg-[var(--adm-surface-2)] text-[var(--adm-text-2)] border-[var(--adm-border)] hover:border-[var(--adm-border-strong)] hover:text-[var(--adm-text)]"
                              }`}
                            >
                              {cat}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {customFolders.length > 0 && (
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="adm-label mb-0 inline-flex items-center gap-1.5">
                            <FolderOpen className="w-3.5 h-3.5 text-[var(--adm-amber)]" />
                            <span>Assign to Custom Work Folders</span>
                          </label>
                          <span className="text-xs font-mono text-[var(--adm-muted)]">
                            {(newProject.folderIds || []).length} selected
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {customFolders.map((folder) => {
                            const selectedIds = newProject.folderIds || [];
                            const checked = selectedIds.includes(folder.id);
                            return (
                              <button
                                key={folder.id}
                                type="button"
                                onClick={() => {
                                  const next = checked
                                    ? selectedIds.filter((id) => id !== folder.id)
                                    : [...selectedIds, folder.id];
                                  onChangeNewProject({ ...newProject, folderIds: next });
                                }}
                                className="px-3 py-1.5 rounded-[4px] text-xs font-medium border inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                                style={{
                                  backgroundColor: checked
                                    ? "var(--adm-amber-soft)"
                                    : "var(--adm-surface-2)",
                                  borderColor: checked
                                    ? "var(--adm-amber-border)"
                                    : "var(--adm-border)",
                                  color: checked
                                    ? "var(--adm-amber)"
                                    : "var(--adm-text-2)",
                                }}
                              >
                                <Check
                                  className={`w-3 h-3 transition-opacity duration-150 ${
                                    checked ? "opacity-100" : "opacity-0 hidden"
                                  }`}
                                />
                                <span>{folder.name}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Visual Format Toggle */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-1">
                        <label className="adm-label">Format</label>
                        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-[var(--adm-surface-2)] border border-[var(--adm-border)]">
                          <button
                            type="button"
                            onClick={() =>
                              onChangeNewProject({ ...newProject, aspectRatio: "9:16" })
                            }
                            className={`py-1.5 rounded-md text-xs font-medium flex items-center justify-center gap-1 transition-all cursor-pointer ${
                              newProject.aspectRatio === "9:16"
                                ? "bg-[var(--adm-surface)] text-[var(--adm-accent)] shadow-sm border border-[var(--adm-border)]"
                                : "text-[var(--adm-muted)]"
                            }`}
                          >
                            <Smartphone className="w-3 h-3" />
                            <span>9:16</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onChangeNewProject({ ...newProject, aspectRatio: "16:9" })
                            }
                            className={`py-1.5 rounded-md text-xs font-medium flex items-center justify-center gap-1 transition-all cursor-pointer ${
                              newProject.aspectRatio === "16:9"
                                ? "bg-[var(--adm-surface)] text-[var(--adm-accent)] shadow-sm border border-[var(--adm-border)]"
                                : "text-[var(--adm-muted)]"
                            }`}
                          >
                            <Monitor className="w-3 h-3" />
                            <span>16:9</span>
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="adm-label">Client / Channel</label>
                        <input
                          type="text"
                          value={newProject.clientContext}
                          onChange={(e) =>
                            onChangeNewProject({
                              ...newProject,
                              clientContext: e.target.value,
                            })
                          }
                          className="adm-input"
                        />
                      </div>

                      <div>
                        <label className="adm-label">Duration</label>
                        <input
                          type="text"
                          value={newProject.duration}
                          onChange={(e) =>
                            onChangeNewProject({
                              ...newProject,
                              duration: e.target.value,
                            })
                          }
                          placeholder="0:30"
                          className="adm-input font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="adm-label">Thumbnail URL</label>
                      <input
                        type="text"
                        value={newProject.thumbnail}
                        onChange={(e) =>
                          onChangeNewProject({
                            ...newProject,
                            thumbnail: e.target.value,
                          })
                        }
                        className="adm-input font-mono text-xs"
                      />
                    </div>

                    <div>
                      <label className="adm-label">Description</label>
                      <textarea
                        rows={2}
                        value={newProject.description}
                        onChange={(e) =>
                          onChangeNewProject({
                            ...newProject,
                            description: e.target.value,
                          })
                        }
                        className="adm-textarea resize-none"
                      />
                    </div>

                    <div className="adm-card-nested p-4 space-y-3.5">
                      <ToggleSwitch
                        checked={newProject.published}
                        onChange={(checked) =>
                          onChangeNewProject({ ...newProject, published: checked })
                        }
                        label="Publish Live Immediately"
                        description="Show this video on your public website right away."
                      />
                      <div className="border-t border-[var(--adm-border)] pt-3.5">
                        <ToggleSwitch
                          checked={newProject.featured}
                          onChange={(checked) =>
                            onChangeNewProject({ ...newProject, featured: checked })
                          }
                          label="Feature in Selected Work"
                          description="Highlight this video in the homepage Selected Work section."
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-[var(--adm-border)]">
                  <button
                    type="button"
                    onClick={() => onChangeNewProject(null)}
                    className="adm-btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={publishing}
                    className="adm-btn-primary"
                  >
                    {publishing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Saving Video...</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4" />
                        <span>
                          {newProject.published ? "Publish Video" : "Save as Draft"}
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </section>

      {/* SECTION 2: VIDEO LIBRARY MANAGER */}
      <section className="adm-card overflow-hidden">
        {/* Library Header & Toolbar */}
        <div className="p-5 sm:p-6 border-b border-[var(--adm-border)] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base sm:text-lg font-semibold text-[var(--adm-text)]">
                Video Library ({filteredProjects.length}
                {isFiltered ? ` of ${projects.length}` : ""})
              </h2>
              <p className="text-xs text-[var(--adm-muted)] mt-0.5">
                {isFiltered
                  ? "Clear active filters to drag or reorder positions."
                  : "Use the arrows on the left to reorder how videos appear on your portfolio."}
              </p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              {/* View Switcher */}
              <div className="inline-flex items-center p-1 rounded-lg bg-[var(--adm-surface-2)] border border-[var(--adm-border)]">
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  aria-label="List view"
                  title="List view (with reordering)"
                  className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                    viewMode === "list"
                      ? "bg-[var(--adm-surface)] text-[var(--adm-accent)] shadow-sm"
                      : "text-[var(--adm-muted)] hover:text-[var(--adm-text)]"
                  }`}
                >
                  <LayoutList className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                  title="Visual grid view"
                  className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-[var(--adm-surface)] text-[var(--adm-accent)] shadow-sm"
                      : "text-[var(--adm-muted)] hover:text-[var(--adm-text)]"
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={onRefresh}
                className="adm-btn-secondary min-h-[36px] py-1.5 px-3 text-xs"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
                <span>Refresh</span>
              </button>
            </div>
          </div>

          {/* Search + Dropdown Filters */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[var(--adm-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search videos by title, client, category, or ID..."
                className="adm-input pl-10 pr-9"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[var(--adm-muted)] hover:text-[var(--adm-text)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Filter by category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="adm-select w-auto min-w-[160px]"
              >
                <option value="all">All Categories</option>
                {availableCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by format"
                value={formatFilter}
                onChange={(e) => setFormatFilter(e.target.value as FormatFilter)}
                className="adm-select w-auto min-w-[130px]"
              >
                <option value="all">All Formats</option>
                <option value="9:16">9:16 Vertical</option>
                <option value="16:9">16:9 Landscape</option>
              </select>

              {isFiltered && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="adm-btn-secondary text-xs min-h-[40px] px-3"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Library Body */}
        {loading ? (
          <div className="py-20 text-center space-y-2.5">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto text-[var(--adm-accent)]" />
            <p className="text-sm text-[var(--adm-muted)]">Loading your videos...</p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="py-16 px-4 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[var(--adm-surface-2)] border border-[var(--adm-border)] flex items-center justify-center mx-auto text-[var(--adm-muted)]">
              <Film className="w-5 h-5" />
            </div>
            <div className="text-sm font-medium text-[var(--adm-text)]">
              {isFiltered
                ? "No videos match your current search or filters"
                : "No videos in your library yet"}
            </div>
            <p className="text-xs text-[var(--adm-muted)] max-w-sm mx-auto">
              {isFiltered
                ? "Try clearing your filters or searching with different keywords."
                : "Paste a YouTube link in the box above to add your first video."}
            </p>
            {isFiltered && (
              <button
                type="button"
                onClick={clearFilters}
                className="adm-btn-secondary text-xs"
              >
                Show All Videos
              </button>
            )}
          </div>
        ) : viewMode === "list" ? (
          <div className="divide-y divide-[var(--adm-border)]">
            {filteredProjects.map((project, idx) => {
              const isPublished = project.published !== false;
              const retentionIdx = retentionReelIds.indexOf(project.id);
              const normalizedCat = normalizeCategoryValue(project.category);

              return (
                <div
                  key={project.id}
                  className="p-4 sm:px-6 flex flex-col xl:flex-row xl:items-center justify-between gap-4 hover:bg-[var(--adm-hover)]/45 transition-colors"
                >
                  {/* Left: Reorder + Thumbnail + Details */}
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    {/* Reorder Arrows */}
                    <div className="flex flex-col gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => onMoveProject(idx, "up")}
                        disabled={isFiltered || idx === 0}
                        title={
                          isFiltered
                            ? "Clear filters to reorder"
                            : "Move up"
                        }
                        aria-label={`Move ${project.title} up`}
                        className="p-1 rounded-md bg-[var(--adm-surface-2)] border border-[var(--adm-border)] text-[var(--adm-text-2)] hover:text-[var(--adm-text)] hover:border-[var(--adm-border-strong)] disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <MoveUp className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onMoveProject(idx, "down")}
                        disabled={isFiltered || idx === projects.length - 1}
                        title={
                          isFiltered
                            ? "Clear filters to reorder"
                            : "Move down"
                        }
                        aria-label={`Move ${project.title} down`}
                        className="p-1 rounded-md bg-[var(--adm-surface-2)] border border-[var(--adm-border)] text-[var(--adm-text-2)] hover:text-[var(--adm-text)] hover:border-[var(--adm-border-strong)] disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <MoveDown className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="hidden sm:inline-block font-mono text-xs text-[var(--adm-muted)] w-6 text-center shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    {/* Thumbnail */}
                    <button
                      type="button"
                      onClick={() => onPreviewProject(project)}
                      className="relative w-20 h-12 sm:w-24 sm:h-14 rounded-lg overflow-hidden bg-black border border-[var(--adm-border)] shrink-0 cursor-pointer group"
                      title="Watch video preview"
                    >
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                      <div className="absolute inset-0 bg-black/45 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Play className="w-4 h-4 text-white fill-current" />
                      </div>
                      <span className="absolute bottom-1 right-1 px-1 py-0.2 rounded bg-black/80 text-[9px] font-mono text-white">
                        {project.duration}
                      </span>
                    </button>

                    {/* Title & Metadata */}
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-sm font-semibold text-[var(--adm-text)] truncate">
                          {project.title}
                        </h3>

                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-[var(--adm-surface-2)] border border-[var(--adm-border)] text-[10px] font-mono text-[var(--adm-text-2)]">
                          {project.aspectRatio === "9:16" ? (
                            <Smartphone className="w-2.5 h-2.5" />
                          ) : (
                            <Monitor className="w-2.5 h-2.5" />
                          )}
                          <span>{project.aspectRatio}</span>
                        </span>

                        {retentionIdx >= 0 && (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[var(--adm-info-soft)] text-[var(--adm-info)] border border-[var(--adm-info-border)]">
                            Homepage Strip #{retentionIdx + 1}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2.5 flex-wrap text-xs text-[var(--adm-muted)]">
                        <span className="truncate">
                          {project.clientContext || "Zenith Studio"}
                        </span>
                        <span>•</span>
                        {/* Inline Category Dropdown */}
                        <div className="relative inline-flex items-center">
                          <select
                            aria-label={`Category for ${project.title}`}
                            value={normalizedCat}
                            onChange={(e) =>
                              onQuickCategoryChange(project, e.target.value)
                            }
                            className="appearance-none bg-[var(--adm-surface-2)] hover:bg-[var(--adm-hover)] border border-[var(--adm-border)] hover:border-[var(--adm-accent-border)] text-[11px] font-medium text-[var(--adm-accent)] pl-2 pr-6 py-0.5 rounded-md cursor-pointer focus:outline-none focus:ring-1 focus:ring-[var(--adm-accent)]"
                          >
                            {availableCategories.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="w-3 h-3 text-[var(--adm-accent)] absolute right-1.5 pointer-events-none" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Quick Action Controls */}
                  <div className="flex items-center gap-2 flex-wrap justify-end shrink-0">
                    {/* Live / Draft Toggle Button */}
                    <button
                      type="button"
                      onClick={() => onTogglePublish(project)}
                      title={
                        isPublished
                          ? "Currently visible on website. Click to hide as Draft."
                          : "Currently hidden. Click to publish Live."
                      }
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer"
                      style={{
                        backgroundColor: isPublished
                          ? "var(--adm-success-soft)"
                          : "var(--adm-warning-soft)",
                        borderColor: isPublished
                          ? "var(--adm-success-border)"
                          : "var(--adm-warning-border)",
                        color: isPublished
                          ? "var(--adm-success)"
                          : "var(--adm-warning)",
                      }}
                    >
                      {isPublished ? (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>Live</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Draft</span>
                        </>
                      )}
                    </button>

                    {/* Featured on Home Toggle */}
                    <button
                      type="button"
                      onClick={() => onToggleFeatured(project)}
                      title="Toggle featured status in Selected Work section"
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                        project.featured
                          ? "bg-[var(--adm-accent-soft)] border-[var(--adm-accent-border)] text-[var(--adm-accent)]"
                          : "bg-[var(--adm-surface-2)] border-[var(--adm-border)] text-[var(--adm-muted)] hover:text-[var(--adm-text)]"
                      }`}
                    >
                      <Star
                        className={`w-3.5 h-3.5 ${
                          project.featured ? "fill-current" : ""
                        }`}
                      />
                      <span>{project.featured ? "Featured" : "Feature"}</span>
                    </button>

                    {/* Action Icons */}
                    <button
                      type="button"
                      onClick={() => onPreviewProject(project)}
                      title="Watch & Inspect"
                      aria-label={`Preview ${project.title}`}
                      className="p-2 rounded-lg bg-[var(--adm-surface-2)] hover:bg-[var(--adm-hover)] border border-[var(--adm-border)] text-[var(--adm-text-2)] hover:text-[var(--adm-text)] transition-colors cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onEditProject(project)}
                      title="Edit details"
                      aria-label={`Edit ${project.title}`}
                      className="p-2 rounded-lg bg-[var(--adm-surface-2)] hover:bg-[var(--adm-hover)] border border-[var(--adm-border)] text-[var(--adm-text-2)] hover:text-[var(--adm-text)] transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopyVideoUrl(project)}
                      title="Copy YouTube link"
                      aria-label={`Copy link for ${project.title}`}
                      className="hidden sm:inline-flex p-2 rounded-lg bg-[var(--adm-surface-2)] hover:bg-[var(--adm-hover)] border border-[var(--adm-border)] text-[var(--adm-text-2)] hover:text-[var(--adm-text)] transition-colors cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteProject(project)}
                      title="Delete video"
                      aria-label={`Delete ${project.title}`}
                      className="p-2 rounded-lg bg-[var(--adm-surface-2)] hover:bg-[var(--adm-danger-soft)] border border-[var(--adm-border)] hover:border-[var(--adm-danger-border)] text-[var(--adm-muted)] hover:text-[var(--adm-danger)] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* VISUAL GRID VIEW */
          <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((project) => {
              const isPublished = project.published !== false;
              const normalizedCat = normalizeCategoryValue(project.category);
              const retentionIdx = retentionReelIds.indexOf(project.id);

              return (
                <div
                  key={project.id}
                  className="adm-card-nested overflow-hidden flex flex-col justify-between group"
                >
                  <div>
                    <div
                      onClick={() => onPreviewProject(project)}
                      className="relative aspect-video bg-black cursor-pointer overflow-hidden"
                    >
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />

                      {/* Status Top Badges */}
                      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                        <span
                          className="px-2 py-0.5 rounded-[4px] text-[10px] font-mono font-bold uppercase"
                          style={{
                            backgroundColor: isPublished
                              ? "rgba(4, 120, 87, 0.92)"
                              : "rgba(180, 83, 9, 0.92)",
                            color: "#FFFFFF",
                          }}
                        >
                          {isPublished ? "Live" : "Draft"}
                        </span>

                        <span className="px-2 py-0.5 rounded-md bg-black/70 text-[10px] font-mono text-white">
                          {project.aspectRatio} · {project.duration}
                        </span>
                      </div>

                      {/* Center Play Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-11 h-11 rounded-full bg-white/90 text-black flex items-center justify-center shadow-lg">
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        </div>
                      </div>
                    </div>

                    <div className="p-4 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[var(--adm-text)] line-clamp-1">
                          {project.title}
                        </h3>
                        {project.featured && (
                          <Star className="w-4 h-4 text-[var(--adm-accent)] fill-current shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-[var(--adm-muted)] truncate">
                        {project.clientContext || "Zenith Studio"} · {normalizedCat}
                      </p>
                      {retentionIdx >= 0 && (
                        <span className="inline-block px-2 py-0.5 rounded text-[10px] font-medium bg-[var(--adm-info-soft)] text-[var(--adm-info)]">
                          Featured Strip #{retentionIdx + 1}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="px-4 py-3 border-t border-[var(--adm-border)] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onTogglePublish(project)}
                        className="adm-btn-secondary min-h-[32px] py-1 px-2.5 text-[11px]"
                      >
                        {isPublished ? "Hide" : "Publish"}
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleFeatured(project)}
                        className="adm-btn-secondary min-h-[32px] py-1 px-2.5 text-[11px]"
                      >
                        {project.featured ? "Unfeature" : "Feature"}
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onEditProject(project)}
                        aria-label={`Edit ${project.title}`}
                        className="p-1.5 rounded-lg hover:bg-[var(--adm-hover)] text-[var(--adm-text-2)] hover:text-[var(--adm-text)] cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteProject(project)}
                        aria-label={`Delete ${project.title}`}
                        className="p-1.5 rounded-lg hover:bg-[var(--adm-danger-soft)] text-[var(--adm-muted)] hover:text-[var(--adm-danger)] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
