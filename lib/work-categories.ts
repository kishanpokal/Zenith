import { Project } from "@/data/projects";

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
}

/**
 * Computes active, non-empty categories present in the provided published projects.
 * Categories with zero matching videos are omitted automatically.
 */
export function getActiveCategorySummaries(
  projects: Project[]
): {
  categories: CategorySummary[];
  allCount: number;
} {
  const published = projects.filter((p) => p.published !== false);

  const orderedNames: string[] = [...CANONICAL_CATEGORIES];

  // Include any custom categories created in Admin CMS not in CANONICAL_CATEGORIES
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
    const matching = published.filter((p) => matchesCategory(p, name));
    if (matching.length > 0) {
      summaries.push({
        name,
        count: matching.length,
        projects: matching,
      });
    }
  }

  return {
    categories: summaries,
    allCount: published.length,
  };
}
