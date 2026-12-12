"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import {
  collection,
  getDocs,
  query,
  orderBy,
  doc,
  setDoc,
  deleteDoc,
} from "firebase/firestore";
import { auth, db, saveShowcaseSettingsToDb } from "@/lib/firebase";
import { Project } from "@/data/projects";
import { PricingSettings, DEFAULT_PRICING_SETTINGS } from "@/data/pricing";
import {
  DEFAULT_SECTION_VISIBILITY,
  DEFAULT_MAIN_PAGE_CONTROLS,
  type SectionVisibilitySettings,
  type MainPageControlsSettings,
  type CustomCategoryItem,
  type WorkFolderItem,
} from "@/data/showcase-types";
import { AdminVideoPreviewModal } from "@/components/admin-video-preview-modal";
import { AdminLogin } from "@/components/admin-login";
import { AdminThemeProvider } from "@/components/admin/admin-theme-context";
import { AdminShell } from "@/components/admin/admin-shell";
import {
  ToastContainer,
  ConfirmModal,
} from "@/components/admin/admin-ui";
import { MainPageControlPanel } from "@/components/admin/main-page-control-panel";
import { FoldersCategoriesPanel } from "@/components/admin/folders-categories-panel";
import { ProjectsManager } from "@/components/admin/projects-manager";
import { ProjectEditModal } from "@/components/admin/project-edit-modal";
import { HeroSettingsPanel } from "@/components/admin/hero-settings-panel";
import { RetentionReelsPanel } from "@/components/admin/retention-reels-panel";
import { BeforeAfterPanel } from "@/components/admin/before-after-panel";
import { PricingPanel } from "@/components/admin/pricing-panel";
import { LeadsPanel } from "@/components/admin/leads-panel";
import {
  AdminTab,
  StagedProject,
  HeroFormState,
  BeforeAfterFormState,
  LeadRecord,
  ToastItem,
  ConfirmDialogState,
} from "@/components/admin/types";

const INITIAL_HERO_FORM: HeroFormState = {
  youtubeUrl: "https://youtube.com/shorts/ASX9EFdHez0?feature=share",
  youtubeId: "ASX9EFdHez0",
  title: "Motion-1",
  headline: "WE EDIT FOR",
  headlineHighlight: "RETENTION.",
  subheadline:
    "High-impact video editing for creators and brands. Fast cuts, clean sound, and motion graphics that keep viewers watching.",
  thumbnail: "https://i.ytimg.com/vi/ASX9EFdHez0/maxresdefault.jpg",
  aspectRatio: "9:16",
};

const INITIAL_RETENTION_IDS = [
  "proj-1793179416247-16uu5",
  "proj-1793243601981-angsz",
  "proj-1793243623115-h32uv",
];

const INITIAL_BEFORE_AFTER_FORM: BeforeAfterFormState = {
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
};

interface AdminDashboardClientProps {
  token?: string;
}

