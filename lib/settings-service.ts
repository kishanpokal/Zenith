import fs from "fs";
import path from "path";
import { unstable_cache, revalidateTag, revalidatePath } from "next/cache";
import { PricingSettings } from "@/data/pricing";
import {
  getShowcaseSettingsFromDb,
  saveShowcaseSettingsToDb,
} from "@/lib/firebase";
import {
  type SectionVisibilitySettings,
  type MainPageControlsSettings,
  type CustomCategoryItem,
  type WorkFolderItem,
  type ShowcaseSettings,
  DEFAULT_SECTION_VISIBILITY,
  DEFAULT_MAIN_PAGE_CONTROLS,
  DEFAULT_SHOWCASE_SETTINGS,
} from "@/data/showcase-types";

export type {
  SectionVisibilitySettings,
  MainPageControlsSettings,
  CustomCategoryItem,
  WorkFolderItem,
  ShowcaseSettings,
};
export {
  DEFAULT_SECTION_VISIBILITY,
  DEFAULT_MAIN_PAGE_CONTROLS,
  DEFAULT_SHOWCASE_SETTINGS,
};

const SETTINGS_PATH = path.join(process.cwd(), "data", "showcase-settings.json");

export function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([\w-]{11})/
  );
  return match ? match[1] : null;
}

