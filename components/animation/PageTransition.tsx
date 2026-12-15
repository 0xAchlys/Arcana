"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";

export interface PageTransitionProps {
  children: React.ReactNode;
}

type CurtainPhase = "idle" | "closing" | "hold" | "opening";

const CLOSE_SPRING = {
  type: "spring" as const,
  stiffness: 340,
  damping: 34,
  mass: 0.9,
  restDelta: 0.5,
  restSpeed: 2,
};

const OPEN_SPRING = {
  type: "spring" as const,
  stiffness: 260,
  damping: 28,
  mass: 0.9,
  restDelta: 0.5,
  restSpeed: 2,
};

const HOLD_MS = 80;
const LOGO_SIZE = 160;
const BASE_PATH = process.env.NODE_ENV === "production" ? "/Arcana" : "";

function stripBasePath(pathname: string): string {
  if (BASE_PATH && pathname.startsWith(BASE_PATH)) {
    const stripped = pathname.slice(BASE_PATH.length);
    return stripped || "/";
  }
  return pathname || "/";
}

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [phase, setPhase] = useState<CurtainPhase>("idle");
  const prevPathRef = useRef<string>(pathname);
  const pendingHrefRef = useRef<string | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  };

  // Intercept internal link clicks to close curtains before swapping routes
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:")
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;

      const nextPath = stripBasePath(url.pathname);
      if (nextPath.startsWith("/keystatic") || nextPath.startsWith("/api")) return;
      if (nextPath === pathname && !url.search) return;

      e.preventDefault();
      if (pendingHrefRef.current) return;

      clearTimers();
      pendingHrefRef.current = `${nextPath}${url.search}${url.hash}`;
      document.documentElement.dataset.arcanaTransition = "true";
      setPhase("closing");
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimers();
    };
  }, [pathname]);

  // Open curtains once the new route mounts
  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      clearTimers();
      pendingHrefRef.current = null;
      delete document.documentElement.dataset.arcanaTransition;
      const raf = requestAnimationFrame(() => {
        setPhase("idle");
        window.dispatchEvent(new CustomEvent("arcana:page-visible"));
      });
      return () => cancelAnimationFrame(raf);
    }

    clearTimers();
    pendingHrefRef.current = null;
    document.documentElement.dataset.arcanaTransition = "true";
    window.dispatchEvent(new CustomEvent("arcana:scroll-top"));
    const raf = requestAnimationFrame(() => setPhase("opening"));
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  const handleCurtainComplete = () => {
    if (phase === "closing") {
      setPhase("hold");
      holdTimerRef.current = window.setTimeout(() => {
        const nextHref = pendingHrefRef.current;
        if (!nextHref) {
          setPhase("opening");
          return;
        }
        window.dispatchEvent(new CustomEvent("arcana:scroll-top"));
        router.push(nextHref);

        // Safety fallback in case pathname does not change
        fallbackTimerRef.current = window.setTimeout(() => {
          if (pendingHrefRef.current) {
            pendingHrefRef.current = null;
            setPhase("opening");
          }
        }, 650);
      }, HOLD_MS);
    } else if (phase === "opening") {
      delete document.documentElement.dataset.arcanaTransition;
      setPhase("idle");
      window.dispatchEvent(new CustomEvent("arcana:page-visible"));
    }
  };

  const isClosed = phase === "closing" || phase === "hold";
  const showCurtains = phase !== "idle";

  return (
    <>
      {showCurtains && (
        <div
          aria-hidden="true"
          data-page-transition-overlay
          className="fixed inset-0 z-50 pointer-events-none flex overflow-hidden"
        >
          <motion.div
            key="curtain-left"
            initial={{ x: phase === "opening" ? "0%" : "-100%" }}
            animate={{ x: isClosed ? "0%" : "-100%" }}
            transition={isClosed ? CLOSE_SPRING : OPEN_SPRING}
            onAnimationComplete={handleCurtainComplete}
            className="relative w-1/2 h-full overflow-hidden bg-surface will-change-transform"
          >
            <div
              className="absolute left-full top-1/2 z-10 h-40 w-40 -translate-x-1/2 -translate-y-1/2"
              style={{ clipPath: "inset(0 50% 0 0)" }}
            >
              <img
                src={`${BASE_PATH}/logo.png`}
                alt=""
                width={LOGO_SIZE}
                height={LOGO_SIZE}
                className="hidden dark:block h-40 w-40 object-contain"
              />
              <img
                src={`${BASE_PATH}/logo-light.png`}
                alt=""
                width={LOGO_SIZE}
                height={LOGO_SIZE}
                className="block dark:hidden h-40 w-40 object-contain"
              />
            </div>
          </motion.div>

          <motion.div
            key="curtain-right"
            initial={{ x: phase === "opening" ? "0%" : "100%" }}
            animate={{ x: isClosed ? "0%" : "100%" }}
            transition={isClosed ? CLOSE_SPRING : OPEN_SPRING}
            className="relative w-1/2 h-full overflow-hidden bg-surface will-change-transform"
          >
            <div
              className="absolute left-0 top-1/2 z-10 h-40 w-40 -translate-x-1/2 -translate-y-1/2"
              style={{ clipPath: "inset(0 0 0 50%)" }}
            >
              <img
                src={`${BASE_PATH}/logo.png`}
                alt=""
                width={LOGO_SIZE}
                height={LOGO_SIZE}
                className="hidden dark:block h-40 w-40 object-contain"
              />
              <img
                src={`${BASE_PATH}/logo-light.png`}
                alt=""
                width={LOGO_SIZE}
                height={LOGO_SIZE}
                className="block dark:hidden h-40 w-40 object-contain"
              />
            </div>
          </motion.div>
        </div>
      )}

      <div className="w-full">{children}</div>
    </>
  );
}
