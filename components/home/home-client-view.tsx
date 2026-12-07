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

interface HomeClientViewProps {
  initialProjects: Project[];
  initialSettings: any;
}

export function HomeClientView({
  initialProjects,
  initialSettings,
}: HomeClientViewProps) {
  const [settings, setSettings] = useState(initialSettings);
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

  const heroProject: Project =
    initialProjects.find((p) => p.featured) ||
    initialProjects[0];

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

      <main className="min-h-screen bg-[#090909] text-[#F5F0E8] selection:bg-[#C49A5A] selection:text-[#090909]">
        {/* Navigation & Floating Mobile Bar */}
        <Navigation
          isLightboxOpen={!!selectedShowreel}
          onMobileMenuChange={setIsMobileMenuOpen}
        />

        {/* SECTION 1: Above-the-fold Hero + Instant Showreel Stage */}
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

        {/* SECTION 2: Curated Work Showcase (16:9 Long-Form & Commercials) */}
        <SelectedWork
          initialProjects={initialProjects}
          onSelectProject={(p) => setSelectedShowreel(p)}
        />

        {/* SECTION 3: Dedicated 9:16 Vertical Reels & Shorts Strip */}
        <VerticalReelsSection
          projects={initialProjects}
          onSelectProject={(p) => setSelectedShowreel(p)}
          retentionReelIds={settings?.retentionReels?.reelIds}
        />

        {/* SECTION 4: Inside the Timeline: The Editing Craft & Interactive Before/After */}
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

        {/* SECTION 5: Streamlined Services, 4-Step Process & Transparent Packages */}
        <ServicesSection />
        <ProcessSection />
        <PricingSection
          onSelectPackage={handleSelectPackage}
          pricingSettings={settings?.pricing}
        />

        {/* SECTION 6: Client Proof, FAQ & Direct Booking CTA */}
        <TestimonialsSection />
        <FAQSection />
        <ContactSection
          initialPackage={inquiryPackage}
          plans={settings?.pricing?.plans}
          currencySymbol={settings?.pricing?.currencySymbol}
        />

        {/* Footer */}
        <Footer />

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