function AdminDashboardInner({ token = "" }: AdminDashboardClientProps) {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const activeAuthToken = sessionToken || token;

  // Navigation & Notifications
  const [activeAdminTab, setActiveAdminTab] = useState<AdminTab>("gatekeeper");
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogState | null>(null);
  const [confirmBusy, setConfirmBusy] = useState(false);

  // Projects State
  const [projects, setProjects] = useState<Project[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [fetchingMeta, setFetchingMeta] = useState(false);
  const [metaError, setMetaError] = useState("");
  const [newProject, setNewProject] = useState<StagedProject | null>(null);
  const [publishing, setPublishing] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [savingEdit, setSavingEdit] = useState(false);
  const [previewProject, setPreviewProject] = useState<Project | null>(null);

  // Showcase Forms & Saved Snapshots (for accurate dirty-state detection)
  const [heroForm, setHeroForm] = useState<HeroFormState>(INITIAL_HERO_FORM);
  const [savedHeroForm, setSavedHeroForm] = useState<HeroFormState>(INITIAL_HERO_FORM);
  const [fetchingHeroMeta, setFetchingHeroMeta] = useState(false);

  const [retentionReelIds, setRetentionReelIds] = useState<string[]>(INITIAL_RETENTION_IDS);
  const [savedRetentionIds, setSavedRetentionIds] = useState<string[]>(INITIAL_RETENTION_IDS);
  const [savingRetention, setSavingRetention] = useState(false);

  const [beforeAfterForm, setBeforeAfterForm] = useState<BeforeAfterFormState>(
    INITIAL_BEFORE_AFTER_FORM
  );
  const [savedBeforeAfterForm, setSavedBeforeAfterForm] = useState<BeforeAfterFormState>(
    INITIAL_BEFORE_AFTER_FORM
  );

  const [pricingForm, setPricingForm] = useState<PricingSettings>(
    DEFAULT_PRICING_SETTINGS
  );
  const [savedPricingForm, setSavedPricingForm] = useState<PricingSettings>(
    DEFAULT_PRICING_SETTINGS
  );

  // Main Page Visibility, Custom Folders & Custom Categories
  const [sectionVisibility, setSectionVisibility] =
    useState<SectionVisibilitySettings>(DEFAULT_SECTION_VISIBILITY);
  const [savedSectionVisibility, setSavedSectionVisibility] =
    useState<SectionVisibilitySettings>(DEFAULT_SECTION_VISIBILITY);

  const [mainPageControls, setMainPageControls] =
    useState<MainPageControlsSettings>(DEFAULT_MAIN_PAGE_CONTROLS);
  const [savedMainPageControls, setSavedMainPageControls] =
    useState<MainPageControlsSettings>(DEFAULT_MAIN_PAGE_CONTROLS);

  const [customCategories, setCustomCategories] = useState<CustomCategoryItem[]>([]);
  const [savedCustomCategories, setSavedCustomCategories] = useState<CustomCategoryItem[]>([]);

  const [customFolders, setCustomFolders] = useState<WorkFolderItem[]>([]);
  const [savedCustomFolders, setSavedCustomFolders] = useState<WorkFolderItem[]>([]);

  const [savingSettings, setSavingSettings] = useState(false);

  // Client Leads State
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [loadingLeads, setLoadingLeads] = useState(false);

  // Toast helpers
  const pushToast = useCallback(
    (type: ToastItem["type"], message: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, type, message }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    },
    []
  );

  const showToast = useCallback(
    (msg: string) => pushToast("success", msg),
    [pushToast]
  );
  const showError = useCallback(
    (msg: string) => pushToast("error", msg),
    [pushToast]
  );
  const showInfo = useCallback(
    (msg: string) => pushToast("info", msg),
    [pushToast]
  );

  // Dirty checks
  const isHeroDirty = useMemo(
    () => JSON.stringify(heroForm) !== JSON.stringify(savedHeroForm),
    [heroForm, savedHeroForm]
  );
  const isRetentionDirty = useMemo(
    () => JSON.stringify(retentionReelIds) !== JSON.stringify(savedRetentionIds),
    [retentionReelIds, savedRetentionIds]
  );
  const isBeforeAfterDirty = useMemo(
    () =>
      JSON.stringify(beforeAfterForm) !== JSON.stringify(savedBeforeAfterForm),
    [beforeAfterForm, savedBeforeAfterForm]
  );
  const isPricingDirty = useMemo(
    () =>
      JSON.stringify(pricingForm) !== JSON.stringify(savedPricingForm) ||
      sectionVisibility.pricing !== savedSectionVisibility.pricing,
    [pricingForm, savedPricingForm, sectionVisibility.pricing, savedSectionVisibility.pricing]
  );
  const isGatekeeperDirty = useMemo(
    () =>
      JSON.stringify(sectionVisibility) !==
        JSON.stringify(savedSectionVisibility) ||
      JSON.stringify(mainPageControls) !==
        JSON.stringify(savedMainPageControls) ||
      (pricingForm.showPricesOnMainPage !== false) !==
        (savedPricingForm.showPricesOnMainPage !== false),
    [
      sectionVisibility,
      savedSectionVisibility,
      mainPageControls,
      savedMainPageControls,
      pricingForm.showPricesOnMainPage,
      savedPricingForm.showPricesOnMainPage,
    ]
  );
  const isFoldersDirty = useMemo(
    () =>
      JSON.stringify(customFolders) !== JSON.stringify(savedCustomFolders) ||
      JSON.stringify(customCategories) !==
        JSON.stringify(savedCustomCategories) ||
      JSON.stringify(mainPageControls.hiddenHomeCategories) !==
        JSON.stringify(savedMainPageControls.hiddenHomeCategories),
    [
      customFolders,
      savedCustomFolders,
      customCategories,
      savedCustomCategories,
      mainPageControls.hiddenHomeCategories,
      savedMainPageControls.hiddenHomeCategories,
    ]
  );

  // Listen to Firebase Authentication state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const idToken = await user.getIdToken();
          setSessionToken(idToken);
          setAdminEmail(user.email);
          setIsAuthenticated(true);
        } catch (err) {
          console.error("Failed to get Firebase auth token:", err);
          setIsAuthenticated(false);
        }
      } else {
        setIsAuthenticated(false);
        setSessionToken(null);
        setAdminEmail(null);
      }
      setCheckingSession(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLoginSuccess = (newToken: string, email: string) => {
    setSessionToken(newToken);
    setAdminEmail(email);
    setIsAuthenticated(true);
    showToast(`Welcome back, ${email}`);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error("Sign out error:", err);
    }
    setIsAuthenticated(false);
    setSessionToken(null);
    setAdminEmail(null);
    showInfo("Signed out safely.");
  };

  // Load Projects
  const loadProjects = useCallback(async () => {
    setLoadingProjects(true);
    try {
      const res = await fetch("/api/projects", {
        headers: { "x-admin-token": activeAuthToken },
      });
      if (res.ok) {
        const data = await res.json();
        setProjects(Array.isArray(data) ? data : []);
      } else {
        showError("Could not load projects from server");
      }
    } catch {
      showError("Connection error while loading projects");
    } finally {
      setLoadingProjects(false);
    }
  }, [activeAuthToken, showError]);

  // Load Showcase Settings
  const loadSettings = useCallback(async () => {
    try {
      const res = await fetch("/api/settings", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();

        if (data.hero) {
          const heroData: HeroFormState = {
            ...INITIAL_HERO_FORM,
            ...data.hero,
            aspectRatio:
              data.hero.aspectRatio === "16:9" &&
              !data.hero.youtubeUrl?.includes("shorts")
                ? "16:9"
                : "9:16",
          };
          setHeroForm(heroData);
          setSavedHeroForm(heroData);
        }

        if (
          data.retentionReels?.reelIds &&
          Array.isArray(data.retentionReels.reelIds)
        ) {
          const ids = data.retentionReels.reelIds.slice(0, 3);
          setRetentionReelIds(ids);
          setSavedRetentionIds(ids);
        }

        if (data.beforeAfter) {
          const baData: BeforeAfterFormState = {
            ...INITIAL_BEFORE_AFTER_FORM,
            ...data.beforeAfter,
          };
          setBeforeAfterForm(baData);
          setSavedBeforeAfterForm(baData);
        }

        if (data.pricing) {
          const pricingData: PricingSettings = {
            ...DEFAULT_PRICING_SETTINGS,
            ...data.pricing,
            currencySymbol:
              typeof data.pricing.currencySymbol === "string" &&
              data.pricing.currencySymbol.trim().length > 0
                ? data.pricing.currencySymbol.trim()
                : DEFAULT_PRICING_SETTINGS.currencySymbol,
            plans:
              data.pricing.plans &&
              Array.isArray(data.pricing.plans) &&
              data.pricing.plans.length > 0
                ? data.pricing.plans
                : DEFAULT_PRICING_SETTINGS.plans,
          };
          setPricingForm(pricingData);
          setSavedPricingForm(pricingData);
        }

        if (data.sectionVisibility) {
          const visData: SectionVisibilitySettings = {
            ...DEFAULT_SECTION_VISIBILITY,
            ...data.sectionVisibility,
          };
          setSectionVisibility(visData);
          setSavedSectionVisibility(visData);
        }

        if (data.mainPageControls) {
          const ctrlData: MainPageControlsSettings = {
            ...DEFAULT_MAIN_PAGE_CONTROLS,
            ...data.mainPageControls,
          };
          setMainPageControls(ctrlData);
          setSavedMainPageControls(ctrlData);
        }

        if (Array.isArray(data.customCategories)) {
          setCustomCategories(data.customCategories);
          setSavedCustomCategories(data.customCategories);
        }

        if (Array.isArray(data.customFolders)) {
          setCustomFolders(data.customFolders);
          setSavedCustomFolders(data.customFolders);
        }
      }
    } catch {
      // Keep baseline defaults on transient errors
    }
  }, []);

  // Load Client Leads from Firestore (requires authenticated Firebase Auth session)
  const loadLeads = useCallback(async () => {
    if (!auth.currentUser) {
      setLeads([]);
      return;
    }
    setLoadingLeads(true);
    try {
      const q = query(collection(db, "leads"), orderBy("createdAt", "desc"));
      const snap = await getDocs(q);
      const list: LeadRecord[] = [];
      snap.forEach((docSnap) => {
        const raw = docSnap.data() as Omit<LeadRecord, "id">;
        list.push({
          id: docSnap.id,
          name: raw.name || "Unknown Client",
          email: raw.email || "",
          projectType: raw.projectType,
          budget: raw.budget,
          message: raw.message,
          createdAt: raw.createdAt,
          status: raw.status || "new",
        });
      });
      setLeads(list);
    } catch (err) {
      console.warn("Could not load leads from Firestore:", err);
    } finally {
      setLoadingLeads(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadProjects();
      loadSettings();
      loadLeads();
    }
  }, [isAuthenticated, loadProjects, loadSettings, loadLeads]);

  // Shared Settings Persistence
  const persistSettingsSection = async (
    payload: Record<string, any>,
    successMsg: string,
    errorMsg: string,
    setBusy: React.Dispatch<React.SetStateAction<boolean>>
  ) => {
    setBusy(true);
    try {
      let firestoreOk = false;
      if (auth.currentUser) {
        try {
          await saveShowcaseSettingsToDb(payload);
          firestoreOk = true;
        } catch (err) {
          console.warn("Firestore direct save warning:", err);
        }
      }

      const res = await fetch("/api/settings", {
        method: "POST",
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
          "x-admin-token": activeAuthToken,
        },
        body: JSON.stringify(payload),
      });

      if (res.ok || firestoreOk) {
        showToast(successMsg);
        await loadSettings();
      } else {
        showError(errorMsg);
      }
    } catch {
      showError(errorMsg);
    } finally {
      setBusy(false);
    }
  };

  // Hero Handlers
  const handleFetchHeroMeta = async () => {
    if (!heroForm.youtubeUrl.trim()) return;
    setFetchingHeroMeta(true);
    try {
      const res = await fetch(
        `/api/youtube-meta?url=${encodeURIComponent(heroForm.youtubeUrl.trim())}`,
        { headers: { "x-admin-token": activeAuthToken } }
      );
      if (res.ok) {
        const data = await res.json();
        setHeroForm((prev) => ({
          ...prev,
          youtubeId: data.videoId || prev.youtubeId,
          title: data.title || prev.title,
          thumbnail: data.thumbnailUrl || prev.thumbnail,
          aspectRatio: data.aspectRatio || (data.isShorts ? "9:16" : "16:9"),
        }));
        showToast("Video info loaded from YouTube");
      } else {
        showError("Could not read that YouTube link");
      }
    } catch {
      showError("Network error while inspecting YouTube link");
    } finally {
      setFetchingHeroMeta(false);
    }
  };

  const handleSaveHero = async () => {
    await persistSettingsSection(
      { hero: heroForm },
      "Hero section updated on live site",
      "Failed to save hero settings",
      setSavingSettings
    );
  };

  // Retention Reels Handlers
  const handleSaveRetentionReels = async () => {
    await persistSettingsSection(
      { retentionReels: { reelIds: retentionReelIds.slice(0, 3) } },
      "Featured 3 Reels updated on live site",
      "Failed to save retention reels",
      setSavingRetention
    );
  };

  // Before/After Handlers
  const handleSaveBeforeAfter = async () => {
    await persistSettingsSection(
      { beforeAfter: beforeAfterForm },
      "Before & After section updated on live site",
      "Failed to save comparison settings",
      setSavingSettings
    );
  };

  // Pricing Handlers
  const handleSavePricing = async () => {
    const normalizedPricing: PricingSettings = {
      ...pricingForm,
      currencySymbol: pricingForm.currencySymbol.trim() || "$",
    };
    await persistSettingsSection(
      {
        pricing: normalizedPricing,
        sectionVisibility: {
          ...sectionVisibility,
        },
      },
      "Pricing & visibility updated on live site",
      "Failed to save pricing settings",
      setSavingSettings
    );
  };

  // Main Page Gatekeeper Save Handler
  const handleSaveGatekeeper = async () => {
    await persistSettingsSection(
      {
        sectionVisibility,
        mainPageControls,
        pricing: {
          ...pricingForm,
          currencySymbol: pricingForm.currencySymbol.trim() || "$",
        },
      },
      "Main Page visibility & controls published",
      "Failed to publish Main Page settings",
      setSavingSettings
    );
  };

  // Custom Folders & Categories Save Handler
  const handleSaveFoldersAndCategories = async () => {
    await persistSettingsSection(
      {
        customFolders,
        customCategories,
        mainPageControls,
      },
      "Custom folders & categories saved to live site",
      "Failed to save folders & categories",
      setSavingSettings
    );
  };

  const handleRequestDeletePlan = (index: number, planName: string) => {
    if (pricingForm.plans.length <= 1) {
      showError("You must keep at least one pricing package.");
      return;
    }
    setConfirmDialog({
      title: `Remove "${planName}" package?`,
      description:
        "This removes the package from your draft. Click Save Pricing afterward to update your live site.",
      confirmLabel: "Remove Package",
      tone: "danger",
      onConfirm: () => {
        setPricingForm((prev) => ({
          ...prev,
          plans: prev.plans.filter((_, i) => i !== index),
        }));
        setConfirmDialog(null);
        showInfo(`Removed "${planName}"`);
      },
    });
  };

  const handleRequestResetPricingDefaults = () => {
    setConfirmDialog({
      title: "Reset pricing to studio defaults?",
      description:
        "This resets all tiers and currency back to the original $299 / $499 / CUSTOM setup. You can review before saving.",
      confirmLabel: "Reset to Defaults",
      tone: "primary",
      onConfirm: () => {
        setPricingForm(DEFAULT_PRICING_SETTINGS);
        setConfirmDialog(null);
        showInfo("Pricing reset to defaults (remember to Save)");
      },
    });
  };

  // YouTube Video Quick-Add Handlers
  const handleFetchYoutubeMeta = async (urlToFetch?: string) => {
    const targetUrl = urlToFetch || youtubeUrl;
    if (!targetUrl.trim()) return;

    setFetchingMeta(true);
    setMetaError("");

    try {
      const res = await fetch(
        `/api/youtube-meta?url=${encodeURIComponent(targetUrl.trim())}`,
        {
          headers: { "x-admin-token": activeAuthToken },
        }
      );

      const data = await res.json();
      if (!res.ok) {
        setMetaError(data.error || "Unable to read this YouTube link");
        return;
      }

      let detectedCategory = data.isShorts ? "Shorts & Reels" : "YouTube Longform";
      const titleLower = (data.title || "").toLowerCase();
      if (
        titleLower.includes("talking head") ||
        titleLower.includes("podcast") ||
        titleLower.includes("interview") ||
        titleLower.includes("talking")
      ) {
        detectedCategory = "Talking Head";
      } else if (
        titleLower.includes("motion") ||
        titleLower.includes("animation") ||
        titleLower.includes("vfx") ||
        titleLower.includes("minimal")
      ) {
        detectedCategory = "Motion Graphics";
      }

      setNewProject({
        youtubeId: data.videoId,
        title: data.title || "Untitled Video Cut",
        clientContext: data.authorName || "Creator / Brand",
        category: detectedCategory,
        aspectRatio: data.aspectRatio || (data.isShorts ? "9:16" : "16:9"),
        duration: data.isShorts ? "0:30" : "1:00",
        thumbnail: data.thumbnailUrl,
        fallbackThumbnail: data.fallbackThumbnailUrl,
        description: `High-retention editorial cut engineered for ${
          data.authorName || "the creator"
        }.`,
        pacingStyle: data.isShorts
          ? "0.8s avg cut rhythm / High Velocity"
          : "1.2s avg cut rhythm",
        featured: false,
        published: true,
        folderIds: [],
      });

      showToast("Video info fetched — review and publish below");
    } catch {
      setMetaError("Network error while connecting to YouTube service");
    } finally {
      setFetchingMeta(false);
    }
  };

  const handlePublishProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject || !newProject.youtubeId) return;

    setPublishing(true);
    try {
      const payload = {
        title: newProject.title,
        category: newProject.category,
        clientContext: newProject.clientContext,
        description: newProject.description,
        duration: newProject.duration,
        aspectRatio: newProject.aspectRatio,
        videoType: "youtube",
        youtubeId: newProject.youtubeId,
        thumbnail: newProject.thumbnail,
        videoSrc: `https://www.youtube.com/watch?v=${newProject.youtubeId}`,
        pacingStyle: newProject.pacingStyle,
        featured: newProject.featured,
        published: newProject.published,
        folderIds: newProject.folderIds || [],
      };

      const res = await fetch("/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-token": activeAuthToken,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json();
        showError(err.error || "Failed to save video");
        return;
      }

      const createdRes = await res.json();
      const createdProject = createdRes?.project;
      if (
        createdProject?.id &&
        Array.isArray(newProject.folderIds) &&
        newProject.folderIds.length > 0
      ) {
        const syncedFolders = customFolders.map((f) => {
          if (!newProject.folderIds?.includes(f.id)) return f;
          if (f.projectIds.includes(createdProject.id)) return f;
          return { ...f, projectIds: [...f.projectIds, createdProject.id] };
        });
        setCustomFolders(syncedFolders);
        await persistSettingsSection(
          { customFolders: syncedFolders },
          newProject.published
            ? `Published "${newProject.title}" to your live portfolio`
            : `Saved "${newProject.title}" as a hidden draft`,
          "Video saved, but folder sync failed",
          setSavingSettings
        );
      } else {
        showToast(
          newProject.published
            ? `Published "${newProject.title}" to your live portfolio`
            : `Saved "${newProject.title}" as a hidden draft`
        );
      }
      setNewProject(null);
      setYoutubeUrl("");
      await loadProjects();
    } catch {
      showError("Error saving project");
    } finally {
      setPublishing(false);
    }
  };

  // Reorder, Toggle, Edit, Delete Project Handlers
  const handleMoveProject = async (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= projects.length) return;

    const updated = [...projects];
    const [moved] = updated.splice(index, 1);
    updated.splice(targetIndex, 0, moved);
    setProjects(updated);

    try {
      await fetch("/api/projects/reorder", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-token": activeAuthToken,
        },
        body: JSON.stringify({ orderedIds: updated.map((p) => p.id) }),
      });
      showToast("Order updated");
    } catch {
      showError("Failed to save new order");
      await loadProjects();
    }
  };

  const handleToggleFeatured = async (project: Project) => {
    const newFeatured = !project.featured;
    setProjects((prev) =>
      prev.map((p) => (p.id === project.id ? { ...p, featured: newFeatured } : p))
    );

    try {
      await fetch(`/api/projects/${project.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-admin-token": activeAuthToken,
        },
        body: JSON.stringify({ featured: newFeatured }),
      });
      showToast(
        newFeatured
          ? `"${project.title}" featured on Homepage`
          : `Removed "${project.title}" from Featured`
      );
    } catch {
      showError("Failed to update featured status");
      await loadProjects();
    }
  };

  const handleTogglePublish = async (project: Project) => {
    const newPublished = project.published === false;
    setProjects((prev) =>
      prev.map((p) => (p.id === project.id ? { ...p, published: newPublished } : p))
    );
    if (previewProject && previewProject.id === project.id) {
      setPreviewProject({ ...previewProject, published: newPublished });
    }

    try {
      await fetch(`/api/projects/${project.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-admin-token": activeAuthToken,
        },
        body: JSON.stringify({ published: newPublished }),
      });
      showToast(
        newPublished
          ? `"${project.title}" is now Live on website`
          : `"${project.title}" moved to Hidden Drafts`
      );
    } catch {
      showError("Failed to update visibility");
      await loadProjects();
    }
  };

  const handleQuickCategoryChange = async (
    project: Project,
    newCategory: string
  ) => {
    if (project.category === newCategory) return;
    setProjects((prev) =>
      prev.map((p) => (p.id === project.id ? { ...p, category: newCategory } : p))
    );
    if (previewProject && previewProject.id === project.id) {
      setPreviewProject({ ...previewProject, category: newCategory });
    }

    try {
      const res = await fetch(`/api/projects/${project.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-admin-token": activeAuthToken,
        },
        body: JSON.stringify({ category: newCategory }),
      });
      if (res.ok) {
        showToast(`Moved "${project.title}" to ${newCategory}`);
      } else {
        showError("Failed to update category");
        await loadProjects();
      }
    } catch {
      showError("Failed to update category");
      await loadProjects();
    }
  };

  const handleSaveProjectEdit = async (updated: Project) => {
    setSavingEdit(true);
    try {
      const res = await fetch(`/api/projects/${updated.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-admin-token": activeAuthToken,
        },
        body: JSON.stringify(updated),
      });

      if (res.ok) {
        // Keep customFolders.projectIds synchronized with updated.folderIds
        if (customFolders.length > 0 && Array.isArray(updated.folderIds)) {
          const targetFolderSet = new Set(updated.folderIds);
          let folderChanged = false;
          const nextFolders = customFolders.map((f) => {
            const hasNow = targetFolderSet.has(f.id);
            const hadBefore = f.projectIds.includes(updated.id);
            if (hasNow && !hadBefore) {
              folderChanged = true;
              return { ...f, projectIds: [...f.projectIds, updated.id] };
            }
            if (!hasNow && hadBefore) {
              folderChanged = true;
              return {
                ...f,
                projectIds: f.projectIds.filter((pid) => pid !== updated.id),
              };
            }
            return f;
          });
          if (folderChanged) {
            setCustomFolders(nextFolders);
            await persistSettingsSection(
              { customFolders: nextFolders },
              `Saved changes to "${updated.title}"`,
              "Saved edits, but failed to sync custom folders",
              setSavingSettings
            );
          } else {
            showToast(`Saved changes to "${updated.title}"`);
          }
        } else {
          showToast(`Saved changes to "${updated.title}"`);
        }
        setEditingProject(null);
        await loadProjects();
      } else {
        showError("Failed to save project edits");
      }
    } catch {
      showError("Error updating project");
    } finally {
      setSavingEdit(false);
    }
  };

  const handleRequestDeleteProject = (project: Project) => {
    setConfirmDialog({
      title: `Delete "${project.title}"?`,
      description:
        "This permanently removes the video from your portfolio database. You can hide it as a Draft instead if you only want it off the public site.",
      confirmLabel: "Delete Video",
      tone: "danger",
      onConfirm: async () => {
        setConfirmBusy(true);
        try {
          const res = await fetch(`/api/projects/${project.id}`, {
            method: "DELETE",
            headers: { "x-admin-token": activeAuthToken },
          });
          if (res.ok) {
            setProjects((prev) => prev.filter((p) => p.id !== project.id));
            showToast(`Deleted "${project.title}"`);
            setConfirmDialog(null);
          } else {
            showError("Failed to delete project");
          }
        } catch {
          showError("Network error while deleting project");
        } finally {
          setConfirmBusy(false);
        }
      },
    });
  };

  // Lead Handlers
  const handleUpdateLeadStatus = async (
    lead: LeadRecord,
    status: NonNullable<LeadRecord["status"]>
  ) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === lead.id ? { ...l, status } : l))
    );
    try {
      await setDoc(doc(db, "leads", lead.id), { status }, { merge: true });
      showToast(`Marked ${lead.name} as ${status}`);
    } catch {
      showError("Could not update inquiry status");
      await loadLeads();
    }
  };

  const handleRequestDeleteLead = (lead: LeadRecord) => {
    setConfirmDialog({
      title: `Delete inquiry from "${lead.name}"?`,
      description:
        "This permanently deletes the client inquiry record from Firestore.",
      confirmLabel: "Delete Inquiry",
      tone: "danger",
      onConfirm: async () => {
        setConfirmBusy(true);
        try {
          await deleteDoc(doc(db, "leads", lead.id));
          setLeads((prev) => prev.filter((l) => l.id !== lead.id));
          showToast("Inquiry deleted");
          setConfirmDialog(null);
        } catch {
          showError("Failed to delete inquiry");
        } finally {
          setConfirmBusy(false);
        }
      },
    });
  };

  // Checking session splash
  if (checkingSession) {
    return (
      <div className="min-h-screen bg-[var(--adm-bg)] text-[var(--adm-text)] flex flex-col items-center justify-center gap-3">
        <div className="w-7 h-7 rounded-full border-2 border-[var(--adm-accent)] border-t-transparent animate-spin" />
        <p className="text-xs font-medium text-[var(--adm-muted)]">
          Checking admin session...
        </p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AdminLogin onSuccess={handleLoginSuccess} />;
  }

  const newLeadsCount = leads.filter((l) => (l.status || "new") === "new").length;
  const liveProjectsCount = projects.filter((p) => p.published !== false).length;
  const liveSectionsCount = Object.values(sectionVisibility).filter(Boolean).length;

  return (
    <>
      <AdminShell
        activeTab={activeAdminTab}
        onSelectTab={setActiveAdminTab}
        projectsCount={projects.length}
        foldersCount={customFolders.length}
        plansCount={pricingForm.plans.length}
        leadsCount={leads.length}
        newLeadsCount={newLeadsCount}
        liveSectionsCount={liveSectionsCount}
        showPricingOnMain={sectionVisibility.pricing}
        dirtyTabs={{
          gatekeeper: isGatekeeperDirty,
          folders: isFoldersDirty,
          hero: isHeroDirty,
          retention: isRetentionDirty,
          beforeAfter: isBeforeAfterDirty,
          pricing: isPricingDirty,
        }}
        adminEmail={adminEmail}
        onLogout={handleLogout}
      >
        {activeAdminTab === "gatekeeper" && (
          <MainPageControlPanel
            sectionVisibility={sectionVisibility}
            mainPageControls={mainPageControls}
            showPricesOnMainPage={pricingForm.showPricesOnMainPage !== false}
            customCategories={customCategories}
            customFolders={customFolders}
            projectsCount={projects.length}
            liveProjectsCount={liveProjectsCount}
            newLeadsCount={newLeadsCount}
            dirty={isGatekeeperDirty}
            saving={savingSettings}
            onChangeSectionVisibility={setSectionVisibility}
            onChangeMainPageControls={setMainPageControls}
            onChangeShowPrices={(show) =>
              setPricingForm((prev) => ({ ...prev, showPricesOnMainPage: show }))
            }
            onSave={handleSaveGatekeeper}
            onDiscard={() => {
              setSectionVisibility(savedSectionVisibility);
              setMainPageControls(savedMainPageControls);
              setPricingForm((prev) => ({
                ...prev,
                showPricesOnMainPage:
                  savedPricingForm.showPricesOnMainPage !== false,
              }));
              showInfo("Reverted unsaved Main Page changes");
            }}
            onNavigateTab={setActiveAdminTab}
          />
        )}

        {activeAdminTab === "projects" && (
          <ProjectsManager
            projects={projects}
            loading={loadingProjects}
            retentionReelIds={retentionReelIds}
            customCategories={customCategories}
            customFolders={customFolders}
            youtubeUrl={youtubeUrl}
            onChangeYoutubeUrl={(val) => {
              setYoutubeUrl(val);
              setMetaError("");
            }}
            fetchingMeta={fetchingMeta}
            metaError={metaError}
            onInspectYoutube={handleFetchYoutubeMeta}
            newProject={newProject}
            onChangeNewProject={setNewProject}
            publishing={publishing}
            onPublishProject={handlePublishProject}
            onRefresh={loadProjects}
            onMoveProject={handleMoveProject}
            onTogglePublish={handleTogglePublish}
            onToggleFeatured={handleToggleFeatured}
            onQuickCategoryChange={handleQuickCategoryChange}
            onEditProject={setEditingProject}
            onPreviewProject={setPreviewProject}
            onDeleteProject={handleRequestDeleteProject}
            onNotifyInfo={showInfo}
          />
        )}

        {activeAdminTab === "folders" && (
          <FoldersCategoriesPanel
            projects={projects}
            customFolders={customFolders}
            customCategories={customCategories}
            hiddenHomeCategories={mainPageControls.hiddenHomeCategories}
            dirty={isFoldersDirty}
            saving={savingSettings}
            onChangeFolders={setCustomFolders}
            onChangeCategories={setCustomCategories}
            onChangeHiddenHomeCategories={(next) =>
              setMainPageControls((prev) => ({
                ...prev,
                hiddenHomeCategories: next,
              }))
            }
            onSave={handleSaveFoldersAndCategories}
            onDiscard={() => {
              setCustomFolders(savedCustomFolders);
              setCustomCategories(savedCustomCategories);
              setMainPageControls((prev) => ({
                ...prev,
                hiddenHomeCategories:
                  savedMainPageControls.hiddenHomeCategories,
              }));
              showInfo("Reverted unsaved Folders & Categories changes");
            }}
            onNotifyInfo={showInfo}
          />
        )}

        {activeAdminTab === "hero" && (
          <HeroSettingsPanel
            form={heroForm}
            dirty={isHeroDirty}
            saving={savingSettings}
            fetchingMeta={fetchingHeroMeta}
            onChange={setHeroForm}
            onFetchMeta={handleFetchHeroMeta}
            onSave={handleSaveHero}
            onDiscard={() => {
              setHeroForm(savedHeroForm);
              showInfo("Reverted unsaved Hero changes");
            }}
          />
        )}

        {activeAdminTab === "retention" && (
          <RetentionReelsPanel
            projects={projects}
            reelIds={retentionReelIds}
            dirty={isRetentionDirty}
            saving={savingRetention}
            onChangeReelIds={setRetentionReelIds}
            onSave={handleSaveRetentionReels}
            onDiscard={() => {
              setRetentionReelIds(savedRetentionIds);
              showInfo("Reverted unsaved Reels selection");
            }}
            onPreviewProject={setPreviewProject}
            onQuickPublishProject={handleTogglePublish}
          />
        )}

        {activeAdminTab === "beforeAfter" && (
          <BeforeAfterPanel
            form={beforeAfterForm}
            dirty={isBeforeAfterDirty}
            saving={savingSettings}
            onChange={setBeforeAfterForm}
            onSave={handleSaveBeforeAfter}
            onDiscard={() => {
              setBeforeAfterForm(savedBeforeAfterForm);
              showInfo("Reverted unsaved Before & After changes");
            }}
          />
        )}

        {activeAdminTab === "pricing" && (
          <PricingPanel
            form={pricingForm}
            showPricingSection={sectionVisibility.pricing}
            dirty={isPricingDirty}
            saving={savingSettings}
            onChange={setPricingForm}
            onChangeShowPricingSection={(show) =>
              setSectionVisibility((prev) => ({ ...prev, pricing: show }))
            }
            onSave={handleSavePricing}
            onDiscard={() => {
              setPricingForm(savedPricingForm);
              setSectionVisibility((prev) => ({
                ...prev,
                pricing: savedSectionVisibility.pricing,
              }));
              showInfo("Reverted unsaved Pricing changes");
            }}
            onRequestResetDefaults={handleRequestResetPricingDefaults}
            onRequestDeletePlan={handleRequestDeletePlan}
            onNotifyInfo={showInfo}
          />
        )}

        {activeAdminTab === "leads" && (
          <LeadsPanel
            leads={leads}
            loading={loadingLeads}
            onRefresh={loadLeads}
            onUpdateStatus={handleUpdateLeadStatus}
            onRequestDeleteLead={handleRequestDeleteLead}
            onNotifyInfo={showInfo}
          />
        )}
      </AdminShell>

      {/* Edit Project Modal */}
      <ProjectEditModal
        project={editingProject}
        customCategories={customCategories}
        customFolders={customFolders}
        saving={savingEdit}
        onClose={() => setEditingProject(null)}
        onSave={handleSaveProjectEdit}
      />

      {/* Video Preview Modal */}
      {previewProject && (
        <AdminVideoPreviewModal
          project={previewProject}
          onClose={() => setPreviewProject(null)}
          onEdit={(proj) => setEditingProject(proj)}
          onTogglePublish={handleTogglePublish}
        />
      )}

      {/* Confirmation Dialog */}
      <ConfirmModal
        dialog={confirmDialog}
        busy={confirmBusy}
        onClose={() => setConfirmDialog(null)}
      />

      {/* Toast Notifications */}
      <ToastContainer
        toasts={toasts}
        onDismiss={(id) =>
          setToasts((prev) => prev.filter((item) => item.id !== id))
        }
      />
    </>
  );
}

export default function AdminDashboardClient(props: AdminDashboardClientProps = {}) {
  return (
    <AdminThemeProvider>
      <AdminDashboardInner {...props} />
    </AdminThemeProvider>
  );
}