export function sanitizeImagePath(input: string): string {
  if (!input) return "";
  let clean = input.trim().replace(/^["']|["']$/g, "").replace(/\\/g, "/");
  const publicIndex = clean.indexOf("/public/");
  if (publicIndex !== -1) {
    clean = clean.substring(publicIndex + "/public".length);
  }
  if (clean.startsWith("images/")) {
    clean = "/" + clean;
  }
  return clean;
}

function normalizeCurrencySymbol(symbol: unknown, fallback = "$"): string {
  if (typeof symbol !== "string") return fallback;
  const trimmed = symbol.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

function normalizeCustomCategories(
  raw: unknown,
  fallback: CustomCategoryItem[]
): CustomCategoryItem[] {
  if (!Array.isArray(raw)) return fallback;
  return raw
    .filter((item): item is Record<string, any> => Boolean(item && typeof item === "object"))
    .map((item, idx) => ({
      id: typeof item.id === "string" && item.id.trim() ? item.id.trim() : `cat-${idx + 1}`,
      name: typeof item.name === "string" ? item.name.trim() : "",
      description: typeof item.description === "string" ? item.description.trim() : "",
      showOnMainPage: item.showOnMainPage !== false,
      showInArchive: item.showInArchive !== false,
      order: typeof item.order === "number" ? item.order : idx + 1,
    }))
    .filter((item) => item.name.length > 0)
    .sort((a, b) => a.order - b.order);
}

function normalizeWorkFolders(
  raw: unknown,
  fallback: WorkFolderItem[]
): WorkFolderItem[] {
  if (!Array.isArray(raw)) return fallback;
  return raw
    .filter((item): item is Record<string, any> => Boolean(item && typeof item === "object"))
    .map((item, idx) => ({
      id: typeof item.id === "string" && item.id.trim() ? item.id.trim() : `folder-${idx + 1}`,
      name: typeof item.name === "string" ? item.name.trim() : "",
      description: typeof item.description === "string" ? item.description.trim() : "",
      projectIds: Array.isArray(item.projectIds)
        ? item.projectIds.filter((pid): pid is string => typeof pid === "string" && pid.trim().length > 0)
        : [],
      showOnMainPage: item.showOnMainPage !== false,
      showInArchive: item.showInArchive !== false,
      order: typeof item.order === "number" ? item.order : idx + 1,
    }))
    .filter((item) => item.name.length > 0)
    .sort((a, b) => a.order - b.order);
}

export function mergeShowcaseSettings(
  base: ShowcaseSettings,
  override: Record<string, any> | null | undefined
): ShowcaseSettings {
  if (!override || typeof override !== "object") {
    return base;
  }

  const hero = {
    ...base.hero,
    ...(override.hero && typeof override.hero === "object" ? override.hero : {}),
  };

  const retentionReels = {
    reelIds:
      override.retentionReels?.reelIds &&
      Array.isArray(override.retentionReels.reelIds)
        ? override.retentionReels.reelIds.slice(0, 3)
        : base.retentionReels.reelIds,
  };

  const beforeAfter = {
    ...base.beforeAfter,
    ...(override.beforeAfter && typeof override.beforeAfter === "object"
      ? override.beforeAfter
      : {}),
  };

  const rawPricing =
    override.pricing && typeof override.pricing === "object"
      ? override.pricing
      : {};

  const pricing: PricingSettings = {
    ...base.pricing,
    ...rawPricing,
    showPricesOnMainPage:
      typeof rawPricing.showPricesOnMainPage === "boolean"
        ? rawPricing.showPricesOnMainPage
        : base.pricing.showPricesOnMainPage !== false,
    currencySymbol: normalizeCurrencySymbol(
      rawPricing.currencySymbol,
      base.pricing.currencySymbol || "$"
    ),
    plans:
      Array.isArray(rawPricing.plans) && rawPricing.plans.length > 0
        ? rawPricing.plans
        : base.pricing.plans,
  };

  const sectionVisibility: SectionVisibilitySettings = {
    ...base.sectionVisibility,
    ...(override.sectionVisibility && typeof override.sectionVisibility === "object"
      ? override.sectionVisibility
      : {}),
  };

  const rawControls =
    override.mainPageControls && typeof override.mainPageControls === "object"
      ? override.mainPageControls
      : {};

  const mainPageControls: MainPageControlsSettings = {
    ...base.mainPageControls,
    ...rawControls,
    availabilityText:
      typeof rawControls.availabilityText === "string" &&
      rawControls.availabilityText.trim().length > 0
        ? rawControls.availabilityText.trim()
        : base.mainPageControls.availabilityText,
    selectedWorkLimit:
      typeof rawControls.selectedWorkLimit === "number" &&
      rawControls.selectedWorkLimit >= 2 &&
      rawControls.selectedWorkLimit <= 12
        ? rawControls.selectedWorkLimit
        : base.mainPageControls.selectedWorkLimit,
    hiddenHomeCategories: Array.isArray(rawControls.hiddenHomeCategories)
      ? rawControls.hiddenHomeCategories.filter(
          (c: unknown): c is string => typeof c === "string" && c.trim().length > 0
        )
      : base.mainPageControls.hiddenHomeCategories,
  };

  const customCategories = normalizeCustomCategories(
    override.customCategories,
    base.customCategories
  );

  const customFolders = normalizeWorkFolders(
    override.customFolders,
    base.customFolders
  );

  return {
    hero,
    retentionReels,
    beforeAfter,
    pricing,
    sectionVisibility,
    mainPageControls,
    customCategories,
    customFolders,
  };
}

function readLocalSettings(): ShowcaseSettings {
  try {
    if (!fs.existsSync(SETTINGS_PATH)) {
      return DEFAULT_SHOWCASE_SETTINGS;
    }
    const raw = fs.readFileSync(SETTINGS_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    return mergeShowcaseSettings(DEFAULT_SHOWCASE_SETTINGS, parsed);
  } catch (err) {
    console.warn("[settings-service] Local settings read error:", err);
    return DEFAULT_SHOWCASE_SETTINGS;
  }
}

function writeLocalSettings(settings: ShowcaseSettings): boolean {
  try {
    fs.writeFileSync(SETTINGS_PATH, JSON.stringify(settings, null, 2), "utf-8");
    return true;
  } catch {
    // Expected on read-only serverless filesystems (Vercel / App Hosting)
    return false;
  }
}

/**
 * Fetches live showcase settings uncached:
 * 1. Local disk baseline (`data/showcase-settings.json` / defaults)
 * 2. Firestore `showcase_settings/main` overrides (source of truth across serverless deployments)
 */
export async function fetchShowcaseSettingsRaw(): Promise<ShowcaseSettings> {
  const local = readLocalSettings();

  try {
    const firestoreData = await getShowcaseSettingsFromDb();
    if (firestoreData) {
      return mergeShowcaseSettings(local, firestoreData);
    }
  } catch (err) {
    console.warn("[settings-service] Firestore settings fetch fallback:", err);
  }

  return local;
}

export const getCachedSettings = unstable_cache(
  async () => fetchShowcaseSettingsRaw(),
  ["showcase-settings"],
  {
    tags: ["settings"],
    revalidate: 3600,
  }
);

export async function getShowcaseSettings(): Promise<ShowcaseSettings> {
  return getCachedSettings();
}

export function revalidateSettingsCache(): void {
  try {
    revalidateTag("settings");
    revalidatePath("/");
    revalidatePath("/work");
  } catch (err) {
    console.warn("[settings-service] revalidate error:", err);
  }
}

/**
 * Merges incoming settings updates, persists to local JSON (when writable) and Firestore
 * (when permitted), and invalidates Next.js server caches immediately.
 */
export async function updateShowcaseSettings(
  body: Record<string, any>
): Promise<{ settings: ShowcaseSettings; savedToDisk: boolean; savedToFirestore: boolean }> {
  const current = await fetchShowcaseSettingsRaw();
  const merged = mergeShowcaseSettings(current, body);

  if (body.hero?.youtubeUrl) {
    const extractedId = extractYouTubeId(body.hero.youtubeUrl);
    if (extractedId) {
      merged.hero.youtubeId = extractedId;
      if (!body.hero.thumbnail) {
        merged.hero.thumbnail = `https://i.ytimg.com/vi/${extractedId}/maxresdefault.jpg`;
      }
    }
  }

  if (merged.beforeAfter.beforeImage) {
    merged.beforeAfter.beforeImage = sanitizeImagePath(merged.beforeAfter.beforeImage);
  }
  if (merged.beforeAfter.afterImage) {
    merged.beforeAfter.afterImage = sanitizeImagePath(merged.beforeAfter.afterImage);
  }

  const savedToDisk = writeLocalSettings(merged);

  let savedToFirestore = false;
  try {
    savedToFirestore = await saveShowcaseSettingsToDb(merged);
  } catch (err) {
    console.warn("[settings-service] Server Firestore write skipped:", err);
  }

  revalidateSettingsCache();

  return { settings: merged, savedToDisk, savedToFirestore };
}
