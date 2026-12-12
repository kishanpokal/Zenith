import { Project } from "@/data/projects";
import type { CustomCategoryItem, WorkFolderItem } from "@/lib/settings-service";

export const CANONICAL_CATEGORIES = [
  "Shorts & Reels",
  "YouTube Longform",
  "Talking Head",
  "Business & Education",
  "Promotional",
  "Motion Graphics",
  "Commercial",
] as const;

export function matchesCategory(project: Project, category: string): boolean {
  if (category === "All Work") return true;

  const cat = (project.category || "").toLowerCase().trim();
  const title = (project.title || "").toLowerCase();
  const desc = (project.description || "").toLowerCase();

  if (category === "Talking Head") {
    return (
      cat === "talking head" ||
      cat.includes("talking") ||
      cat.includes("podcast") ||
      title.includes("talking head") ||
      title.includes("podcast") ||
      desc.includes("talking head") ||
      desc.includes("podcast")
    );
  }

  if (category === "Motion Graphics") {
    return (
      cat === "motion graphics" ||
      cat.includes("motion") ||
      cat.includes("vfx") ||
      cat.includes("animation") ||
      title.includes("motion") ||
      desc.includes("motion graphics") ||
      desc.includes("animation")
    );
  }

  if (category === "YouTube Longform") {
    if (cat === "talking head" || cat === "motion graphics") return false;
    return (
      cat === "youtube longform" ||
      cat === "longform" ||
      cat === "documentary" ||
      (project.aspectRatio === "16:9" && !cat.includes("short") && !cat.includes("commercial"))
    );
  }

  if (category === "Shorts & Reels") {
    if (
      cat === "talking head" ||
      cat.includes("talking") ||
      cat.includes("podcast") ||
      cat === "motion graphics" ||
      cat.includes("motion") ||
      title.includes("talking head") ||
      title.includes("podcast") ||
      title.includes("motion")
    ) {
      return false;
    }

    return (
      cat === "shorts & reels" ||
      cat === "short-form / reel" ||
      cat === "reel" ||
      cat === "shorts" ||
      project.aspectRatio === "9:16"
    );
  }

  return cat === category.toLowerCase().trim();
}

export interface CategorySummary {
  name: string;
  count: number;
  projects: Project[];
  isCustom?: boolean;
}

export interface FolderSummary {
  id: string;
  name: string;
  description?: string;
  count: number;
  projects: Project[];
  isCustomFolder: true;
}

/**
 * Computes active, non-empty categories present in the provided published projects.
 * Merges canonical categories, Admin-defined custom categories, and any project categories.
 */
export function getActiveCategorySummaries(
  projects: Project[],
  options?: {
    customCategories?: CustomCategoryItem[];
    scope?: "mainPage" | "archive";
    hiddenCategories?: string[];
  }
): {
  categories: CategorySummary[];
  allCount: number;
} {
  const published = projects.filter((p) => p.published !== false);
  const customCategories = options?.customCategories || [];
  const scope = options?.scope || "archive";
  const hiddenSet = new Set(
    (options?.hiddenCategories || []).map((c) => c.toLowerCase().trim())
  );

  // Track which categories are hidden by admin in the current scope
  const hiddenCustomSet = new Set(
    customCategories
      .filter((c) =>
        scope === "mainPage" ? c.showOnMainPage === false : c.showInArchive === false
      )
      .map((c) => c.name.toLowerCase().trim())
  );

  const customNamesSet = new Set(
    customCategories.map((c) => c.name.toLowerCase().trim())
  );

  const orderedNames: string[] = [...CANONICAL_CATEGORIES];

  // Add Admin custom categories
  for (const c of customCategories) {
    const clean = c.name.trim();
    if (!clean) continue;
    if (!orderedNames.some((n) => n.toLowerCase() === clean.toLowerCase())) {
      orderedNames.push(clean);
    }
  }

  // Include any ad-hoc categories present on projects not yet listed
  for (const p of published) {
    const rawCat = (p.category || "").trim();
    if (!rawCat) continue;
    const alreadyCovered = orderedNames.some((name) => matchesCategory(p, name));
    if (!alreadyCovered && !orderedNames.some((n) => n.toLowerCase() === rawCat.toLowerCase())) {
      orderedNames.push(rawCat);
    }
  }

  const summaries: CategorySummary[] = [];

  for (const name of orderedNames) {
    const key = name.toLowerCase().trim();
    if (hiddenSet.has(key) || hiddenCustomSet.has(key)) continue;

    const matching = published.filter((p) => matchesCategory(p, name));
    if (matching.length > 0) {
      summaries.push({
        name,
        count: matching.length,
        projects: matching,
        isCustom: customNamesSet.has(key),
      });
    }
  }

  return {
    categories: summaries,
    allCount: published.length,
  };
}

/**
 * Resolves Admin-created custom folders of work with their published videos.
 */
export function getActiveFolderSummaries(
  projects: Project[],
  customFolders: WorkFolderItem[] = [],
  scope: "mainPage" | "archive" = "archive"
): FolderSummary[] {
  const published = projects.filter((p) => p.published !== false);
  const projectMap = new Map(published.map((p) => [p.id, p]));

  return [...customFolders]
    .sort((a, b) => (a.order || 0) - (b.order || 0))
    .filter((folder) =>
      scope === "mainPage"
        ? folder.showOnMainPage !== false
        : folder.showInArchive !== false
    )
    .map((folder) => {
      const seen = new Set<string>();
      const folderProjects: Project[] = [];

      for (const pid of folder.projectIds || []) {
        const proj = projectMap.get(pid);
        if (proj && !seen.has(proj.id)) {
          seen.add(proj.id);
          folderProjects.push(proj);
        }
      }

      // Also include any project explicitly tagged with this folder.id
      for (const proj of published) {
        if (
          Array.isArray(proj.folderIds) &&
          proj.folderIds.includes(folder.id) &&
          !seen.has(proj.id)
        ) {
          seen.add(proj.id);
          folderProjects.push(proj);
        }
      }

      return {
        id: folder.id,
        name: folder.name,
        description: folder.description,
        count: folderProjects.length,
        projects: folderProjects,
        isCustomFolder: true as const,
      };
    })
    .filter((folder) => folder.count > 0);
}
