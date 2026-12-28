"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  FileText,
  Network,
  CheckCircle2,
} from "lucide-react";
import { scrollToAccordionItem } from "@/lib/accordionScroll";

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

function StageIcon({ index, active }: { index: number; active: boolean }) {
  if (index === 0) {
    return (
      <FileText
        aria-hidden="true"
        className={`h-4 w-4 transition-colors duration-300 ${
          active ? "text-[#0D9F6E]" : "text-ink-700/60"
        }`}
      />
    );
  }

  if (index === 1) {
    return (
      <Network
        aria-hidden="true"
        className={`h-4 w-4 transition-colors duration-300 ${
          active ? "text-[#0D9F6E]" : "text-ink-700/60"
        }`}
      />
    );
  }

  if (index === 2) {
    return (
      <svg
        viewBox="0 0 40 30"
        aria-hidden="true"
        className="h-4 w-5"
        fill="none"
      >
        <rect
          x="0"
          y="0"
          width="24"
          height="3"
          fill={active ? "#0D1117" : "#475569"}
          className={active ? "intro-bar-left" : undefined}
        />
        <rect
          x="12"
          y="5.4"
          width="28"
          height="3"
          fill={active ? "#0D1117" : "#475569"}
          className={active ? "intro-bar-right" : undefined}
        />
        <rect
          x="0"
          y="10.8"
          width="24"
          height="3"
          fill={active ? "#0D1117" : "#475569"}
          className={active ? "intro-bar-left" : undefined}
        />
        <rect
          x="8"
          y="16.2"
          width="32"
          height="3"
          fill="#0D9F6E"
          className={active ? "intro-green-bridge" : undefined}
        />
        <rect
          x="8"
          y="21.6"
          width="32"
          height="3"
          fill={active ? "#0D1117" : "#475569"}
          className={active ? "intro-bar-right" : undefined}
        />
        <rect
          x="8"
          y="27"
          width="32"
          height="3"
          fill={active ? "#0D1117" : "#475569"}
          className={active ? "intro-bar-left" : undefined}
        />
      </svg>
    );
  }

  return (
    <CheckCircle2
      aria-hidden="true"
      className={`h-4 w-4 transition-colors duration-300 ${
        active ? "text-[#0D9F6E]" : "text-ink-700/60"
      }`}
    />
  );
}

/**
 * Architectural 4-stage workflow overview for the homepage.
 * Styled to match the Obsidian (#0D1117), Cool Slate Mist (#D6DDE6/#E1E7EF),
 * and Signal Emerald (#0D9F6E/#34D399) design language while keeping
 * subtitles clean, direct, and easy to read.
 */
