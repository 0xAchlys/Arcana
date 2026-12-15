"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useSyncExternalStore } from "react";
import { MotionConfig } from "motion/react";
import { SmoothScroll } from "@/components/animation/SmoothScroll";
import { PageTransition } from "@/components/animation/PageTransition";

export type ThemeMode = "dark" | "light" | "system";
export type ResolvedTheme = "dark" | "light";

const THEME_CHANGE_EVENT = "arcana:theme-change";

function subscribeToThemeMode(onChange: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", onChange);
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(THEME_CHANGE_EVENT, onChange);
  };
}

function getThemeModeSnapshot(): ThemeMode {
  if (typeof window === "undefined") return "dark";
  try {
    const saved = window.localStorage.getItem("theme");
    return saved === "light" || saved === "dark" || saved === "system" ? saved : "dark";
  } catch {
    return "system";
  }
}

function subscribeToSystemColorScheme(onChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const mediaQuery = window.matchMedia("(prefers-color-scheme: light)");
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getPrefersLightSnapshot() {
  return typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: light)").matches;
}

interface UIContextType {
  commandPaletteOpen: boolean;
  openCommandPalette: () => void;
  closeCommandPalette: () => void;
  toggleCommandPalette: () => void;
  theme: ThemeMode;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: ThemeMode) => void;
  cycleTheme: () => void;
}

const UIContext = createContext<UIContextType | null>(null);

const DEFAULT_UI_CONTEXT: UIContextType = {
  commandPaletteOpen: false,
  openCommandPalette: () => { },
  closeCommandPalette: () => { },
  toggleCommandPalette: () => { },
  theme: "dark",
  resolvedTheme: "dark",
  setTheme: () => { },
  cycleTheme: () => { },
};

export function useUI(): UIContextType {
  const context = useContext(UIContext);
  return context || DEFAULT_UI_CONTEXT;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const theme = useSyncExternalStore(
    subscribeToThemeMode,
    getThemeModeSnapshot,
    () => "dark" as const
  );
  const prefersLight = useSyncExternalStore(
    subscribeToSystemColorScheme,
    getPrefersLightSnapshot,
    () => false
  );
  const resolvedTheme: ResolvedTheme = theme === "system"
    ? prefersLight ? "light" : "dark"
    : theme;

  const applyTheme = useCallback((mode: ThemeMode) => {
    if (typeof window === "undefined") return;

    const resolved: ResolvedTheme =
      mode === "system"
        ? window.matchMedia("(prefers-color-scheme: light)").matches
          ? "light"
          : "dark"
        : mode;

    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(resolved);
    root.setAttribute("data-theme", resolved);
    root.setAttribute("data-mode", mode);
  }, []);

  useEffect(() => {
    applyTheme(theme);
  }, [theme, resolvedTheme, applyTheme]);

  const setTheme = useCallback(
    (newTheme: ThemeMode) => {
      try {
        localStorage.setItem("theme", newTheme);
      } catch {
        // ignore
      }
      window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
      applyTheme(newTheme);
    },
    [applyTheme]
  );

  const cycleTheme = useCallback(() => {
    const nextTheme: ThemeMode =
      theme === "dark" ? "light" : theme === "light" ? "system" : "dark";
    setTheme(nextTheme);
  }, [theme, setTheme]);

  const openCommandPalette = useCallback(() => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("focus-topbar-search"));
    }
  }, []);
  const closeCommandPalette = useCallback(() => setCommandPaletteOpen(false), []);
  const toggleCommandPalette = useCallback(() => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("focus-topbar-search"));
    }
  }, []);

  return (
    <UIContext.Provider
      value={{
        commandPaletteOpen,
        openCommandPalette,
        closeCommandPalette,
        toggleCommandPalette,
        theme,
        resolvedTheme,
        setTheme,
        cycleTheme,
      }}
    >
      <MotionConfig reducedMotion="user">
        <SmoothScroll />
        <PageTransition>{children}</PageTransition>
      </MotionConfig>
    </UIContext.Provider>
  );
}
