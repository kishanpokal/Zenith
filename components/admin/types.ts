export type AdminTab =
  | "gatekeeper"
  | "projects"
  | "folders"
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
  folderIds?: string[];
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

export const MAIN_PAGE_SECTIONS_META: Array<{
  key:
    | "hero"
    | "selectedWork"
    | "verticalReels"
    | "beforeAfter"
    | "services"
    | "process"
    | "pricing"
    | "testimonials"
    | "faq"
    | "contact";
  title: string;
  anchor: string;
  description: string;
  editorTab?: AdminTab;
  editorLabel?: string;
}> = [
  {
    key: "hero",
    title: "Hero Showreel & Headline",
    anchor: "#top",
    description: "Opening headline, intro copy, and flagship showreel player.",
    editorTab: "hero",
    editorLabel: "Edit Hero",
  },
  {
    key: "selectedWork",
    title: "Selected Work & Custom Folders",
    anchor: "#work",
    description: "Filterable portfolio grid, custom work folders, and archive link.",
    editorTab: "projects",
    editorLabel: "Manage Videos",
  },
  {
    key: "verticalReels",
    title: "Featured 3 Reels Strip",
    anchor: "#vertical-reels",
    description: "Three pinned 9:16 vertical retention reels on the main page.",
    editorTab: "retention",
    editorLabel: "Pick 3 Reels",
  },
  {
    key: "beforeAfter",
    title: "Before & After Comparison",
    anchor: "#before-after",
    description: "Interactive raw-vs-finished split comparison frame.",
    editorTab: "beforeAfter",
    editorLabel: "Edit Frames",
  },
  {
    key: "services",
    title: "Editing Services & Craft",
    anchor: "#services",
    description: "Studio capabilities across pacing, sound design, and color.",
  },
  {
    key: "process",
    title: "Production Workflow",
    anchor: "#process",
    description: "End-to-end delivery timeline from raw footage to final cut.",
  },
  {
    key: "pricing",
    title: "Pricing & Packages",
    anchor: "#pricing",
    description: "Show or hide the full pricing section on your main page.",
    editorTab: "pricing",
    editorLabel: "Edit Pricing",
  },
  {
    key: "testimonials",
    title: "Client Testimonials",
    anchor: "#testimonials",
    description: "Creator and brand feedback cards.",
  },
  {
    key: "faq",
    title: "Frequently Asked Questions",
    anchor: "#faq",
    description: "Turnaround, revisions, and workflow answers.",
  },
  {
    key: "contact",
    title: "Contact & Inquiry Form",
    anchor: "#contact",
    description: "Project brief submission form and direct WhatsApp links.",
    editorTab: "leads",
    editorLabel: "View Inquiries",
  },
];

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
