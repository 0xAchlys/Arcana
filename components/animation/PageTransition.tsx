"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export interface PageTransitionProps {
  children: React.ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const prevPathRef = useRef<string | null>(null);
  const [sweeping, setSweeping] = useState(false);

  useEffect(() => {
    if (prevPathRef.current === null) {
      prevPathRef.current = pathname;
      return;
    }
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      const startFrame = requestAnimationFrame(() => setSweeping(true));
      const timer = setTimeout(() => setSweeping(false), 400);
      return () => {
        cancelAnimationFrame(startFrame);
        clearTimeout(timer);
      };
    }
  }, [pathname]);

  return (
    <>
      {sweeping && (
        <div
          aria-hidden="true"
          className="fixed top-14 left-0 right-0 z-50 h-[2px] bg-accent animate-route-sweep pointer-events-none"
        />
      )}
      <div key={pathname} className="w-full animate-page-reveal">
        {children}
      </div>
    </>
  );
}
