"use client";

import { useEffect, useState } from "react";

const EXIT_START_MS = 1150;
const UNMOUNT_MS = 1520;

/**
 * Compact, text-free brand opening loader using the exact 6 rectangular bars
 * from Between You's icon mark (header-icon proportions: 5 #0033FC bars +
 * central #15A82B green bar), animated smoothly before revealing the page.
 */
export function BrandIntroLoader() {
  const [phase, setPhase] = useState<"active" | "exiting" | "done">("active");

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      const doneTimer = window.setTimeout(() => setPhase("done"), 180);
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
      className={`fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-white transition-all duration-350 ease-out ${
        isExiting
          ? "pointer-events-none scale-[1.01] opacity-0"
          : "opacity-100"
      }`}
    >
      {/* Exact 6-Bar Between You Icon Mark (no text, compact & sharp rectangular bars) */}
      <svg
        viewBox="0 0 488 376"
        aria-hidden="true"
        className="h-auto w-14 overflow-visible sm:w-16"
      >
        <rect
          x="4"
          y="4"
          width="322"
          height="43"
          fill="#0033FC"
          className="intro-bar-left"
          style={{ animationDelay: "0ms" }}
        />
        <rect
          x="143"
          y="69"
          width="342"
          height="43"
          fill="#0033FC"
          className="intro-bar-right"
          style={{ animationDelay: "70ms" }}
        />
        <rect
          x="4"
          y="134"
          width="322"
          height="43"
          fill="#0033FC"
          className="intro-bar-left"
          style={{ animationDelay: "140ms" }}
        />
        <rect
          x="104"
          y="199"
          width="381"
          height="43"
          fill="#15A82B"
          className="intro-green-bridge"
          style={{ animationDelay: "190ms" }}
        />
        <rect
          x="104"
          y="264"
          width="381"
          height="43"
          fill="#0033FC"
          className="intro-bar-right"
          style={{ animationDelay: "240ms" }}
        />
        <rect
          x="104"
          y="329"
          width="381"
          height="44"
          fill="#0033FC"
          className="intro-bar-left"
          style={{ animationDelay: "300ms" }}
        />
      </svg>
    </div>
  );
}
