import { PricingSettings, DEFAULT_PRICING_SETTINGS } from "@/data/pricing";

export interface SectionVisibilitySettings {
  hero: boolean;
  selectedWork: boolean;
  verticalReels: boolean;
  beforeAfter: boolean;
  services: boolean;
  process: boolean;
  pricing: boolean;
  testimonials: boolean;
  faq: boolean;
  contact: boolean;
}

export interface MainPageControlsSettings {
  showAvailabilityBadge: boolean;
  availabilityText: string;
  showArchiveCta: boolean;
  showCustomFoldersOnMainPage: boolean;
  selectedWorkLimit: number;
  hiddenHomeCategories: string[];
}

export interface CustomCategoryItem {
  id: string;
  name: string;
  description?: string;
  showOnMainPage: boolean;
  showInArchive: boolean;
  order: number;
}

export interface WorkFolderItem {
  id: string;
  name: string;
  description?: string;
  projectIds: string[];
  showOnMainPage: boolean;
  showInArchive: boolean;
  order: number;
}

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
  sectionVisibility: SectionVisibilitySettings;
  mainPageControls: MainPageControlsSettings;
  customCategories: CustomCategoryItem[];
  customFolders: WorkFolderItem[];
}

export const DEFAULT_SECTION_VISIBILITY: SectionVisibilitySettings = {
  hero: true,
  selectedWork: true,
  verticalReels: true,
  beforeAfter: true,
  services: true,
  process: true,
  pricing: true,
  testimonials: true,
  faq: true,
  contact: true,
};

export const DEFAULT_MAIN_PAGE_CONTROLS: MainPageControlsSettings = {
  showAvailabilityBadge: true,
  availabilityText: "Available",
  showArchiveCta: true,
  showCustomFoldersOnMainPage: true,
  selectedWorkLimit: 4,
  hiddenHomeCategories: [],
};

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
  sectionVisibility: DEFAULT_SECTION_VISIBILITY,
  mainPageControls: DEFAULT_MAIN_PAGE_CONTROLS,
  customCategories: [],
  customFolders: [],
};
