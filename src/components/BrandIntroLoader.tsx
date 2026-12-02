"use client";

import { useEffect, useState } from "react";

const EXIT_START_MS = 1050;
const UNMOUNT_MS = 1480;

/**
 * Full-screen brand opening splash rendered above SSR markup on initial site load.
 * Animates the Between You 6-bar mark: staggered royal-blue bars aligning around
 * the central emerald-green connection bridge, before dissolving smoothly away.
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
      className={`fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-white/98 backdrop-blur-xs transition-all duration-400 ease-out ${
        isExiting
          ? "pointer-events-none scale-[1.015] opacity-0"
          : "opacity-100"
      }`}
    >
      {/* Subtle architectural background glow matching brand navy & emerald */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2548B8]/6 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 h-48 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#15A82B]/8 blur-2xl" />
      </div>

      <div className="relative flex flex-col items-center px-6 text-center">
        {/* Animated 6-Bar Connection Logo Mark */}
        <div
          aria-hidden="true"
          className="flex flex-col items-center gap-[6px] py-2"
        >
          {/* Upper unaligned bars (slide into harmony) */}
          <span
            className="intro-bar-left h-[7px] w-16 rounded-full bg-[#0033FC]"
            style={{ animationDelay: "40ms" }}
          />
          <span
            className="intro-bar-right h-[7px] w-20 rounded-full bg-[#2548B8]"
            style={{ animationDelay: "120ms" }}
          />
          {/* Core emerald-green connection bar */}
          <span className="intro-green-bridge my-0.5 h-[8px] w-24 rounded-full bg-[#15A82B]" />
          {/* Lower bars aligning into formation */}
          <span
            className="intro-bar-left h-[7px] w-20 rounded-full bg-[#2548B8]"
            style={{ animationDelay: "160ms" }}
          />
          <span
            className="intro-bar-right h-[7px] w-16 rounded-full bg-[#0033FC]"
            style={{ animationDelay: "220ms" }}
          />
          <span
            className="intro-bar-left h-[6px] w-11 rounded-full bg-[#13245E]/80"
            style={{ animationDelay: "280ms" }}
          />
        </div>

        {/* Brand Wordmark & Theme Meaning */}
        <div className="intro-wordmark-up mt-6">
          <p className="text-xl font-extrabold tracking-[0.14em] text-[#0A0C10] sm:text-2xl">
            BETWEEN YOU
          </p>
          <p className="mt-2 text-xs font-medium tracking-wide text-[#4B5563]">
            Aligning every moving part into one seamless connection
          </p>
        </div>
      </div>
    </div>
  );
}
