"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { MotionConfig, motion, AnimatePresence } from "framer-motion";
import {
  Sliders,
  Film,
  FolderKanban,
  PlayCircle,
  Smartphone,
  SlidersHorizontal,
  DollarSign,
  Inbox,
  ExternalLink,
  LogOut,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { AdminTab } from "./types";
import { AdminThemeToggle } from "./admin-theme-context";

interface NavItem {
  id: AdminTab;
  group: "main" | "vault";
  label: string;
  shortDesc: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number | string;
  dirty?: boolean;
  shortcut: string;
}

interface AdminShellProps {
  activeTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  projectsCount: number;
  foldersCount: number;
  plansCount: number;
  leadsCount: number;
  newLeadsCount?: number;
  liveSectionsCount?: number;
  showPricingOnMain?: boolean;
  dirtyTabs?: Partial<Record<AdminTab, boolean>>;
  adminEmail: string | null;
  onLogout: () => void;
  children: React.ReactNode;
}

const RAIL_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
  mass: 1,
};

const PANEL_EASE = [0.16, 1, 0.3, 1] as const;

export function AdminShell({
  activeTab,
  onSelectTab,
  projectsCount,
  foldersCount,
  plansCount,
  leadsCount,
  newLeadsCount = 0,
  liveSectionsCount = 10,
  showPricingOnMain = true,
  dirtyTabs = {},
  adminEmail,
  onLogout,
  children,
}: AdminShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const navItems: NavItem[] = [
    {
      id: "gatekeeper",
      group: "main",
      label: "Main Page Control",
      shortDesc: "Show or hide sections & prices",
      icon: Sliders,
      badge: `${liveSectionsCount}/10`,
      dirty: dirtyTabs.gatekeeper,
      shortcut: "1",
    },
    {
      id: "projects",
      group: "vault",
      label: "Videos & Reels",
      shortDesc: "Add, organize & publish cuts",
      icon: Film,
      badge: projectsCount,
      shortcut: "2",
    },
    {
      id: "folders",
      group: "vault",
      label: "Folders & Categories",
      shortDesc: "Custom work folders & tags",
      icon: FolderKanban,
      badge: foldersCount,
      dirty: dirtyTabs.folders,
      shortcut: "3",
    },
    {
      id: "hero",
      group: "main",
      label: "Hero Showreel",
      shortDesc: "Top video & headline",
      icon: PlayCircle,
      dirty: dirtyTabs.hero,
      shortcut: "4",
    },
    {
      id: "retention",
      group: "main",
      label: "Featured 3 Reels",
      shortDesc: "Homepage vertical strip",
      icon: Smartphone,
      badge: "3",
      dirty: dirtyTabs.retention,
      shortcut: "5",
    },
    {
      id: "beforeAfter",
      group: "main",
      label: "Before & After",
      shortDesc: "Split comparison slider",
      icon: SlidersHorizontal,
      dirty: dirtyTabs.beforeAfter,
      shortcut: "6",
    },
    {
      id: "pricing",
      group: "main",
      label: "Pricing & Plans",
      shortDesc: showPricingOnMain ? "Rates, currency & tiers" : "Hidden on main page",
      icon: DollarSign,
      badge: showPricingOnMain ? plansCount : "OFF",
      dirty: dirtyTabs.pricing,
      shortcut: "7",
    },
    {
      id: "leads",
      group: "vault",
      label: "Client Inquiries",
      shortDesc: "Contact form messages",
      icon: Inbox,
      badge:
        newLeadsCount > 0
          ? `${newLeadsCount} new`
          : leadsCount > 0
          ? leadsCount
          : undefined,
      shortcut: "8",
    },
  ];

  const activeMeta = navItems.find((i) => i.id === activeTab) || navItems[0];

  const handleSelect = (id: AdminTab) => {
    onSelectTab(id);
    setMobileMenuOpen(false);
  };

  // Keyboard shortcuts: Ctrl/Cmd + 1..8 switches tabs, Escape closes mobile drawer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
        return;
      }
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey) {
        const hit = navItems.find((item) => item.shortcut === e.key);
        if (hit) {
          e.preventDefault();
          onSelectTab(hit.id);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const mainItems = navItems.filter((i) => i.group === "main");
  const vaultItems = navItems.filter((i) => i.group === "vault");

  const renderNavButton = (item: NavItem) => {
    const Icon = item.icon;
    const isActive = activeTab === item.id;
    const isOff = item.id === "pricing" && !showPricingOnMain;

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => handleSelect(item.id)}
        title={sidebarCollapsed ? `${item.label} (Ctrl+${item.shortcut})` : undefined}
        className={`relative w-full flex items-center gap-3 px-2.5 py-2 rounded-[6px] text-left transition-colors duration-150 cursor-pointer group ${
          isActive
            ? "text-[var(--adm-text)]"
            : "text-[var(--adm-text-2)] hover:text-[var(--adm-text)] hover:bg-[var(--adm-hover)]"
        } ${sidebarCollapsed ? "lg:justify-center lg:px-0" : ""}`}
      >
        {isActive && (
          <motion.span
            layoutId="vault-rail-active"
            transition={RAIL_SPRING}
            aria-hidden="true"
            className="absolute inset-0 rounded-[6px] bg-[var(--adm-surface-2)] border border-[var(--adm-border-strong)]"
            style={{ borderLeft: "3px solid var(--adm-accent)" }}
          />
        )}

        <div
          className={`relative z-10 w-8 h-8 rounded-[4px] flex items-center justify-center shrink-0 transition-colors duration-150 ${
            isActive
              ? "bg-[var(--adm-accent)] text-[var(--adm-accent-fg)]"
              : "bg-[var(--adm-surface)] border border-[var(--adm-border)] text-[var(--adm-text-2)] group-hover:text-[var(--adm-text)]"
          }`}
        >
          <Icon className="w-4 h-4" />
        </div>

        {!sidebarCollapsed && (
          <div className="relative z-10 min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span
                className={`text-[13px] truncate ${
                  isActive ? "font-semibold" : "font-medium"
                }`}
              >
                {item.label}
              </span>

              <div className="flex items-center gap-1.5 shrink-0">
                {item.dirty && (
                  <span
                    className="w-2 h-2 rounded-[2px]"
                    style={{ backgroundColor: "var(--adm-amber)" }}
                    title="Unsaved changes"
                  />
                )}
                {item.badge !== undefined && (
                  <span
                    className="px-1.5 py-0.5 rounded-[4px] text-[10px] font-semibold font-mono tabular-nums border"
                    style={{
                      backgroundColor: isOff
                        ? "var(--adm-amber-soft)"
                        : item.id === "leads" && newLeadsCount > 0
                        ? "var(--adm-accent)"
                        : isActive
                        ? "var(--adm-accent-soft)"
                        : "var(--adm-surface)",
                      borderColor: isOff
                        ? "var(--adm-amber-border)"
                        : isActive
                        ? "var(--adm-accent-border)"
                        : "var(--adm-border)",
                      color: isOff
                        ? "var(--adm-amber)"
                        : item.id === "leads" && newLeadsCount > 0
                        ? "var(--adm-accent-fg)"
                        : isActive
                        ? "var(--adm-accent)"
                        : "var(--adm-muted)",
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
            </div>
            <p className="text-[11px] text-[var(--adm-muted)] truncate mt-0.5">
              {item.shortDesc}
            </p>
          </div>
        )}
      </button>
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex bg-[var(--adm-bg)] text-[var(--adm-text)] overflow-x-clip">
        {/* MOBILE OVERLAY BACKDROP (No blur) */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: PANEL_EASE }}
              className="fixed inset-0 z-40 lg:hidden"
              style={{ backgroundColor: "var(--adm-backdrop)" }}
              onClick={() => setMobileMenuOpen(false)}
            />
          )}
        </AnimatePresence>

        {/* SIDEBAR VAULT RAIL */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 lg:sticky lg:top-0 lg:h-screen flex flex-col bg-[var(--adm-bg-subtle)] border-r border-[var(--adm-border)] transition-transform duration-200 lg:transition-none ${
            sidebarCollapsed ? "lg:w-[74px]" : "lg:w-[258px]"
          } ${
            mobileMenuOpen
              ? "translate-x-0 w-[276px]"
              : "-translate-x-full lg:translate-x-0"
          }`}
        >
          {/* Brand Header */}
          <div className="h-16 px-4 flex items-center justify-between border-b border-[var(--adm-border)] shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-[4px] bg-[var(--adm-accent)] text-[var(--adm-accent-fg)] font-mono font-bold text-sm flex items-center justify-center shrink-0">
                Z
              </div>
              {!sidebarCollapsed && (
                <div className="min-w-0">
                  <div className="font-display text-base font-semibold tracking-tight text-[var(--adm-text)] truncate leading-none">
                    Zenith Vault
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--adm-muted)] truncate mt-1">
                    Studio Admin
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation"
              className="lg:hidden min-w-[40px] min-h-[40px] flex items-center justify-center rounded-[6px] text-[var(--adm-muted)] hover:text-[var(--adm-text)] hover:bg-[var(--adm-hover)]"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="hidden lg:flex p-1.5 rounded-[4px] text-[var(--adm-muted)] hover:text-[var(--adm-text)] hover:bg-[var(--adm-hover)] transition-colors cursor-pointer"
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="w-4 h-4" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Admin sections" className="flex-1 overflow-y-auto p-3 space-y-5">
            <div className="space-y-1">
              {!sidebarCollapsed && (
                <div className="px-2.5 pb-1 text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-[var(--adm-muted)]">
                  Main Page Controls
                </div>
              )}
              {mainItems.map(renderNavButton)}
            </div>

            <div className="space-y-1 pt-2 border-t border-[var(--adm-border)]">
              {!sidebarCollapsed && (
                <div className="px-2.5 pb-1 text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-[var(--adm-muted)]">
                  Media Vault &amp; CRM
                </div>
              )}
              {vaultItems.map(renderNavButton)}
            </div>
          </nav>

          {/* Sidebar Footer */}
          <div className="p-3 border-t border-[var(--adm-border)] space-y-2 shrink-0">
            {!sidebarCollapsed && adminEmail && (
              <div className="px-3 py-2 rounded-[6px] bg-[var(--adm-surface)] border border-[var(--adm-border)] flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[var(--adm-success)] shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--adm-muted)]">
                    Signed In
                  </div>
                  <div className="text-xs font-medium text-[var(--adm-text)] truncate">
                    {adminEmail}
                  </div>
                </div>
              </div>
            )}

            <div className={`flex gap-2 ${sidebarCollapsed ? "flex-col items-center" : ""}`}>
              <Link
                href="/"
                target="_blank"
                className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-[6px] bg-[var(--adm-surface-2)] hover:bg-[var(--adm-hover)] border border-[var(--adm-border)] text-xs font-medium text-[var(--adm-text)] transition-colors ${
                  sidebarCollapsed ? "w-10 px-0" : ""
                }`}
                title="Open Live Website"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[var(--adm-accent)] shrink-0" />
                {!sidebarCollapsed && <span>Live Site</span>}
              </Link>

              <button
                type="button"
                onClick={onLogout}
                title="Sign out & lock admin"
                className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-[6px] bg-[var(--adm-surface-2)] hover:bg-[var(--adm-danger-soft)] border border-[var(--adm-border)] hover:border-[var(--adm-danger-border)] text-xs font-medium text-[var(--adm-text-2)] hover:text-[var(--adm-danger)] transition-colors cursor-pointer ${
                  sidebarCollapsed ? "w-10 px-0" : ""
                }`}
              >
                <LogOut className="w-3.5 h-3.5 shrink-0" />
                {!sidebarCollapsed && <span>Sign Out</span>}
              </button>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT DESK */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Opaque Sticky Header Bar */}
          <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 lg:px-8 bg-[var(--adm-bg-subtle)] border-b border-[var(--adm-border)] flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className="lg:hidden min-w-[40px] min-h-[40px] flex items-center justify-center rounded-[6px] bg-[var(--adm-surface-2)] border border-[var(--adm-border)] text-[var(--adm-text)] hover:bg-[var(--adm-hover)]"
              >
                <Menu className="w-4 h-4" />
              </button>

              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <h1 className="font-display text-xl sm:text-2xl font-semibold text-[var(--adm-text)] truncate leading-none">
                    {activeMeta.label}
                  </h1>
                  {dirtyTabs[activeTab] && (
                    <span
                      className="px-2 py-0.5 rounded-[4px] text-[10px] font-mono font-bold uppercase tracking-wider border"
                      style={{
                        backgroundColor: "var(--adm-amber-soft)",
                        borderColor: "var(--adm-amber-border)",
                        color: "var(--adm-amber)",
                      }}
                    >
                      Unsaved
                    </span>
                  )}
                </div>
                <p className="hidden sm:block text-xs text-[var(--adm-muted)] truncate mt-0.5">
                  {activeMeta.shortDesc}
                </p>
              </div>
            </div>

            {/* Right Header Controls */}
            <div className="flex items-center gap-2.5 shrink-0">
              <AdminThemeToggle variant="segmented" />

              <Link
                href="/work"
                target="_blank"
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] bg-[var(--adm-surface-2)] hover:bg-[var(--adm-hover)] border border-[var(--adm-border)] text-xs font-medium text-[var(--adm-text-2)] hover:text-[var(--adm-text)] transition-colors"
              >
                <span>Work Archive</span>
                <ExternalLink className="w-3 h-3" />
              </Link>

              <Link
                href="/"
                target="_blank"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] bg-[var(--adm-accent)] hover:bg-[var(--adm-accent-hover)] text-[var(--adm-accent-fg)] text-xs font-semibold transition-colors"
              >
                <span>View Site</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          </header>

          {/* Main Workspace Container */}
          <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.24, ease: PANEL_EASE }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </MotionConfig>
  );
}
