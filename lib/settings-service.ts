import fs from "fs";
import path from "path";
import { unstable_cache, revalidateTag, revalidatePath } from "next/cache";
import { PricingSettings, DEFAULT_PRICING_SETTINGS } from "@/data/pricing";
import {
  getShowcaseSettingsFromDb,
  saveShowcaseSettingsToDb,
} from "@/lib/firebase";

const SETTINGS_PATH = path.join(process.cwd(), "data", "showcase-settings.json");

export interface ShowcaseSettings {
  hero: {
    youtubeUrl: string;
    youtubeId: string;
    title: string;
    headline: string;
    headlineHighlight: string;
    subheadline: string;
    thumbnail: string;
    aspectRatio?: "9:16" | "16:9";
  };
  retentionReels: {
    reelIds: string[];
  };
  beforeAfter: {
    headline: string;
    headlineHighlight: string;
    subheadline: string;
    beforeImage: string;
    afterImage: string;
    beforeLabel: string;
    afterLabel: string;
    beforeNotice: string;
    footerNote: string;
  };
  pricing: PricingSettings;
}

export const DEFAULT_SHOWCASE_SETTINGS: ShowcaseSettings = {
  hero: {
    youtubeUrl: "https://youtube.com/shorts/ASX9EFdHez0?feature=share",
    youtubeId: "ASX9EFdHez0",
    title: "Motion-1",
    headline: "WE EDIT FOR",
    headlineHighlight: "RETENTION.",
    subheadline:
      "Zenith Video Editing crafts high-impact post-production for creators and brands. Fast cuts, clean sound, and motion graphics that keep viewers watching.",
    thumbnail: "https://i.ytimg.com/vi/ASX9EFdHez0/maxresdefault.jpg",
  },
  retentionReels: {
    reelIds: [
      "proj-1793179416247-16uu5",
      "proj-1793243601981-angsz",
      "proj-1793243623115-h32uv",
    ],
  },
  beforeAfter: {
    headline: "SAME FOOTAGE.",
    headlineHighlight: "different impact.",
    subheadline:
      "Drag the slider to see how raw camera footage transforms into a polished, high-performing video.",
    beforeImage: "/images/Raw Podcast Setup Before Color Grading.png",
    afterImage: "/images/Save Time, Work Smart.png",
    beforeLabel: "RAW FOOTAGE",
    afterLabel: "FINISHED EDIT",
    beforeNotice: "RAW CAMERA TAKE",
    footerNote: "Great editing keeps what matters and cuts the rest.",
  },
  pricing: DEFAULT_PRICING_SETTINGS,
};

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
    currencySymbol: normalizeCurrencySymbol(
      rawPricing.currencySymbol,
      base.pricing.currencySymbol || "$"
    ),
    plans:
      Array.isArray(rawPricing.plans) && rawPricing.plans.length > 0
        ? rawPricing.plans
        : base.pricing.plans,
  };

  return {
    hero,
    retentionReels,
    beforeAfter,
    pricing,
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

  const updatedHero = {
    ...current.hero,
    ...(body.hero && typeof body.hero === "object" ? body.hero : {}),
  };

  if (body.hero?.youtubeUrl) {
    const extractedId = extractYouTubeId(body.hero.youtubeUrl);
    if (extractedId) {
      updatedHero.youtubeId = extractedId;
      if (!body.hero.thumbnail) {
        updatedHero.thumbnail = `https://i.ytimg.com/vi/${extractedId}/maxresdefault.jpg`;
      }
    }
  }

  const updatedBeforeAfter = {
    ...current.beforeAfter,
    ...(body.beforeAfter && typeof body.beforeAfter === "object"
      ? body.beforeAfter
      : {}),
  };

  if (updatedBeforeAfter.beforeImage) {
    updatedBeforeAfter.beforeImage = sanitizeImagePath(updatedBeforeAfter.beforeImage);
  }
  if (updatedBeforeAfter.afterImage) {
    updatedBeforeAfter.afterImage = sanitizeImagePath(updatedBeforeAfter.afterImage);
  }

  const updatedPricing: PricingSettings =
    body.pricing && typeof body.pricing === "object"
      ? {
          ...current.pricing,
          ...body.pricing,
          currencySymbol: normalizeCurrencySymbol(
            body.pricing.currencySymbol,
            current.pricing.currencySymbol || "$"
          ),
          plans:
            Array.isArray(body.pricing.plans) && body.pricing.plans.length > 0
              ? body.pricing.plans
              : current.pricing.plans,
        }
      : current.pricing;

  const updatedRetentionReels =
    body.retentionReels && Array.isArray(body.retentionReels.reelIds)
      ? { reelIds: body.retentionReels.reelIds.slice(0, 3) }
      : current.retentionReels;

  const newSettings: ShowcaseSettings = {
    hero: updatedHero,
    retentionReels: updatedRetentionReels,
    beforeAfter: updatedBeforeAfter,
    pricing: updatedPricing,
  };

  const savedToDisk = writeLocalSettings(newSettings);

  let savedToFirestore = false;
  try {
    savedToFirestore = await saveShowcaseSettingsToDb(newSettings);
  } catch (err) {
    // Unauthenticated API routes cannot write if Firestore rules enforce request.auth != null;
    // AdminDashboardClient writes directly via signed-in Firebase SDK as well.
    console.warn("[settings-service] Server Firestore write skipped:", err);
  }

  revalidateSettingsCache();

  return { settings: newSettings, savedToDisk, savedToFirestore };
}
