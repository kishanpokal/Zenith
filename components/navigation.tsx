"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Menu, X, Play } from "lucide-react";

interface NavigationProps {
  onOpenContact?: () => void;
  isLightboxOpen?: boolean;
  onMobileMenuChange?: (open: boolean) => void;
}

const NAV_LINKS = [
  { label: "Work", href: "#work", id: "work" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Process", href: "#process", id: "process" },
  { label: "Investment", href: "#pricing", id: "pricing" },
  { label: "FAQ", href: "#faq", id: "faq" },
];

export function Navigation({
  isLightboxOpen = false,
  onMobileMenuChange,
}: NavigationProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isContactInView, setIsContactInView] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const updateMobileMenu = (open: boolean) => {
    setMobileMenuOpen(open);
    onMobileMenuChange?.(open);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      if (window.scrollY < 320) {
        setActiveSection("");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track active section for subtle gold underline state
  useEffect(() => {
    if (!isHome) {
      setActiveSection("");
      return;
    }

    const ids = NAV_LINKS.map((l) => l.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  // Lock body scroll and listen for Escape when mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") updateMobileMenu(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  // Hide sticky mobile action bar when inside #contact
  useEffect(() => {
    const contactEl = document.getElementById("contact");
    if (!contactEl) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsContactInView(entry.isIntersecting);
      },
      { threshold: 0.12 }
    );
    observer.observe(contactEl);
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, hashHref: string) => {
    if (hashHref.startsWith("#")) {
      updateMobileMenu(false);
      if (isHome) {
        e.preventDefault();
        const target = document.querySelector(hashHref);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
  };

  const scrollToWork = (e: React.MouseEvent) => {
    if (isHome) {
      e.preventDefault();
      const target = document.querySelector("#work");
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-[80] transition-colors duration-200 h-16 lg:h-[72px] flex items-center bg-[#090909] isolate border-b",
          isScrolled
            ? "border-[#303030]"
            : "border-[#242424]"
        )}
      >
        <div className="container-editorial flex items-center justify-between h-full w-full">
          {/* BRAND MARK (LEFT) */}
          <Link
            href="/"
            className="flex items-center gap-3 group shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C49A5A] rounded-[4px]"
            aria-label="Zenith — Studio Home"
          >
            <div className="relative w-7 h-7 rounded-[5px] overflow-hidden border border-[#303030] group-hover:border-[#665238] transition-colors duration-200 bg-[#111111]">
              <img
                src="/brand/zenith-badge.png"
                alt="Zenith Video Editing Studio Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center gap-1.5 font-sans font-semibold tracking-[0.14em] text-[#F5F0E8] text-xs sm:text-[13px] uppercase">
              <span>ZENITH</span>
              <span className="text-[#888078] group-hover:text-[#C1BBB2] transition-colors duration-200">
                STUDIO
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C49A5A] ml-0.5" />
            </div>
          </Link>

          {/* SECTION ANCHORS (CENTER) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9 font-sans text-[13px] font-medium tracking-wide"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              const resolvedHref = isHome ? item.href : `/${item.href}`;
              return (
                <a
                  key={item.href}
                  href={resolvedHref}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={cn(
                    "relative py-2 transition-colors duration-200 focus:outline-none focus-visible:text-[#C49A5A]",
                    isActive
                      ? "text-[#C49A5A]"
                      : "text-[#C1BBB2] hover:text-[#C49A5A]"
                  )}
                >
                  <span>{item.label}</span>
                  <span
                    className={cn(
                      "absolute left-0 right-0 bottom-0.5 h-[1px] bg-[#C49A5A] transition-opacity duration-200",
                      isActive ? "opacity-100" : "opacity-0"
                    )}
                  />
                </a>
              );
            })}
          </nav>

          {/* RIGHT: AVAILABILITY & CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-[5px] bg-[#111111] border border-[#242424] text-[10px] font-mono text-[#C1BBB2] tracking-[0.12em] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#779879]" />
              <span>Available</span>
            </div>

            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-[5px] bg-[#181818] hover:bg-[#C49A5A] active:bg-[#A98245] text-[#F5F0E8] hover:text-[#090909] border border-[#665238] hover:border-[#C49A5A] text-xs font-sans font-semibold tracking-[0.06em] uppercase transition-all duration-200 group min-h-[38px]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C49A5A] group-hover:text-[#090909] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
            </a>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => updateMobileMenu(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-[5px] bg-[#181818] text-[#F5F0E8] border border-[#303030] min-w-[44px] min-h-[44px] flex items-center justify-center transition-colors duration-200 hover:border-[#665238]"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE FLOATING BOTTOM ACTION BAR */}
      {!isLightboxOpen && !mobileMenuOpen && !isContactInView && (
        <div className="md:hidden fixed bottom-3.5 inset-x-3.5 z-[60] flex items-center gap-2 p-1.5 rounded-[6px] bg-[#111111]/95 backdrop-blur-md border border-[#303030] h-[52px]">
          <a
            href={isHome ? "#work" : "/#work"}
            onClick={scrollToWork}
            className="flex-1 flex items-center justify-center gap-2 h-10 px-3 rounded-[4px] bg-[#181818] hover:bg-[#222222] border border-[#303030] text-[#F5F0E8] font-sans text-xs font-medium tracking-wide transition-colors select-none"
          >
            <Play className="w-3 h-3 text-[#C49A5A] fill-current" />
            <span>Watch Work</span>
          </a>

          <a
            href={siteConfig.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 h-10 px-3 rounded-[4px] bg-[#C49A5A] hover:bg-[#D6B477] active:bg-[#A98245] text-[#090909] font-sans text-xs font-semibold tracking-wide transition-colors select-none"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/* MOBILE MENU DRAWER — Solid Opaque Noir Surface */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[70] bg-[#090909] flex flex-col justify-center px-6 sm:px-8 md:hidden overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col text-left max-w-md mx-auto w-full pt-20 pb-10">
            <div className="type-timecode text-[#C49A5A] mb-5 flex items-center gap-2 text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C49A5A]" />
              <span>STUDIO DIRECTORY</span>
            </div>

            <div className="divide-y divide-[#242424] border-y border-[#242424]">
              {[
                { num: "01", label: "Selected Work", href: "#work" },
                { num: "02", label: "Vertical Reels", href: "#vertical-reels" },
                { num: "03", label: "Before & After", href: "#before-after" },
                { num: "04", label: "Services", href: "#services" },
                { num: "05", label: "How It Works", href: "#process" },
                { num: "06", label: "Investment", href: "#pricing" },
                { num: "07", label: "FAQ", href: "#faq" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={isHome ? link.href : `/${link.href}`}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="py-3.5 flex items-baseline gap-4 group min-h-[48px]"
                >
                  <span className="font-mono text-xs text-[#C49A5A]">{link.num}</span>
                  <span className="text-2xl font-display font-medium text-[#F5F0E8] group-hover:text-[#C49A5A] transition-colors">
                    {link.label}
                  </span>
                </a>
              ))}
            </div>

            <div className="pt-6 mt-2 flex flex-col gap-3">
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 flex items-center justify-center gap-2 rounded-[5px] bg-[#C49A5A] hover:bg-[#D6B477] text-[#090909] font-semibold font-sans text-xs uppercase tracking-[0.08em] min-h-[48px] transition-colors"
              >
                <span>Start WhatsApp Inquiry</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="w-full h-11 flex items-center justify-center rounded-[5px] bg-[#181818] text-[#C1BBB2] font-mono text-xs border border-[#303030] hover:border-[#665238] min-h-[44px] transition-colors"
              >
                {siteConfig.contact.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
