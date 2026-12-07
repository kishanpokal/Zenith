export type AdminTab =
  | "projects"
  | "hero"
  | "retention"
  | "beforeAfter"
  | "pricing"
  | "leads";

export interface StagedProject {
  youtubeId: string;
  title: string;
  clientContext: string;
  category: string;
  aspectRatio: "16:9" | "9:16";
  duration: string;
  thumbnail: string;
  fallbackThumbnail: string;
  description: string;
  pacingStyle: string;
  featured: boolean;
  published: boolean;
}

export interface HeroFormState {
  youtubeUrl: string;
  youtubeId: string;
  title: string;
  headline: string;
  headlineHighlight: string;
  subheadline: string;
  thumbnail: string;
  aspectRatio: "9:16" | "16:9";
}

export interface BeforeAfterFormState {
  headline: string;
  headlineHighlight: string;
  subheadline: string;
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  beforeNotice: string;
  footerNote: string;
}

export interface LeadRecord {
  id: string;
  name: string;
  email: string;
  projectType?: string;
  budget?: string;
  message?: string;
  createdAt?: string;
  status?: "new" | "contacted" | "booked" | "archived";
}

export interface ToastItem {
  id: string;
  type: "success" | "error" | "info";
  message: string;
}

export interface ConfirmDialogState {
  title: string;
  description: string;
  confirmLabel?: string;
  tone?: "danger" | "primary";
  onConfirm: () => void | Promise<void>;
}

export const EDITORIAL_CATEGORIES = [
  "Shorts & Reels",
  "YouTube Longform",
  "Talking Head",
  "Motion Graphics",
  "Commercial",
  "Business & Education",
  "Promotional",
] as const;

export const CURRENCY_PRESETS = [
  { symbol: "$", code: "USD", name: "US Dollar" },
  { symbol: "€", code: "EUR", name: "Euro" },
  { symbol: "£", code: "GBP", name: "British Pound" },
  { symbol: "₹", code: "INR", name: "Indian Rupee" },
  { symbol: "C$", code: "CAD", name: "Canadian Dollar" },
  { symbol: "A$", code: "AUD", name: "Australian Dollar" },
  { symbol: "AED", code: "AED", name: "UAE Dirham" },
];

export const BEFORE_AFTER_IMAGE_PRESETS = [
  {
    label: "Raw Podcast Frame",
    url: "/images/Raw Podcast Setup Before Color Grading.png",
  },
  {
    label: "Finished Smart Edit",
    url: "/images/Save Time, Work Smart.png",
  },
  {
    label: "Reel Frame 1",
    url: "/images/projects/reel-1.jpg",
  },
  {
    label: "Reel Frame 5",
    url: "/images/projects/reel-5.jpg",
  },
];

export function normalizeCategoryValue(category?: string): string {
  if (!category) return "Shorts & Reels";
  if (category === "Short-Form / Reel") return "Shorts & Reels";
  return category;
}
