"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { Sun, Moon } from "lucide-react";
import "./admin-theme.css";

export type AdminTheme = "light" | "dark";

const STORAGE_KEY = "zenith_admin_theme";

interface AdminThemeContextValue {
  theme: AdminTheme;
  setTheme: (theme: AdminTheme) => void;
  toggleTheme: () => void;
  mounted: boolean;
}

const AdminThemeContext = createContext<AdminThemeContextValue>({
  theme: "dark",
  setTheme: () => {},
  toggleTheme: () => {},
  mounted: false,
});

export function AdminThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setThemeState] = useState<AdminTheme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        setThemeState(saved);
      }
    } catch {
      // Ignore storage access errors
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.setAttribute("data-admin-theme", theme);
    const prevColorScheme = document.documentElement.style.colorScheme;
    document.documentElement.style.colorScheme = theme;

    return () => {
      document.body.removeAttribute("data-admin-theme");
      document.documentElement.style.colorScheme = prevColorScheme || "dark";
    };
  }, [theme]);

  const setTheme = useCallback((next: AdminTheme) => {
    setThemeState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  return (
    <AdminThemeContext.Provider value={{ theme, setTheme, toggleTheme, mounted }}>
      <div
        data-theme={theme}
        className="zenith-admin min-h-screen bg-[var(--adm-bg)] text-[var(--adm-text)] selection:bg-[var(--adm-accent)] selection:text-[var(--adm-accent-fg)]"
      >
        {children}
      </div>
    </AdminThemeContext.Provider>
  );
}

export function useAdminTheme() {
  return useContext(AdminThemeContext);
}

interface AdminThemeToggleProps {
  variant?: "segmented" | "compact";
  className?: string;
}

export function AdminThemeToggle({
  variant = "segmented",
  className = "",
}: AdminThemeToggleProps) {
  const { theme, setTheme, toggleTheme } = useAdminTheme();

  if (variant === "compact") {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        title={`Switch to ${theme === "dark" ? "Light" : "Dark"} mode`}
        className={`inline-flex items-center gap-2 px-3 py-2 rounded-[6px] bg-[var(--adm-surface-2)] hover:bg-[var(--adm-hover)] border border-[var(--adm-border)] hover:border-[var(--adm-border-strong)] text-xs font-medium text-[var(--adm-text)] transition-colors cursor-pointer ${className}`}
      >
        {theme === "dark" ? (
          <>
            <Sun className="w-4 h-4 text-[var(--adm-accent)]" />
            <span>Light</span>
          </>
        ) : (
          <>
            <Moon className="w-4 h-4 text-[var(--adm-accent)]" />
            <span>Dark</span>
          </>
        )}
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label="Color theme"
      className={`inline-flex items-center p-1 rounded-[6px] bg-[var(--adm-surface-2)] border border-[var(--adm-border)] ${className}`}
    >
      <button
        type="button"
        onClick={() => setTheme("light")}
        aria-pressed={theme === "light"}
        title="Switch to Light mode"
        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[4px] text-xs font-medium transition-colors cursor-pointer ${
          theme === "light"
            ? "bg-[var(--adm-surface)] text-[var(--adm-text)] border border-[var(--adm-border-strong)]"
            : "text-[var(--adm-muted)] hover:text-[var(--adm-text)] border border-transparent"
        }`}
      >
        <Sun className={`w-3.5 h-3.5 ${theme === "light" ? "text-[var(--adm-accent)]" : ""}`} />
        <span className="hidden sm:inline">Light</span>
      </button>
      <button
        type="button"
        onClick={() => setTheme("dark")}
        aria-pressed={theme === "dark"}
        title="Switch to Dark mode"
        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[4px] text-xs font-medium transition-colors cursor-pointer ${
          theme === "dark"
            ? "bg-[var(--adm-surface)] text-[var(--adm-text)] border border-[var(--adm-border-strong)]"
            : "text-[var(--adm-muted)] hover:text-[var(--adm-text)] border border-transparent"
        }`}
      >
        <Moon className={`w-3.5 h-3.5 ${theme === "dark" ? "text-[var(--adm-accent)]" : ""}`} />
        <span className="hidden sm:inline">Dark</span>
      </button>
    </div>
  );
}
