"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { MotionConfig } from "motion/react";
import { SmoothScroll } from "@/components/animation/SmoothScroll";
import { PageTransition } from "@/components/animation/PageTransition";

export type ThemeMode = "dark" | "light" | "system";
export type ResolvedTheme = "dark" | "light";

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
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>("dark");

  const applyTheme = useCallback((mode: ThemeMode) => {
    if (typeof window === "undefined") return;

    const resolved: ResolvedTheme =
      mode === "system"
        ? window.matchMedia("(prefers-color-scheme: light)").matches
          ? "light"
          : "dark"
        : mode;

    setResolvedTheme(resolved);
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(resolved);
    root.setAttribute("data-theme", resolved);
    root.setAttribute("data-mode", mode);
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme") as ThemeMode | null;
      const initialTheme: ThemeMode =
        saved === "light" || saved === "dark" || saved === "system" ? saved : "dark";
      setThemeState(initialTheme);
      applyTheme(initialTheme);
    } catch {
      applyTheme("system");
    }
  }, [applyTheme]);

  useEffect(() => {
    if (theme !== "system") return;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: light)");
    const handleChange = () => applyTheme("system");
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [theme, applyTheme]);

  const setTheme = useCallback(
    (newTheme: ThemeMode) => {
      setThemeState(newTheme);
      try {
        localStorage.setItem("theme", newTheme);
      } catch {
        // ignore
      }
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
