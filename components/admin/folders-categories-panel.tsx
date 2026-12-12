"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FolderPlus,
  FolderOpen,
  Tag,
  Plus,
  Trash2,
  MoveUp,
  MoveDown,
  Check,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Search,
  ExternalLink,
  Eye,
  EyeOff,
} from "lucide-react";
import { Project } from "@/data/projects";
import type {
  CustomCategoryItem,
  WorkFolderItem,
} from "@/lib/settings-service";
import { CANONICAL_CATEGORIES, matchesCategory } from "@/lib/work-categories";
import { ToggleSwitch, StickySaveBar } from "./admin-ui";

interface FoldersCategoriesPanelProps {
  projects: Project[];
  customFolders: WorkFolderItem[];
  customCategories: CustomCategoryItem[];
  hiddenHomeCategories: string[];
  dirty: boolean;
  saving: boolean;
  onChangeFolders: (next: WorkFolderItem[]) => void;
  onChangeCategories: (next: CustomCategoryItem[]) => void;
  onChangeHiddenHomeCategories: (next: string[]) => void;
  onSave: () => void;
  onDiscard: () => void;
  onNotifyInfo: (msg: string) => void;
}

const PANEL_EASE = [0.16, 1, 0.3, 1] as const;

export function FoldersCategoriesPanel({
  projects,
  customFolders,
  customCategories,
  hiddenHomeCategories,
  dirty,
  saving,
  onChangeFolders,
  onChangeCategories,
  onChangeHiddenHomeCategories,
  onSave,
  onDiscard,
  onNotifyInfo,
}: FoldersCategoriesPanelProps) {
  const [newFolderName, setNewFolderName] = useState("");
  const [newFolderDesc, setNewFolderDesc] = useState("");
  const [newFolderMainPage, setNewFolderMainPage] = useState(true);
  const [newFolderArchive, setNewFolderArchive] = useState(true);

  const [newCatName, setNewCatName] = useState("");
  const [newCatDesc, setNewCatDesc] = useState("");
  const [expandedFolderId, setExpandedFolderId] = useState<string | null>(
    customFolders[0]?.id || null
  );
  const [pickerSearch, setPickerSearch] = useState("");

  const filteredPickerProjects = useMemo(() => {
    if (!pickerSearch.trim()) return projects;
    const q = pickerSearch.toLowerCase();
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        (p.category || "").toLowerCase().includes(q) ||
        (p.clientContext || "").toLowerCase().includes(q)
    );
  }, [projects, pickerSearch]);

  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newFolderName.trim();
    if (!clean) return;
    if (customFolders.some((f) => f.name.toLowerCase() === clean.toLowerCase())) {
      onNotifyInfo(`Folder "${clean}" already exists.`);
      return;
    }

    const id = `folder-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const nextFolder: WorkFolderItem = {
      id,
      name: clean,
      description: newFolderDesc.trim(),
      projectIds: [],
      showOnMainPage: newFolderMainPage,
      showInArchive: newFolderArchive,
      order: customFolders.length + 1,
    };

    onChangeFolders([...customFolders, nextFolder]);
    setExpandedFolderId(id);
    setNewFolderName("");
    setNewFolderDesc("");
    onNotifyInfo(`Created folder "${clean}". Pick videos for it below, then Save.`);
  };

  const updateFolder = (id: string, patch: Partial<WorkFolderItem>) => {
    onChangeFolders(
      customFolders.map((f) => (f.id === id ? { ...f, ...patch } : f))
    );
  };

  const toggleProjectInFolder = (folderId: string, projectId: string) => {
    const folder = customFolders.find((f) => f.id === folderId);
    if (!folder) return;
    const exists = folder.projectIds.includes(projectId);
    const nextIds = exists
      ? folder.projectIds.filter((pid) => pid !== projectId)
      : [...folder.projectIds, projectId];
    updateFolder(folderId, { projectIds: nextIds });
  };

  const moveFolder = (idx: number, dir: "up" | "down") => {
    const target = dir === "up" ? idx - 1 : idx + 1;
    if (target < 0 || target >= customFolders.length) return;
    const copy = [...customFolders];
    const [moved] = copy.splice(idx, 1);
    copy.splice(target, 0, moved);
    onChangeFolders(copy.map((f, i) => ({ ...f, order: i + 1 })));
  };

  const deleteFolder = (id: string, name: string) => {
    onChangeFolders(
      customFolders
        .filter((f) => f.id !== id)
        .map((f, i) => ({ ...f, order: i + 1 }))
    );
    if (expandedFolderId === id) setExpandedFolderId(null);
    onNotifyInfo(`Removed folder "${name}" from draft.`);
  };

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newCatName.trim();
    if (!clean) return;

    const existsBuiltIn = CANONICAL_CATEGORIES.some(
      (c) => c.toLowerCase() === clean.toLowerCase()
    );
    const existsCustom = customCategories.some(
      (c) => c.name.toLowerCase() === clean.toLowerCase()
    );

    if (existsBuiltIn || existsCustom) {
      onNotifyInfo(`Category "${clean}" already exists.`);
      return;
    }

    const nextCat: CustomCategoryItem = {
      id: `cat-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: clean,
      description: newCatDesc.trim(),
      showOnMainPage: true,
      showInArchive: true,
      order: customCategories.length + 1,
    };

    onChangeCategories([...customCategories, nextCat]);
    setNewCatName("");
    setNewCatDesc("");
    onNotifyInfo(`Added custom category "${clean}". Remember to Save.`);
  };

  const updateCategory = (id: string, patch: Partial<CustomCategoryItem>) => {
    onChangeCategories(
      customCategories.map((c) => (c.id === id ? { ...c, ...patch } : c))
    );
  };

  const deleteCategory = (id: string, name: string) => {
    onChangeCategories(
      customCategories
        .filter((c) => c.id !== id)
        .map((c, i) => ({ ...c, order: i + 1 }))
    );
    onNotifyInfo(`Removed category "${name}" from draft.`);
  };

  const toggleBuiltInHomeCategory = (name: string) => {
    const exists = hiddenHomeCategories.some(
      (c) => c.toLowerCase() === name.toLowerCase()
    );
    const next = exists
      ? hiddenHomeCategories.filter((c) => c.toLowerCase() !== name.toLowerCase())
      : [...hiddenHomeCategories, name];
    onChangeHiddenHomeCategories(next);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN (7/12): CUSTOM WORK FOLDERS */}
        <section className="xl:col-span-7 adm-card p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--adm-border)]">
            <div>
              <div
                className="text-[11px] font-mono uppercase tracking-[0.14em]"
                style={{ color: "var(--adm-amber)" }}
              >
                CURATED COLLECTIONS
              </div>
              <h2 className="font-display text-2xl font-semibold text-[var(--adm-text)] mt-0.5">
                Custom Work Folders ({customFolders.length})
              </h2>
              <p className="adm-hint mt-0.5">
                Group any combination of videos into named folders that appear on your Main Page and /work Archive.
              </p>
            </div>

            <Link
              href="/work"
              target="_blank"
              className="adm-btn-secondary text-xs min-h-[36px] shrink-0"
            >
              <span>View /work</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Create Folder Form */}
          <form
            onSubmit={handleCreateFolder}
            className="adm-card-nested p-4 space-y-3.5"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--adm-text)]">
              <FolderPlus className="w-4 h-4 text-[var(--adm-accent)]" />
              <span>Create New Work Folder</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="adm-label" htmlFor="new-folder-name">
                  Folder Name
                </label>
                <input
                  id="new-folder-name"
                  type="text"
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  placeholder="e.g. SaaS Launch Campaigns"
                  className="adm-input"
                />
              </div>
              <div>
                <label className="adm-label" htmlFor="new-folder-desc">
                  Short Subtitle (Optional)
                </label>
                <input
                  id="new-folder-desc"
                  type="text"
                  value={newFolderDesc}
                  onChange={(e) => setNewFolderDesc(e.target.value)}
                  placeholder="High-converting product demos"
                  className="adm-input"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-4 text-xs">
                <label className="inline-flex items-center gap-2 cursor-pointer text-[var(--adm-text-2)]">
                  <input
                    type="checkbox"
                    checked={newFolderMainPage}
                    onChange={(e) => setNewFolderMainPage(e.target.checked)}
                    className="accent-[var(--adm-accent)] w-4 h-4 rounded-[3px]"
                  />
                  <span>Show on Main Page</span>
                </label>

                <label className="inline-flex items-center gap-2 cursor-pointer text-[var(--adm-text-2)]">
                  <input
                    type="checkbox"
                    checked={newFolderArchive}
                    onChange={(e) => setNewFolderArchive(e.target.checked)}
                    className="accent-[var(--adm-accent)] w-4 h-4 rounded-[3px]"
                  />
                  <span>Show in /work Archive</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={!newFolderName.trim()}
                className="adm-btn-primary text-xs min-h-[36px] py-1.5 px-4"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Folder</span>
              </button>
            </div>
          </form>

          {/* Existing Folders List */}
          {customFolders.length === 0 ? (
            <div className="p-8 rounded-[6px] border border-dashed border-[var(--adm-border-strong)] text-center space-y-2">
              <FolderOpen className="w-6 h-6 text-[var(--adm-muted)] mx-auto" />
              <div className="text-sm font-medium text-[var(--adm-text)]">
                No custom work folders yet
              </div>
              <p className="text-xs text-[var(--adm-muted)] max-w-md mx-auto">
                Create a folder above (for example: &quot;Client Testimonials&quot;, &quot;Podcast Edits&quot;, or &quot;Real Estate Reels&quot;) and assign videos to it.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {customFolders.map((folder, idx) => {
                const isExpanded = expandedFolderId === folder.id;
                const assignedCount = projects.filter(
                  (p) =>
                    folder.projectIds.includes(p.id) ||
                    (Array.isArray(p.folderIds) && p.folderIds.includes(folder.id))
                ).length;

                return (
                  <div
                    key={folder.id}
                    className="rounded-[8px] border border-[var(--adm-border)] bg-[var(--adm-surface-2)] overflow-hidden"
                  >
                    {/* Folder Header Row */}
                    <div className="p-4 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedFolderId(isExpanded ? null : folder.id)
                        }
                        className="flex items-center gap-3 text-left min-w-0 flex-1 cursor-pointer"
                      >
                        <span
                          className="px-2 py-1 rounded-[4px] font-mono text-[10px] font-bold uppercase shrink-0 border"
                          style={{
                            backgroundColor: "var(--adm-amber-soft)",
                            borderColor: "var(--adm-amber-border)",
                            color: "var(--adm-amber)",
                          }}
                        >
                          F{String(idx + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-semibold text-[var(--adm-text)] truncate">
                              {folder.name}
                            </span>
                            <span className="px-2 py-0.5 rounded-[4px] bg-[var(--adm-surface)] border border-[var(--adm-border)] font-mono text-[10px] tabular-nums text-[var(--adm-accent)]">
                              {assignedCount} {assignedCount === 1 ? "video" : "videos"}
                            </span>
                          </div>
                          {folder.description && (
                            <p className="text-xs text-[var(--adm-muted)] truncate mt-0.5">
                              {folder.description}
                            </p>
                          )}
                        </div>
                      </button>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveFolder(idx, "up")}
                          aria-label={`Move ${folder.name} up`}
                          className="p-1.5 rounded-[4px] bg-[var(--adm-surface)] border border-[var(--adm-border)] text-[var(--adm-text-2)] hover:text-[var(--adm-text)] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <MoveUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === customFolders.length - 1}
                          onClick={() => moveFolder(idx, "down")}
                          aria-label={`Move ${folder.name} down`}
                          className="p-1.5 rounded-[4px] bg-[var(--adm-surface)] border border-[var(--adm-border)] text-[var(--adm-text-2)] hover:text-[var(--adm-text)] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <MoveDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteFolder(folder.id, folder.name)}
                          aria-label={`Delete ${folder.name}`}
                          className="p-1.5 rounded-[4px] bg-[var(--adm-surface)] border border-[var(--adm-border)] text-[var(--adm-muted)] hover:text-[var(--adm-danger)] hover:border-[var(--adm-danger-border)] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedFolderId(isExpanded ? null : folder.id)
                          }
                          aria-label={isExpanded ? "Collapse folder" : "Expand folder"}
                          className="p-1.5 rounded-[4px] bg-[var(--adm-surface)] border border-[var(--adm-border)] text-[var(--adm-text-2)] hover:text-[var(--adm-text)] cursor-pointer"
                        >
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Expanded Folder Controls + Video Picker */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          key={`folder-body-${folder.id}`}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2, ease: PANEL_EASE }}
                          className="p-4 border-t border-[var(--adm-border)] bg-[var(--adm-surface)] space-y-4"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="adm-label">Folder Name</label>
                              <input
                                type="text"
                                value={folder.name}
                                onChange={(e) =>
                                  updateFolder(folder.id, { name: e.target.value })
                                }
                                className="adm-input"
                              />
                            </div>
                            <div>
                              <label className="adm-label">Subtitle</label>
                              <input
                                type="text"
                                value={folder.description || ""}
                                onChange={(e) =>
                                  updateFolder(folder.id, {
                                    description: e.target.value,
                                  })
                                }
                                className="adm-input"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="adm-card-nested p-3">
                              <ToggleSwitch
                                checked={folder.showOnMainPage}
                                onChange={(checked) =>
                                  updateFolder(folder.id, {
                                    showOnMainPage: checked,
                                  })
                                }
                                label="Show on Main Page"
                                showStateBadge
                              />
                            </div>
                            <div className="adm-card-nested p-3">
                              <ToggleSwitch
                                checked={folder.showInArchive}
                                onChange={(checked) =>
                                  updateFolder(folder.id, {
                                    showInArchive: checked,
                                  })
                                }
                                label="Show on /work Archive"
                                showStateBadge
                              />
                            </div>
                          </div>

                          {/* Video Picker inside this folder */}
                          <div className="space-y-2.5 pt-2 border-t border-[var(--adm-border)]">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                              <label className="adm-label mb-0">
                                Assign Videos to &quot;{folder.name}&quot; ({assignedCount} selected)
                              </label>
                              <div className="relative w-full sm:w-52">
                                <Search className="w-3.5 h-3.5 text-[var(--adm-muted)] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                <input
                                  type="text"
                                  value={pickerSearch}
                                  onChange={(e) => setPickerSearch(e.target.value)}
                                  placeholder="Filter videos..."
                                  className="adm-input min-h-[34px] py-1 pl-8 text-xs"
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[280px] overflow-y-auto pr-1">
                              {filteredPickerProjects.map((proj) => {
                                const isMember =
                                  folder.projectIds.includes(proj.id) ||
                                  (Array.isArray(proj.folderIds) &&
                                    proj.folderIds.includes(folder.id));
                                return (
                                  <button
                                    key={proj.id}
                                    type="button"
                                    onClick={() =>
                                      toggleProjectInFolder(folder.id, proj.id)
                                    }
                                    className="p-2 rounded-[6px] border text-left flex items-center gap-2.5 transition-colors cursor-pointer"
                                    style={{
                                      backgroundColor: isMember
                                        ? "var(--adm-accent-soft)"
                                        : "var(--adm-surface-2)",
                                      borderColor: isMember
                                        ? "var(--adm-accent-border)"
                                        : "var(--adm-border)",
                                    }}
                                  >
                                    <img
                                      src={proj.thumbnail}
                                      alt={proj.title}
                                      className="w-12 h-8 rounded-[4px] object-cover bg-black shrink-0"
                                    />
                                    <div className="min-w-0 flex-1">
                                      <div className="text-xs font-semibold text-[var(--adm-text)] truncate">
                                        {proj.title}
                                      </div>
                                      <div className="text-[10px] font-mono text-[var(--adm-muted)] truncate">
                                        {proj.aspectRatio} · {proj.category}
                                      </div>
                                    </div>
                                    <span
                                      className="w-5 h-5 rounded-[4px] border flex items-center justify-center shrink-0"
                                      style={{
                                        backgroundColor: isMember
                                          ? "var(--adm-accent)"
                                          : "var(--adm-surface)",
                                        borderColor: isMember
                                          ? "var(--adm-accent)"
                                          : "var(--adm-border-strong)",
                                        color: isMember
                                          ? "var(--adm-accent-fg)"
                                          : "transparent",
                                      }}
                                    >
                                      <Check className="w-3 h-3" />
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* RIGHT COLUMN (5/12): CUSTOM CATEGORIES */}
        <section className="xl:col-span-5 adm-card p-5 sm:p-6 space-y-5">
          <div className="pb-4 border-b border-[var(--adm-border)]">
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--adm-accent)]">
              TAXONOMY &amp; FILTERS
            </div>
            <h2 className="font-display text-2xl font-semibold text-[var(--adm-text)] mt-0.5">
              Custom Categories ({customCategories.length})
            </h2>
            <p className="adm-hint mt-0.5">
              Add custom video categories. Any new category becomes selectable when adding or editing videos.
            </p>
          </div>

          {/* Add Custom Category Form */}
          <form
            onSubmit={handleCreateCategory}
            className="adm-card-nested p-4 space-y-3"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--adm-text)]">
              <Tag className="w-4 h-4 text-[var(--adm-accent)]" />
              <span>Add Custom Category</span>
            </div>

            <div>
              <label className="adm-label" htmlFor="new-cat-name">
                Category Name
              </label>
              <input
                id="new-cat-name"
                type="text"
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="e.g. Documentary, Music Video, Real Estate"
                className="adm-input"
              />
            </div>

            <div>
              <label className="adm-label" htmlFor="new-cat-desc">
                Notes (Optional)
              </label>
              <input
                id="new-cat-desc"
                type="text"
                value={newCatDesc}
                onChange={(e) => setNewCatDesc(e.target.value)}
                placeholder="Short label shown in admin"
                className="adm-input"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={!newCatName.trim()}
                className="adm-btn-primary text-xs min-h-[36px] py-1.5 px-4"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Category</span>
              </button>
            </div>
          </form>

          {/* Custom Categories List */}
          <div className="space-y-2.5">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--adm-muted)]">
              Your Custom Categories
            </div>

            {customCategories.length === 0 ? (
              <div className="p-4 rounded-[6px] border border-dashed border-[var(--adm-border)] text-xs text-[var(--adm-muted)] text-center">
                No custom categories added yet.
              </div>
            ) : (
              customCategories.map((cat) => {
                const count = projects.filter((p) =>
                  matchesCategory(p, cat.name)
                ).length;

                return (
                  <div
                    key={cat.id}
                    className="p-3.5 rounded-[6px] bg-[var(--adm-surface-2)] border border-[var(--adm-border)] space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-[var(--adm-text)] truncate">
                            {cat.name}
                          </span>
                          <span className="px-1.5 py-0.5 rounded-[4px] bg-[var(--adm-surface)] border border-[var(--adm-border)] font-mono text-[10px] tabular-nums text-[var(--adm-accent)]">
                            {count}
                          </span>
                        </div>
                        {cat.description && (
                          <p className="text-[11px] text-[var(--adm-muted)] truncate">
                            {cat.description}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => deleteCategory(cat.id, cat.name)}
                        aria-label={`Delete category ${cat.name}`}
                        className="p-1.5 rounded-[4px] bg-[var(--adm-surface)] border border-[var(--adm-border)] text-[var(--adm-muted)] hover:text-[var(--adm-danger)] hover:border-[var(--adm-danger-border)] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-[var(--adm-border)]">
                      <button
                        type="button"
                        onClick={() =>
                          updateCategory(cat.id, {
                            showOnMainPage: !cat.showOnMainPage,
                          })
                        }
                        className="px-2.5 py-1 rounded-[4px] border text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer"
                        style={{
                          backgroundColor: cat.showOnMainPage
                            ? "var(--adm-accent-soft)"
                            : "var(--adm-amber-soft)",
                          borderColor: cat.showOnMainPage
                            ? "var(--adm-accent-border)"
                            : "var(--adm-amber-border)",
                          color: cat.showOnMainPage
                            ? "var(--adm-accent)"
                            : "var(--adm-amber)",
                        }}
                      >
                        {cat.showOnMainPage ? (
                          <Eye className="w-3 h-3" />
                        ) : (
                          <EyeOff className="w-3 h-3" />
                        )}
                        <span>
                          Main Page: {cat.showOnMainPage ? "Shown" : "Hidden"}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          updateCategory(cat.id, {
                            showInArchive: !cat.showInArchive,
                          })
                        }
                        className="px-2.5 py-1 rounded-[4px] border text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer"
                        style={{
                          backgroundColor: cat.showInArchive
                            ? "var(--adm-accent-soft)"
                            : "var(--adm-amber-soft)",
                          borderColor: cat.showInArchive
                            ? "var(--adm-accent-border)"
                            : "var(--adm-amber-border)",
                          color: cat.showInArchive
                            ? "var(--adm-accent)"
                            : "var(--adm-amber)",
                        }}
                      >
                        {cat.showInArchive ? (
                          <Eye className="w-3 h-3" />
                        ) : (
                          <EyeOff className="w-3 h-3" />
                        )}
                        <span>
                          /work Archive: {cat.showInArchive ? "Shown" : "Hidden"}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Built-in Categories Main-Page Toggle */}
          <div className="space-y-2.5 pt-3 border-t border-[var(--adm-border)]">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--adm-muted)]">
              Built-in Categories (Toggle Main Page Visibility)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CANONICAL_CATEGORIES.map((cat) => {
                const count = projects.filter((p) =>
                  matchesCategory(p, cat)
                ).length;
                const isHidden = hiddenHomeCategories.some(
                  (h) => h.toLowerCase() === cat.toLowerCase()
                );

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleBuiltInHomeCategory(cat)}
                    className="px-2.5 py-1.5 rounded-[4px] border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    style={{
                      backgroundColor: isHidden
                        ? "var(--adm-amber-soft)"
                        : "var(--adm-surface-2)",
                      borderColor: isHidden
                        ? "var(--adm-amber-border)"
                        : "var(--adm-border)",
                      color: isHidden ? "var(--adm-amber)" : "var(--adm-text-2)",
                    }}
                  >
                    {isHidden ? (
                      <EyeOff className="w-3 h-3" />
                    ) : (
                      <Eye className="w-3 h-3 text-[var(--adm-accent)]" />
                    )}
                    <span>{cat}</span>
                    <span className="font-mono text-[10px] text-[var(--adm-muted)]">
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-[var(--adm-border)] flex justify-end">
            <button
              type="button"
              onClick={onSave}
              disabled={saving}
              className="adm-btn-primary text-xs min-h-[38px]"
            >
              {saving ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Saving Vault...</span>
                </>
              ) : (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Save Folders &amp; Categories</span>
                </>
              )}
            </button>
          </div>
        </section>
      </div>

      <StickySaveBar
        dirty={dirty}
        saving={saving}
        label="Folders & Categories have unsaved changes"
        saveText="Save Folders & Categories"
        onDiscard={onDiscard}
        onSave={onSave}
      />
    </div>
  );
}
