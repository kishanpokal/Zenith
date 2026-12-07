"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Film,
  PlayCircle,
  Smartphone,
  SlidersHorizontal,
  DollarSign,
  Inbox,
  ExternalLink,
  LogOut,
  Menu,
  X,
  Sparkles,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { AdminTab } from "./types";
import { AdminThemeToggle } from "./admin-theme-context";

interface NavItem {
  id: AdminTab;
  label: string;
  shortDesc: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number | string;
  dirty?: boolean;
}

interface AdminShellProps {
  activeTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  projectsCount: number;
  plansCount: number;
  leadsCount: number;
  newLeadsCount?: number;
  dirtyTabs?: Partial<Record<AdminTab, boolean>>;
  adminEmail: string | null;
  onLogout: () => void;
  children: React.ReactNode;
}

export function AdminShell({
  activeTab,
  onSelectTab,
  projectsCount,
  plansCount,
  leadsCount,
  newLeadsCount = 0,
  dirtyTabs = {},
  adminEmail,
  onLogout,
  children,
}: AdminShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const navItems: NavItem[] = [
    {
      id: "projects",
      label: "Videos & Reels",
      shortDesc: "Add, organize & publish cuts",
      icon: Film,
      badge: projectsCount,
    },
    {
      id: "hero",
      label: "Hero Showreel",
      shortDesc: "Top video & headline",
      icon: PlayCircle,
      dirty: dirtyTabs.hero,
    },
    {
      id: "retention",
      label: "Featured 3 Reels",
      shortDesc: "Homepage vertical strip",
      icon: Smartphone,
      badge: "3",
      dirty: dirtyTabs.retention,
    },
    {
      id: "beforeAfter",
      label: "Before & After",
      shortDesc: "Split comparison slider",
      icon: SlidersHorizontal,
      dirty: dirtyTabs.beforeAfter,
    },
    {
      id: "pricing",
      label: "Pricing & Plans",
      shortDesc: "Rates, currency & tiers",
      icon: DollarSign,
      badge: plansCount,
      dirty: dirtyTabs.pricing,
    },
    {
      id: "leads",
      label: "Client Inquiries",
      shortDesc: "Contact form messages",
      icon: Inbox,
      badge: newLeadsCount > 0 ? `${newLeadsCount} new` : leadsCount > 0 ? leadsCount : undefined,
    },
  ];

  const activeMeta = navItems.find((i) => i.id === activeTab) || navItems[0];

  const handleSelect = (id: AdminTab) => {
    onSelectTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-[var(--adm-bg)] text-[var(--adm-text)]">
      {/* MOBILE OVERLAY BACKDROP */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden backdrop-blur-sm"
          style={{ backgroundColor: "var(--adm-backdrop)" }}
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* SIDEBAR NAVIGATION */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 lg:sticky lg:top-0 lg:h-screen flex flex-col bg-[var(--adm-bg-subtle)] border-r border-[var(--adm-border)] transition-all duration-200 ${
          sidebarCollapsed ? "lg:w-[78px]" : "lg:w-[272px]"
        } ${
          mobileMenuOpen ? "translate-x-0 w-[280px]" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-[var(--adm-border)] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[var(--adm-accent-soft)] border border-[var(--adm-accent-border)] flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-[var(--adm-accent)]" />
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <div className="text-sm font-bold tracking-tight text-[var(--adm-text)] truncate">
                  Zenith Studio
                </div>
                <div className="text-[11px] font-medium text-[var(--adm-muted)] truncate">
                  Portfolio Admin
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation"
            className="lg:hidden p-1.5 rounded-lg text-[var(--adm-muted)] hover:text-[var(--adm-text)] hover:bg-[var(--adm-hover)]"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => setSidebarCollapsed((c) => !c)}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden lg:flex p-1.5 rounded-lg text-[var(--adm-muted)] hover:text-[var(--adm-text)] hover:bg-[var(--adm-hover)] transition-colors cursor-pointer"
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Admin sections" className="flex-1 overflow-y-auto p-3 space-y-1">
          {!sidebarCollapsed && (
            <div className="px-3 pt-1 pb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--adm-muted)]">
              Studio Workspace
            </div>
          )}

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                title={sidebarCollapsed ? item.label : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer group ${
                  isActive
                    ? "bg-[var(--adm-accent-soft)] text-[var(--adm-text)] border border-[var(--adm-accent-border)] shadow-sm"
                    : "text-[var(--adm-text-2)] hover:text-[var(--adm-text)] hover:bg-[var(--adm-hover)] border border-transparent"
                } ${sidebarCollapsed ? "lg:justify-center lg:px-0" : ""}`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                    isActive
                      ? "bg-[var(--adm-accent)] text-[var(--adm-accent-fg)]"
                      : "bg-[var(--adm-surface-2)] text-[var(--adm-text-2)] group-hover:text-[var(--adm-text)]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>

                {!sidebarCollapsed && (
                  <div className="min-w-0 flex-1">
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
                            className="w-2 h-2 rounded-full bg-[var(--adm-warning)]"
                            title="Unsaved changes"
                          />
                        )}
                        {item.badge !== undefined && (
                          <span
                            className={`px-1.5 py-0.5 rounded-md text-[10px] font-semibold font-mono ${
                              item.id === "leads" && newLeadsCount > 0
                                ? "bg-[var(--adm-accent)] text-[var(--adm-accent-fg)]"
                                : isActive
                                ? "bg-[var(--adm-surface)] text-[var(--adm-accent)]"
                                : "bg-[var(--adm-surface-2)] text-[var(--adm-muted)]"
                            }`}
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
          })}
        </nav>

        {/* Sidebar Footer: Account & Quick Links */}
        <div className="p-3 border-t border-[var(--adm-border)] space-y-2 shrink-0">
          {!sidebarCollapsed && adminEmail && (
            <div className="px-3 py-2 rounded-xl bg-[var(--adm-surface-2)] border border-[var(--adm-border)] flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[var(--adm-success)] shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="text-[11px] text-[var(--adm-muted)]">Signed in as</div>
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
              className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[var(--adm-surface-2)] hover:bg-[var(--adm-hover)] border border-[var(--adm-border)] text-xs font-medium text-[var(--adm-text)] transition-colors ${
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
              className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[var(--adm-surface-2)] hover:bg-[var(--adm-danger-soft)] border border-[var(--adm-border)] hover:border-[var(--adm-danger-border)] text-xs font-medium text-[var(--adm-text-2)] hover:text-[var(--adm-danger)] transition-colors cursor-pointer ${
                sidebarCollapsed ? "w-10 px-0" : ""
              }`}
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" />
              {!sidebarCollapsed && <span>Sign Out</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT SHELL */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Utility Header */}
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 lg:px-8 bg-[var(--adm-bg-subtle)]/90 backdrop-blur-md border-b border-[var(--adm-border)] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 rounded-lg bg-[var(--adm-surface-2)] border border-[var(--adm-border)] text-[var(--adm-text)] hover:bg-[var(--adm-hover)]"
            >
              <Menu className="w-4 h-4" />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-semibold text-[var(--adm-text)] truncate">
                  {activeMeta.label}
                </h1>
                {dirtyTabs[activeTab] && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[var(--adm-warning-soft)] text-[var(--adm-warning)] border border-[var(--adm-warning-border)]">
                    Unsaved
                  </span>
                )}
              </div>
              <p className="hidden sm:block text-xs text-[var(--adm-muted)] truncate">
                {activeMeta.shortDesc}
              </p>
            </div>
          </div>

          {/* Right Header Controls: Theme Toggle + Quick Links */}
          <div className="flex items-center gap-2.5 shrink-0">
            <AdminThemeToggle variant="segmented" />

            <Link
              href="/work"
              target="_blank"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--adm-surface-2)] hover:bg-[var(--adm-hover)] border border-[var(--adm-border)] text-xs font-medium text-[var(--adm-text-2)] hover:text-[var(--adm-text)] transition-colors"
            >
              <span>Work Archive</span>
              <ExternalLink className="w-3 h-3" />
            </Link>

            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[var(--adm-accent)] hover:bg-[var(--adm-accent-hover)] text-[var(--adm-accent-fg)] text-xs font-semibold transition-colors"
            >
              <span>View Site</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </header>

        {/* Main Workspace Container */}
        <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
