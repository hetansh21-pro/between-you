"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Wraps route page content in RootLayout so Next.js soft navigations trigger:
 * 1) A top royal-blue -> emerald-green "connection bridge" sweep bar.
 * 2) A subtle alignment fade/glide entrance for the newly navigated page.
 * Skips initial mount so SSR HTML paints immediately behind BrandIntroLoader.
 */
export function PageTransitionShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isFirstRender = useRef(true);
  const [transitionId, setTransitionId] = useState(0);
  const [showSweep, setShowSweep] = useState(false);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const startTimer = window.setTimeout(() => {
      setTransitionId((prev) => prev + 1);
      setShowSweep(true);
    }, 0);

    const endTimer = window.setTimeout(() => {
      setShowSweep(false);
    }, 660);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(endTimer);
    };
  }, [pathname]);

  return (
    <>
      {showSweep && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] overflow-hidden"
        >
          <div
            key={`sweep-${transitionId}`}
            className="route-bridge-sweep h-full w-full bg-gradient-to-r from-[#0033FC] via-[#15A82B] to-[#2548B8] shadow-[0_0_12px_rgba(21,168,43,0.45)]"
          />
        </div>
      )}

      <div
        key={transitionId > 0 ? `route-${transitionId}` : "initial"}
        className={transitionId > 0 ? "route-content-align" : undefined}
      >
        {children}
      </div>
    </>
  );
}
