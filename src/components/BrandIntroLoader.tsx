"use client";

import { useEffect, useState } from "react";

const EXIT_START_MS = 780;
const UNMOUNT_MS = 1220;

/**
 * Minimal Obsidian opening loader using the new custom 6-bar alignment mark
 * (#DCE4EE bars + #34D399 Signal Emerald bridge bar) — zero white flash.
 */
export function BrandIntroLoader() {
  const [phase, setPhase] = useState<"active" | "exiting" | "done">("active");

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      const doneTimer = window.setTimeout(() => setPhase("done"), 150);
      return () => window.clearTimeout(doneTimer);
    }

    const exitTimer = window.setTimeout(() => setPhase("exiting"), EXIT_START_MS);
    const doneTimer = window.setTimeout(() => setPhase("done"), UNMOUNT_MS);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  const isExiting = phase === "exiting";

  return (
    <div
      role="status"
      aria-label="Loading Between You"
      onClick={() => setPhase("exiting")}
      className={`fixed inset-0 z-50 flex cursor-pointer items-center justify-center border-b border-white/10 bg-[#0D1117] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isExiting
          ? "pointer-events-none -translate-y-full"
          : "translate-y-0"
      }`}
    >
      {/* New Custom 6-Bar Minimal Mark (matches BrandLogo.tsx) */}
      <svg
        viewBox="0 0 40 30"
        aria-hidden="true"
        className="h-auto w-14 overflow-visible sm:w-16"
      >
        <rect
          x="0"
          y="0"
          width="24"
          height="3"
          fill="#DCE4EE"
          className="intro-bar-left"
          style={{ animationDelay: "0ms" }}
        />
        <rect
          x="12"
          y="5.4"
          width="28"
          height="3"
          fill="#DCE4EE"
          fillOpacity="0.82"
          className="intro-bar-right"
          style={{ animationDelay: "70ms" }}
        />
        <rect
          x="0"
          y="10.8"
          width="24"
          height="3"
          fill="#DCE4EE"
          fillOpacity="0.65"
          className="intro-bar-left"
          style={{ animationDelay: "140ms" }}
        />
        <rect
          x="8"
          y="16.2"
          width="32"
          height="3"
          fill="#34D399"
          className="intro-green-bridge"
          style={{ animationDelay: "190ms" }}
        />
        <rect
          x="8"
          y="21.6"
          width="32"
          height="3"
          fill="#DCE4EE"
          fillOpacity="0.72"
          className="intro-bar-right"
          style={{ animationDelay: "240ms" }}
        />
        <rect
          x="8"
          y="27"
          width="32"
          height="3"
          fill="#DCE4EE"
          fillOpacity="0.45"
          className="intro-bar-left"
          style={{ animationDelay: "300ms" }}
        />
      </svg>
    </div>
  );
}
