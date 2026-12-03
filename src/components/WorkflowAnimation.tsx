"use client";

import { useEffect, useState } from "react";
import { Check, CheckCircle2, FileText, Network } from "lucide-react";

export interface WorkflowStepItem {
  number: string;
  title: string;
  description: string;
  detail?: string;
}

interface WorkflowAnimationProps {
  steps: WorkflowStepItem[];
  headingLevel?: "h2" | "h3";
}

const STEP_STAGE_TAGS = [
  "Share Scope",
  "Smart Match",
  "Bridge & Sync",
  "Handover",
];

function StageVisual({ index, active }: { index: number; active: boolean }) {
  if (index === 0) {
    return (
      <div
        aria-hidden="true"
        className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 transition-colors duration-300 ${
          active
            ? "border-[#15A82B]/30 bg-[#15A82B]/8 text-[#15A82B]"
            : "border-muted-blue-100 bg-muted-blue-50/70 text-muted-blue-700/75"
        }`}
      >
        <FileText className={`h-3.5 w-3.5 ${active ? "workflow-float-pulse" : ""}`} />
        <div className="flex flex-col gap-[2px]">
          <span
            className={`h-[2.5px] rounded-full transition-all duration-300 ${
              active ? "w-4 bg-[#15A82B]" : "w-3 bg-muted-blue-700/40"
            }`}
          />
          <span
            className={`h-[2.5px] rounded-full transition-all duration-300 ${
              active ? "w-2.5 bg-[#0033FC]" : "w-2 bg-muted-blue-700/30"
            }`}
          />
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div
        aria-hidden="true"
        className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 transition-colors duration-300 ${
          active
            ? "border-[#15A82B]/30 bg-[#15A82B]/8 text-[#15A82B]"
            : "border-muted-blue-100 bg-muted-blue-50/70 text-muted-blue-700/75"
        }`}
      >
        <Network className={`h-3.5 w-3.5 ${active ? "workflow-float-pulse" : ""}`} />
        <span className="flex items-center gap-1">
          <span
            className={`h-1.5 w-1.5 rounded-full transition-colors ${
              active ? "bg-[#0033FC]" : "bg-muted-blue-700/40"
            }`}
          />
          <span
            className={`h-[2px] transition-all duration-300 ${
              active ? "w-3 bg-[#15A82B]" : "w-2 bg-muted-blue-700/30"
            }`}
          />
          <span
            className={`h-1.5 w-1.5 rounded-full transition-colors ${
              active ? "bg-[#15A82B]" : "bg-muted-blue-700/40"
            }`}
          />
        </span>
      </div>
    );
  }

  if (index === 2) {
    return (
      <div
        aria-hidden="true"
        className={`flex items-center rounded-lg border px-2.5 py-1.5 transition-colors duration-300 ${
          active
            ? "border-[#15A82B]/30 bg-[#15A82B]/8"
            : "border-muted-blue-100 bg-muted-blue-50/70"
        }`}
      >
        {/* Mini 6-bar Between You alignment indicator */}
        <svg viewBox="0 0 488 376" className="h-4 w-5">
          <rect
            x="4"
            y="4"
            width="322"
            height="43"
            fill={active ? "#0033FC" : "#2548B8"}
            className={active ? "intro-bar-left" : undefined}
          />
          <rect
            x="143"
            y="69"
            width="342"
            height="43"
            fill={active ? "#0033FC" : "#2548B8"}
            className={active ? "intro-bar-right" : undefined}
          />
          <rect
            x="4"
            y="134"
            width="322"
            height="43"
            fill={active ? "#0033FC" : "#2548B8"}
            className={active ? "intro-bar-left" : undefined}
          />
          <rect
            x="104"
            y="199"
            width="381"
            height="43"
            fill="#15A82B"
            className={active ? "intro-green-bridge" : undefined}
          />
          <rect
            x="104"
            y="264"
            width="381"
            height="43"
            fill={active ? "#0033FC" : "#2548B8"}
            className={active ? "intro-bar-right" : undefined}
          />
          <rect
            x="104"
            y="329"
            width="381"
            height="44"
            fill={active ? "#0033FC" : "#2548B8"}
            className={active ? "intro-bar-left" : undefined}
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 transition-colors duration-300 ${
        active
          ? "border-[#15A82B]/35 bg-[#15A82B]/10 text-[#15A82B]"
          : "border-muted-blue-100 bg-muted-blue-50/70 text-muted-blue-700/75"
      }`}
    >
      <CheckCircle2 className={`h-3.5 w-3.5 ${active ? "workflow-float-pulse" : ""}`} />
      <span
        className={`text-[10px] font-bold tracking-wide ${
          active ? "text-[#15A82B]" : "text-muted-blue-700/70"
        }`}
      >
        Done
      </span>
    </div>
  );
}

/**
 * Interactive 4-stage workflow animation tailored to Between You's coordination flow.
 * Auto-advances through Requirement -> Matching -> Coordination -> Handover while
 * letting clients hover or click any step to inspect its stage directly.
 */
export function WorkflowAnimation({
  steps,
  headingLevel = "h2",
}: WorkflowAnimationProps) {
  const HeadingTag = headingLevel;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isManualPaused, setIsManualPaused] = useState(false);

  const isPaused = isHoverPaused || isManualPaused;

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % steps.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [isPaused, steps.length]);

  const handleSelect = (index: number) => {
    setActiveIndex(index);
    setIsManualPaused(true);
  };

  const progressPercent =
    steps.length > 1 ? (activeIndex / (steps.length - 1)) * 100 : 100;

  return (
    <div
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
      className="space-y-5 sm:space-y-6"
    >
      {/* Mobile / Tablet Compact Step Track (< lg) */}
      <div className="grid grid-cols-4 gap-1.5 lg:hidden">
        {steps.map((step, index) => {
          const isActive = index === activeIndex;
          const isCompleted = index < activeIndex;
          return (
            <button
              key={`mob-${step.number}`}
              type="button"
              onClick={() => handleSelect(index)}
              aria-label={`Highlight step ${step.number}: ${step.title}`}
              aria-pressed={isActive}
              className={`flex cursor-pointer flex-col items-center gap-1 rounded-xl border px-1.5 py-2 text-center transition-all duration-300 ${
                isActive
                  ? "border-[#15A82B]/55 bg-white shadow-xs ring-1 ring-[#15A82B]/20"
                  : isCompleted
                    ? "border-muted-blue-200 bg-muted-blue-50/70"
                    : "border-muted-blue-100 bg-white"
              }`}
            >
              <span
                className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${
                  isActive
                    ? "bg-[#15A82B] text-white"
                    : isCompleted
                      ? "bg-[#2548B8] text-white"
                      : "bg-muted-blue-50 text-navy-900"
                }`}
              >
                {isCompleted ? (
                  <Check className="h-2.5 w-2.5" aria-hidden="true" />
                ) : (
                  step.number
                )}
              </span>
              <span
                className={`w-full truncate text-[10px] font-semibold ${
                  isActive ? "text-[#15A82B]" : "text-ink-700"
                }`}
              >
                {STEP_STAGE_TAGS[index] ?? step.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Desktop Connected Pipeline Header */}
      <div className="hidden lg:block px-8">
        <div className="relative flex items-center justify-between">
          {/* Base Track */}
          <div
            aria-hidden="true"
            className="absolute inset-x-4 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-muted-blue-100"
          >
            {/* Active Gradient Fill */}
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0033FC] via-[#2548B8] to-[#15A82B] transition-all duration-700 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
            {/* Flowing connection pulse */}
            {!isPaused && (
              <div className="workflow-signal-glide absolute inset-y-0 left-0 w-1/4 rounded-full bg-gradient-to-r from-transparent via-white/90 to-transparent" />
            )}
          </div>

          {steps.map((step, index) => {
            const isActive = index === activeIndex;
            const isCompleted = index < activeIndex;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => handleSelect(index)}
                aria-label={`Highlight step ${step.number}: ${step.title}`}
                aria-pressed={isActive}
                className="relative z-10 flex cursor-pointer items-center gap-2 rounded-full border bg-white px-3 py-1.5 text-xs font-semibold shadow-xs transition-all duration-300"
                style={{
                  borderColor: isActive
                    ? "#15A82B"
                    : isCompleted
                      ? "#2548B8"
                      : "#DBE3F7",
                }}
              >
                <span
                  className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold transition-colors duration-300 ${
                    isActive
                      ? "bg-[#15A82B] text-white"
                      : isCompleted
                        ? "bg-[#2548B8] text-white"
                        : "bg-muted-blue-50 text-navy-900"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    step.number
                  )}
                </span>
                <span
                  className={`transition-colors duration-300 ${
                    isActive
                      ? "text-[#15A82B]"
                      : isCompleted
                        ? "text-navy-900"
                        : "text-ink-700"
                  }`}
                >
                  {STEP_STAGE_TAGS[index] ?? step.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4-Step Animated Cards Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => {
          const isActive = index === activeIndex;
          const isCompleted = index < activeIndex;

          return (
            <div
              key={step.number}
              onClick={() => handleSelect(index)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleSelect(index);
                }
              }}
              role="button"
              tabIndex={0}
              aria-pressed={isActive}
              className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border bg-white p-6 text-left transition-all duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900 ${
                isActive
                  ? "-translate-y-1.5 border-[#15A82B]/45 ring-2 ring-[#15A82B]/15 shadow-[0_22px_48px_-16px_rgba(21,168,43,0.22)]"
                  : isCompleted
                    ? "border-muted-blue-200 shadow-[0_12px_34px_-14px_rgba(0,35,165,0.14)]"
                    : "border-muted-blue-100 shadow-[0_12px_34px_-14px_rgba(0,35,165,0.10)] hover:-translate-y-0.5 hover:border-muted-blue-200"
              }`}
            >
              {/* Card Header: Number Badge + Custom Stage Mini-Visual */}
              <div className="flex items-center justify-between gap-2">
                <div className="relative flex items-center">
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 animate-ping rounded-lg bg-[#15A82B]/30 motion-reduce:hidden"
                    />
                  )}
                  <span
                    className={`relative inline-flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold shadow-xs transition-all duration-300 ${
                      isActive
                        ? "bg-[#15A82B] text-white scale-105"
                        : isCompleted
                          ? "bg-muted-blue-700 text-white"
                          : "bg-muted-blue-50 text-navy-900 border border-muted-blue-200"
                    }`}
                  >
                    {step.number}
                  </span>
                </div>

                <StageVisual index={index} active={isActive} />
              </div>

              <HeadingTag
                className={`mt-5 text-lg font-bold transition-colors duration-300 ${
                  isActive ? "text-[#13245E]" : "text-ink-900"
                }`}
              >
                {step.title}
              </HeadingTag>

              <p className="mt-2 text-sm font-medium text-ink-900/85">
                {step.description}
              </p>

              {step.detail && (
                <p className="mt-3 text-xs leading-relaxed text-ink-700">
                  {step.detail}
                </p>
              )}

              {/* Bottom Animated Progress Indicator */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[3px] bg-muted-blue-50"
              >
                {isActive && !isPaused ? (
                  <div
                    key={`progress-${activeIndex}`}
                    className="workflow-step-fill h-full bg-gradient-to-r from-[#0033FC] to-[#15A82B]"
                  />
                ) : (
                  <div
                    className={`h-full transition-all duration-300 ${
                      isActive
                        ? "w-full bg-[#15A82B]"
                        : isCompleted
                          ? "w-full bg-[#2548B8]"
                          : "w-0 bg-transparent"
                    }`}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