export function WorkflowAnimation({
  steps,
  headingLevel = "h2",
}: WorkflowAnimationProps) {
  const HeadingTag = headingLevel;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isManualPaused, setIsManualPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mobileItemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileContentRefs = useRef<(HTMLDivElement | null)[]>([]);

  const isPaused = isHoverPaused || isManualPaused || !isInView;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % steps.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [isPaused, steps.length]);

  const handleSelect = (index: number) => {
    setActiveIndex(index);
    setIsManualPaused(true);
  };

  const handleMobileSelect = (index: number) => {
    const prevOpen = activeIndex;
    scrollToAccordionItem(
      mobileItemRefs.current[index],
      prevOpen,
      index,
      (i) => mobileContentRefs.current[i]
    );
    setActiveIndex(index);
    setIsManualPaused(true);
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
      className="border border-ink-900/15 bg-[#E1E7EF]"
    >
      {/* Mobile / Tablet Inline Accordion (< lg): tap a step to expand directly below */}
      <div className="divide-y divide-ink-900/12 lg:hidden">
        {steps.map((step, index) => {
          const isActive = index === activeIndex;
          const isCompleted = index < activeIndex;

          return (
            <div
              key={`mob-acc-${step.number}`}
              ref={(el) => {
                mobileItemRefs.current[index] = el;
              }}
              className={`scroll-mt-24 relative transition-colors ${
                isActive ? "bg-[#D6DDE6]/85" : "bg-[#E1E7EF]"
              }`}
            >
              {/* Left emerald active indicator */}
              <span
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 w-[3px] transition-colors ${
                  isActive
                    ? "bg-[#0D9F6E]"
                    : isCompleted
                      ? "bg-[#0D1117]/30"
                      : "bg-transparent"
                }`}
              />

              <button
                type="button"
                aria-expanded={isActive}
                onClick={() => handleMobileSelect(index)}
                className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-4 text-left sm:px-5"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center text-xs font-semibold tabular-nums transition-colors ${
                      isActive
                        ? "bg-[#0D1117] text-[#34D399]"
                        : isCompleted
                          ? "bg-[#0D9F6E] text-white"
                          : "border border-ink-900/20 text-ink-900"
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      step.number
                    )}
                  </span>

                  <div className="min-w-0">
                    <p
                      className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${
                        isActive ? "text-[#0D9F6E]" : "text-ink-700/70"
                      }`}
                    >
                      {STEP_STAGE_TAGS[index] ?? `Step ${step.number}`}
                    </p>
                    <HeadingTag className="mt-0.5 truncate text-base font-semibold tracking-[-0.02em] text-ink-900">
                      {step.title}
                    </HeadingTag>
                  </div>
                </div>

                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                    isActive ? "rotate-180 text-[#0D9F6E]" : "text-ink-700/50"
                  }`}
                />
              </button>

              <div
                ref={(el) => {
                  mobileContentRefs.current[index] = el;
                }}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  isActive
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-4 pb-5 pl-[66px] pt-0 sm:px-5 sm:pl-[70px]">
                    <p className="text-sm leading-relaxed text-ink-700">
                      {step.description}
                    </p>
                    {step.detail && (
                      <p className="mt-2 text-xs leading-relaxed text-ink-700/85">
                        {step.detail}
                      </p>
                    )}

                    <div
                      aria-hidden="true"
                      className="mt-4 h-[2px] w-full overflow-hidden bg-ink-900/10"
                    >
                      {isActive && !isPaused ? (
                        <div
                          key={`mob-progress-${activeIndex}`}
                          className="workflow-step-fill h-full bg-[#0D9F6E]"
                        />
                      ) : (
                        <div className="h-full w-full bg-[#0D9F6E]" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop View (lg+): Obsidian Stage Index Strip + 4-Column Hairline Grid */}
      <div className="hidden lg:block">
        {/* Top Obsidian Stage Index Strip */}
        <div className="grid grid-cols-4 border-b border-white/10 bg-[#0D1117]">
          {steps.map((step, index) => {
            const isActive = index === activeIndex;
            const isCompleted = index < activeIndex;
            return (
              <button
                key={`tab-${step.number}`}
                type="button"
                onClick={() => handleSelect(index)}
                aria-label={`Highlight step ${step.number}: ${step.title}`}
                aria-pressed={isActive}
                className={`relative flex cursor-pointer items-center justify-between gap-2 border-r border-white/10 px-5 py-3.5 text-left transition-colors last:border-r-0 ${
                  isActive
                    ? "bg-[#151C26] text-white"
                    : "text-[#D6DDE6]/65 hover:bg-[#151C26]/55 hover:text-white"
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`inline-flex h-5 w-5 shrink-0 items-center justify-center text-[10px] font-semibold tabular-nums transition-colors ${
                      isActive
                        ? "bg-[#34D399] text-[#0D1117]"
                        : isCompleted
                          ? "border border-[#34D399]/45 bg-[#0D9F6E]/15 text-[#34D399]"
                          : "border border-white/15 text-[#D6DDE6]/65"
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      step.number
                    )}
                  </span>
                  <span className="truncate text-[11px] font-semibold uppercase tracking-[0.12em]">
                    {STEP_STAGE_TAGS[index] ?? step.title}
                  </span>
                </span>

                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] overflow-hidden bg-white/10"
                  >
                    {!isPaused ? (
                      <span
                        key={`tab-progress-${activeIndex}`}
                        className="workflow-step-fill block h-full bg-[#34D399]"
                      />
                    ) : (
                      <span className="block h-full w-full bg-[#34D399]" />
                    )}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* 4-Column Hairline Step Grid with Normal Direct Subtitles */}
        <div className="grid grid-cols-4 divide-x divide-ink-900/12">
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
                className={`group relative flex min-h-[250px] cursor-pointer flex-col justify-between p-7 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0D9F6E] ${
                  isActive
                    ? "bg-[#D6DDE6]/80"
                    : "bg-[#E1E7EF] hover:bg-[#D6DDE6]/45"
                }`}
              >
                {/* Top active accent hairline */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[2px] transition-colors duration-300 ${
                    isActive
                      ? "bg-[#0D9F6E]"
                      : isCompleted
                        ? "bg-[#0D1117]/25"
                        : "bg-transparent"
                  }`}
                />

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center text-xs font-semibold tabular-nums transition-colors duration-300 ${
                        isActive
                          ? "bg-[#0D1117] text-[#34D399]"
                          : isCompleted
                            ? "bg-[#0D9F6E] text-white"
                            : "border border-ink-900/20 bg-transparent text-ink-900"
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        step.number
                      )}
                    </span>

                    <StageIcon index={index} active={isActive} />
                  </div>

                  <HeadingTag
                    className={`mt-6 text-lg font-semibold tracking-[-0.02em] transition-colors duration-300 ${
                      isActive ? "text-[#0D1117]" : "text-ink-900"
                    }`}
                  >
                    {step.title}
                  </HeadingTag>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink-700">
                    {step.description}
                  </p>

                  {step.detail && (
                    <p className="mt-2.5 text-xs leading-relaxed text-ink-700/85">
                      {step.detail}
                    </p>
                  )}
                </div>

                {/* Subtle bottom progress line */}
                <div
                  aria-hidden="true"
                  className="mt-6 h-[1px] w-full bg-ink-900/10"
                >
                  {isActive && !isPaused ? (
                    <div
                      key={`card-progress-${activeIndex}`}
                      className="workflow-step-fill h-full bg-[#0D9F6E]"
                    />
                  ) : (
                    <div
                      className={`h-full transition-all duration-300 ${
                        isActive
                          ? "w-full bg-[#0D9F6E]"
                          : isCompleted
                            ? "w-full bg-[#0D1117]/30"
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
    </div>
  );
}
