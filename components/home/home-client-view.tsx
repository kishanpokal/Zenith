"use client";

import React, { useState, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { SelectedWork } from "@/components/selected-work";
import { VerticalReelsSection } from "@/components/vertical-reels-section";
import { ServicesSection } from "@/components/services-section";
import { BeforeAfter } from "@/components/before-after";
import { ProcessSection } from "@/components/process-section";
import { PricingSection } from "@/components/pricing-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { FAQSection } from "@/components/faq-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { VideoLightbox } from "@/components/video-lightbox";
import { SmoothScroll } from "@/components/smooth-scroll";
import { ScrollProgressBar } from "@/components/scroll-progress";
import { CinematicPreloader } from "@/components/preloader";
import { Project } from "@/data/projects";
import {
  DEFAULT_SECTION_VISIBILITY,
  DEFAULT_MAIN_PAGE_CONTROLS,
  type ShowcaseSettings,
} from "@/data/showcase-types";

interface HomeClientViewProps {
  initialProjects: Project[];
  initialSettings: ShowcaseSettings;
}

export function HomeClientView({
  initialProjects,
  initialSettings,
}: HomeClientViewProps) {
  const [settings, setSettings] = useState<ShowcaseSettings>(initialSettings);
  const [selectedShowreel, setSelectedShowreel] = useState<Project | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [inquiryPackage, setInquiryPackage] = useState<string | undefined>(undefined);

  useEffect(() => {
    setSettings(initialSettings);
  }, [initialSettings]);

  useEffect(() => {
    let active = true;
    fetch("/api/settings", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((fresh) => {
        if (active && fresh && fresh.pricing) {
          setSettings(fresh);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const vis = {
    ...DEFAULT_SECTION_VISIBILITY,
    ...(settings?.sectionVisibility || {}),
  };

  const controls = {
    ...DEFAULT_MAIN_PAGE_CONTROLS,
    ...(settings?.mainPageControls || {}),
  };

  const showPrices = settings?.pricing?.showPricesOnMainPage !== false;

  const heroProject: Project =
    initialProjects.find((p) => p.featured) || initialProjects[0];

  const openHeroShowreel = () => {
    if (settings?.hero?.youtubeId) {
      const isShort =
        settings?.hero?.youtubeUrl?.includes("shorts") ||
        heroProject?.aspectRatio === "9:16";
      setSelectedShowreel({
        id: "hero-showreel",
        title:
          settings.hero.title ||
          (isShort ? "Featured Reel" : "2026 Master Editorial Showreel"),
        youtubeId: settings.hero.youtubeId,
        videoSrc: settings.hero.youtubeUrl,
        aspectRatio: isShort ? "9:16" : "16:9",
        category: isShort ? "Short-Form / Reel" : "Showreel",
        clientContext: "Flagship Showreel",
        description: settings.hero.subheadline || "",
        thumbnail: settings.hero.thumbnail,
      } as Project);
    } else {
      setSelectedShowreel(heroProject);
    }
  };

  const handleSelectPackage = (packageName: string) => {
    setInquiryPackage(packageName);
  };

  const heroAspectRatio: "9:16" | "16:9" =
    settings?.hero?.aspectRatio === "16:9" &&
    !settings?.hero?.youtubeUrl?.includes("shorts")
      ? "16:9"
      : "9:16";

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        {/* Studio Ident Preloader */}
        <CinematicPreloader />

        {/* Razor-thin Top Scroll Progress Bar */}
        <ScrollProgressBar />

        <main className="min-h-screen bg-[#090D0B] text-[#F5F7F6] selection:bg-[#00E5A0] selection:text-[#090D0B]">
          {/* Navigation & Floating Mobile Bar */}
          <Navigation
            isLightboxOpen={!!selectedShowreel}
            onMobileMenuChange={setIsMobileMenuOpen}
            sectionVisibility={vis}
            showAvailabilityBadge={controls.showAvailabilityBadge}
            availabilityText={controls.availabilityText}
          />

          {/* SECTION 1: Above-the-fold Hero + Instant Showreel Stage */}
          {vis.hero && (
            <HeroSection
              onOpenShowreelModal={openHeroShowreel}
              featuredThumbnail={settings?.hero?.thumbnail || heroProject?.thumbnail}
              featuredTitle={settings?.hero?.title || heroProject?.title}
              videoUrl={
                settings?.hero?.youtubeUrl ||
                (heroProject?.youtubeId
                  ? `https://www.youtube.com/watch?v=${heroProject.youtubeId}`
                  : undefined)
              }
              headline={settings?.hero?.headline}
              headlineHighlight={settings?.hero?.headlineHighlight}
              subheadline={settings?.hero?.subheadline}
              aspectRatio={heroAspectRatio}
              isOverlayOpen={!!selectedShowreel || isMobileMenuOpen}
            />
          )}

          {/* SECTION 2: Curated Work Showcase & Custom Work Folders */}
          {vis.selectedWork && (
            <SelectedWork
              initialProjects={initialProjects}
              onSelectProject={(p) => setSelectedShowreel(p)}
              customCategories={settings?.customCategories}
              customFolders={settings?.customFolders}
              mainPageControls={controls}
            />
          )}

          {/* SECTION 3: Dedicated 9:16 Vertical Reels & Shorts Strip */}
          {vis.verticalReels && (
            <VerticalReelsSection
              projects={initialProjects}
              onSelectProject={(p) => setSelectedShowreel(p)}
              retentionReelIds={settings?.retentionReels?.reelIds}
            />
          )}

          {/* SECTION 4: Inside the Timeline: Interactive Before/After */}
          {vis.beforeAfter && (
            <BeforeAfter
              headline={settings?.beforeAfter?.headline}
              headlineHighlight={settings?.beforeAfter?.headlineHighlight}
              subheadline={settings?.beforeAfter?.subheadline}
              beforeImage={settings?.beforeAfter?.beforeImage}
              afterImage={settings?.beforeAfter?.afterImage}
              beforeLabel={settings?.beforeAfter?.beforeLabel}
              afterLabel={settings?.beforeAfter?.afterLabel}
              beforeNotice={settings?.beforeAfter?.beforeNotice}
              footerNote={settings?.beforeAfter?.footerNote}
            />
          )}

          {/* SECTION 5: Services, 4-Step Process & Pricing */}
          {vis.services && <ServicesSection />}
          {vis.process && <ProcessSection />}
          {vis.pricing && (
            <PricingSection
              onSelectPackage={handleSelectPackage}
              pricingSettings={settings?.pricing}
            />
          )}

          {/* SECTION 6: Client Proof, FAQ & Direct Booking CTA */}
          {vis.testimonials && <TestimonialsSection />}
          {vis.faq && <FAQSection />}
          {vis.contact && (
            <ContactSection
              initialPackage={inquiryPackage}
              plans={settings?.pricing?.plans}
              currencySymbol={settings?.pricing?.currencySymbol}
              showPrices={showPrices}
            />
          )}

          {/* Footer */}
          <Footer sectionVisibility={vis} />

          {/* Fullscreen Cinema Video Lightbox */}
          {selectedShowreel && (
            <VideoLightbox
              project={selectedShowreel}
              onClose={() => setSelectedShowreel(null)}
            />
          )}
        </main>
      </SmoothScroll>
    </MotionConfig>
  );
}
