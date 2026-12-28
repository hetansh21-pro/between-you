"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Pause,
  Play,
} from "lucide-react";
import type { WorkflowStepItem } from "@/components/WorkflowAnimation";
import { scrollToAccordionItem } from "@/lib/accordionScroll";

interface DetailedStageMeta {
  shortLabel: string;
  phase: string;
  youShare: string;
  weDo: string;
  outcome: string;
}

const STAGE_DETAILS: DetailedStageMeta[] = [
  {
    shortLabel: "Intake",
    phase: "Requirement Intake",
    youShare:
      "Managed Delivery: scope, budget, timeline & deliverables. Network Access: category & matching preferences.",
    weDo: "Structure your brief around Managed Project Delivery or Professional Network Access.",
    outcome:
      "One clear project scope or partner matching brief through a single contact.",
  },
  {
    shortLabel: "Evaluate",
    phase: "Evaluation & Screening",
    youShare: "Preferences on scale, timeline, or direct vs. managed execution.",
    weDo: "Evaluate providers on experience, portfolio, capabilities, location, and suitability.",
    outcome:
      "Curated professionals selected for Managed Delivery or screened for Network Access.",
  },
  {
    shortLabel: "Coordinate",
    phase: "Execution or Connection",
    youShare:
      "Managed Project Delivery (primary) or Professional Network Access (secondary).",
    weDo: "Managed Delivery: milestones, quality checks & central updates. Network Access: structured introductions.",
    outcome:
      "Smooth progress—fully handled by our team or handed to you under clear referral terms.",
  },
  {
    shortLabel: "Deliver",
    phase: "Delivery & Handover",
    youShare:
      "Feedback during milestone reviews and final handover confirmation.",
    weDo: "Oversee final delivery checks and provide post-delivery assistance options.",
    outcome:
      "Work completed cleanly—with upgradeable support ready for your next need.",
  },
];

function StageSchematic({ stageIndex }: { stageIndex: number }) {
  if (stageIndex === 0) {
    return (
      <div className="border border-ink-900/12 bg-[#D6DDE6]/65">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-900/10 px-4 py-2.5 sm:px-5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-900">
            Single Intake Channel · B2B &amp; B2C
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0D9F6E]">
            1 Point of Contact
          </span>
        </div>
        <div className="grid grid-cols-2 divide-x divide-y divide-ink-900/10 sm:grid-cols-4 sm:divide-y-0">
          {[
            { num: "A", label: "Scope Brief" },
            { num: "B", label: "Budget Band" },
            { num: "C", label: "City / Region" },
            { num: "D", label: "Timeline" },
          ].map((item, idx) => (
            <div
              key={item.label}
              style={{ animationDelay: `${idx * 70}ms` }}
              className="route-content-align flex items-center gap-2.5 px-4 py-3.5"
            >
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center bg-[#0D1117] text-[10px] font-semibold text-[#34D399]">
                {item.num}
              </span>
              <span className="truncate text-xs font-medium text-ink-900">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (stageIndex === 1) {
    return (
      <div className="border border-ink-900/12 bg-[#D6DDE6]/65">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-900/10 px-4 py-2.5 sm:px-5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-900">
            Capability · Location · Budget Screening
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-700">
            Filtered Match
          </span>
        </div>
        <div className="grid grid-cols-1 divide-y divide-ink-900/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            { label: "Capability Check", sub: "Domain & portfolio fit", delay: 0 },
            {
              label: "Regional Coverage",
              sub: "Online India · Local by availability",
              delay: 90,
            },
            {
              label: "Commercial Fit",
              sub: "Budget & timeline alignment",
              delay: 180,
            },
          ].map((node) => (
            <div
              key={node.label}
              style={{ animationDelay: `${node.delay}ms` }}
              className="route-content-align px-4 py-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-ink-900">
                  {node.label}
                </span>
                <span className="h-1.5 w-1.5 shrink-0 bg-[#0D9F6E]" />
              </div>
              <p className="mt-1 text-[11px] leading-snug text-ink-700">
                {node.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (stageIndex === 2) {
    return (
      <div className="border border-ink-900/12 bg-[#D6DDE6]/65">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-900/10 px-4 py-2.5 sm:px-5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-900">
            Between You Alignment Bridge
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0D9F6E]">
            Active Coordination
          </span>
        </div>
        <div className="grid grid-cols-1 items-stretch divide-y divide-ink-900/10 sm:grid-cols-7 sm:divide-x sm:divide-y-0">
          <div className="route-content-align flex flex-col justify-center px-4 py-3.5 sm:col-span-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-700">
              Client Side
            </span>
            <p className="mt-1 text-xs font-semibold text-ink-900">
              Requirements &amp; Feedback
            </p>
          </div>

          <div className="flex flex-col items-center justify-center gap-2 bg-[#0D1117] px-4 py-3.5 sm:col-span-3">
            <svg
              viewBox="0 0 40 30"
              aria-hidden="true"
              className="h-6 w-8"
              fill="none"
            >
              <rect
                x="0"
                y="0"
                width="24"
                height="3"
                fill="#D6DDE6"
                fillOpacity="0.92"
                className="intro-bar-left"
              />
              <rect
                x="12"
                y="5.4"
                width="28"
                height="3"
                fill="#D6DDE6"
                fillOpacity="0.86"
                className="intro-bar-right"
              />
              <rect
                x="0"
                y="10.8"
                width="24"
                height="3"
                fill="#D6DDE6"
                fillOpacity="0.78"
                className="intro-bar-left"
              />
              <rect
                x="8"
                y="16.2"
                width="32"
                height="3"
                fill="#34D399"
                className="intro-green-bridge"
              />
              <rect
                x="8"
                y="21.6"
                width="32"
                height="3"
                fill="#D6DDE6"
                fillOpacity="0.84"
                className="intro-bar-right"
              />
              <rect
                x="8"
                y="27"
                width="32"
                height="3"
                fill="#D6DDE6"
                fillOpacity="0.72"
                className="intro-bar-left"
              />
            </svg>
            <span className="whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.14em] text-[#D6DDE6]/80">
              Quotes · Milestones · Updates
            </span>
          </div>

          <div className="route-content-align flex flex-col justify-center px-4 py-3.5 sm:col-span-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0D9F6E]">
              Execution Side
            </span>
            <p className="mt-1 text-xs font-semibold text-ink-900">
              Matched Partner Delivery
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-ink-900/12 bg-[#D6DDE6]/65">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-900/10 px-4 py-2.5 sm:px-5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-900">
          Handover &amp; Ongoing Relationship
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0D9F6E]">
          Completed
        </span>
      </div>
      <div className="grid grid-cols-1 divide-y divide-ink-900/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {[
          { label: "Expectations Aligned", delay: 0 },
          { label: "Clean Final Handover", delay: 80 },
          { label: "Ready for Next Need", delay: 160 },
        ].map((item) => (
          <div
            key={item.label}
            style={{ animationDelay: `${item.delay}ms` }}
            className="route-content-align flex items-center gap-2.5 px-4 py-3.5"
          >
            <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center bg-[#0D9F6E] text-white">
              <Check className="h-3 w-3" aria-hidden="true" />
            </span>
            <span className="text-xs font-semibold text-ink-900">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Architectural interactive workflow system dedicated to /how-it-works.
 * Styled to match the Obsidian (#0D1117), Cool Slate Mist (#D6DDE6/#E1E7EF),
 * and Signal Emerald (#0D9F6E/#34D399) design language with sharp hairline
 * structure and rock-solid height stability.
 */
export function DetailedWorkflowTimeline({
  steps,
}: {
  steps: WorkflowStepItem[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(null);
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
    const isMobile = window.matchMedia("(max-width: 1023px)").matches;
    if (reducedMotion || isMobile || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % steps.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused, steps.length]);

  const handleSelect = (index: number) => {
    setActiveIndex(index);
    setIsManualPaused(true);
  };

  const handleMobileSelect = (index: number) => {
    const isClosing = mobileOpenIndex === index;
    const prevOpen = mobileOpenIndex ?? -1;
    if (!isClosing) {
      scrollToAccordionItem(
        mobileItemRefs.current[index],
        prevOpen,
        index,
        (i) => mobileContentRefs.current[i]
      );
      setActiveIndex(index);
    }
    setMobileOpenIndex((prev) => (prev === index ? null : index));
    setIsManualPaused(true);
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
      className="border border-ink-900/15 bg-[#E1E7EF]"
    >
      {/* Mobile / Tablet Inline Accordion (< lg): tap a step to open/close directly underneath */}
      <div className="divide-y divide-white/10 lg:hidden">
        {steps.map((step, index) => {
          const isActive = index === mobileOpenIndex;
          const isCompleted = mobileOpenIndex !== null && index < mobileOpenIndex;
          const meta = STAGE_DETAILS[index] ?? STAGE_DETAILS[0];

          return (
            <div
              key={`mob-stage-${step.number}`}
              ref={(el) => {
                mobileItemRefs.current[index] = el;
              }}
              className="scroll-mt-24"
            >
              <button
                type="button"
                onClick={() => handleMobileSelect(index)}
                aria-expanded={isActive}
                className={`relative flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-4 text-left transition-colors sm:px-6 ${
                  isActive
                    ? "bg-[#151C26] text-white"
                    : "bg-[#0D1117] text-[#D6DDE6]/80 hover:bg-[#151C26]/70 hover:text-white"
                }`}
              >
                {/* Left active emerald bar */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 w-[3px] transition-colors ${
                    isActive
                      ? "bg-[#34D399]"
                      : isCompleted
                        ? "bg-[#0D9F6E]/45"
                        : "bg-transparent"
                  }`}
                />

                <div className="flex min-w-0 items-center gap-3.5">
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center text-xs font-semibold tabular-nums transition-colors ${
                      isActive
                        ? "bg-[#34D399] text-[#0D1117]"
                        : isCompleted
                          ? "border border-[#34D399]/40 bg-[#0D9F6E]/15 text-[#34D399]"
                          : "border border-white/15 text-[#D6DDE6]/70"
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
                        isActive ? "text-[#34D399]" : "text-[#D6DDE6]/55"
                      }`}
                    >
                      Step {step.number} · {meta.shortLabel}
                    </p>
                    <h2 className="mt-0.5 truncate text-base font-semibold tracking-[-0.015em]">
                      {step.title}
                    </h2>
                  </div>
                </div>

                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                    isActive ? "rotate-180 text-[#34D399]" : "text-[#D6DDE6]/45"
                  }`}
                />
              </button>

              <div
                ref={(el) => {
                  mobileContentRefs.current[index] = el;
                }}
                className={`grid bg-[#E1E7EF] transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  isActive
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="space-y-5 p-4 sm:p-6">
                    <div className="flex items-center justify-between gap-2 border-b border-ink-900/10 pb-3">
                      <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#0D9F6E]">
                        <span className="h-1.5 w-1.5 bg-[#0D9F6E]" aria-hidden="true" />
                        {meta.phase}
                      </span>
                      <span className="text-[10px] font-semibold tabular-nums uppercase tracking-[0.14em] text-ink-700">
                        {step.number} / 0{steps.length}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-medium leading-relaxed text-ink-900">
                        {step.description}
                      </p>
                      {step.detail && (
                        <p className="text-xs leading-relaxed text-ink-700">
                          {step.detail}
                        </p>
                      )}
                    </div>

                    {/* Compact 3-part breakdown */}
                    <div className="divide-y divide-ink-900/10 border-y border-ink-900/12">
                      <div className="py-3">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-ink-700">
                          01 · Your Input
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-900/85">
                          {meta.youShare}
                        </p>
                      </div>
                      <div className="py-3">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-ink-900">
                          02 · What We Handle
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-900">
                          {meta.weDo}
                        </p>
                      </div>
                      <div className="py-3">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#0D9F6E]">
                          03 · Stage Outcome
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-900">
                          {meta.outcome}
                        </p>
                      </div>
                    </div>

                    {/* Stage Schematic */}
                    <StageSchematic stageIndex={index} />

                    {/* Mobile CTA + Playback */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink-900/10 pt-4">
                      <Link
                        href="/contact"
                        className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.12em] text-[#0D9F6E]"
                      >
                        Start Step 01
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setIsManualPaused((prev) => !prev)}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap border border-ink-900/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-700"
                      >
                        {isPaused ? (
                          <>
                            <Play className="h-2.5 w-2.5" aria-hidden="true" />
                            Auto-play
                          </>
                        ) : (
                          <>
                            <Pause className="h-2.5 w-2.5" aria-hidden="true" />
                            Pause
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Split Architectural Grid (lg+) */}
      <div className="hidden grid-cols-12 lg:grid">
        {/* Desktop Left Rail: Obsidian Step Index */}
        <aside
          aria-label="Workflow steps"
          className="hidden flex-col justify-between bg-[#0D1117] text-white lg:col-span-4 lg:flex"
        >
          <div className="divide-y divide-white/10">
            {steps.map((step, index) => {
              const isActive = index === activeIndex;
              const isCompleted = index < activeIndex;
              const meta = STAGE_DETAILS[index];

              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => handleSelect(index)}
                  aria-pressed={isActive}
                  className={`group relative flex w-full cursor-pointer items-start gap-4 px-7 py-6 text-left transition-colors ${
                    isActive
                      ? "bg-[#151C26]"
                      : "bg-transparent hover:bg-[#151C26]/55"
                  }`}
                >
                  {/* Active left emerald indicator */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-0 left-0 w-[3px] transition-colors ${
                      isActive
                        ? "bg-[#34D399]"
                        : isCompleted
                          ? "bg-[#0D9F6E]/45"
                          : "bg-transparent"
                    }`}
                  />

                  <span
                    className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center text-xs font-semibold tabular-nums transition-colors ${
                      isActive
                        ? "bg-[#34D399] text-[#0D1117]"
                        : isCompleted
                          ? "border border-[#34D399]/40 bg-[#0D9F6E]/15 text-[#34D399]"
                          : "border border-white/15 text-[#D6DDE6]/65 group-hover:border-white/30 group-hover:text-white"
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      step.number
                    )}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                        isActive
                          ? "text-[#34D399]"
                          : "text-[#D6DDE6]/50 group-hover:text-[#D6DDE6]/75"
                      }`}
                    >
                      Step {step.number} · {meta?.shortLabel ?? "Stage"}
                    </p>
                    <h2
                      className={`mt-1.5 text-base font-semibold tracking-[-0.015em] transition-colors ${
                        isActive
                          ? "text-white"
                          : "text-[#D6DDE6]/80 group-hover:text-white"
                      }`}
                    >
                      {step.title}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#D6DDE6]/55">
                      {step.description}
                    </p>
                  </div>

                  {/* Subtle bottom timer fill on active step */}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] overflow-hidden bg-white/5"
                    >
                      {!isPaused ? (
                        <span
                          key={`rail-progress-${activeIndex}`}
                          className="workflow-step-fill-slow block h-full bg-[#34D399]"
                        />
                      ) : (
                        <span className="block h-full w-full bg-[#34D399]/70" />
                      )}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="border-t border-white/10 px-7 py-5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#D6DDE6]/55">
                {isPaused ? "Playback Paused" : "Auto-Cycling Stages"}
              </span>
              <button
                type="button"
                onClick={() => setIsManualPaused((prev) => !prev)}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap border border-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D6DDE6] transition-colors hover:border-[#34D399]/50 hover:text-[#34D399]"
              >
                {isPaused ? (
                  <>
                    <Play className="h-3 w-3" aria-hidden="true" />
                    Resume
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3" aria-hidden="true" />
                    Pause
                  </>
                )}
              </button>
            </div>
          </div>
        </aside>

        {/* Right Detail Panel: Rock-Solid Stacked Grid (no page shift) */}
        <div className="grid grid-cols-1 items-stretch bg-[#E1E7EF] lg:col-span-8">
          {steps.map((step, index) => {
            const isActive = index === activeIndex;
            const meta = STAGE_DETAILS[index] ?? STAGE_DETAILS[0];

            return (
              <div
                key={step.number}
                aria-hidden={!isActive}
                className={`col-start-1 row-start-1 flex flex-col justify-between p-6 transition-opacity duration-300 ease-out motion-reduce:transition-none sm:p-8 lg:p-10 ${
                  isActive
                    ? "relative z-10 opacity-100"
                    : "pointer-events-none invisible select-none opacity-0"
                }`}
              >
                <div>
                  {/* Eyebrow Metadata Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-900/10 pb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 bg-[#0D9F6E]" aria-hidden="true" />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0D9F6E]">
                        {meta.phase}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-[11px] font-semibold tabular-nums uppercase tracking-[0.14em] text-ink-700">
                        Stage {step.number} / 0{steps.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsManualPaused((prev) => !prev)}
                        className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap border border-ink-900/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-700 transition-colors hover:border-ink-900/35 hover:text-ink-900 lg:hidden"
                      >
                        {isPaused ? (
                          <>
                            <Play className="h-2.5 w-2.5" aria-hidden="true" />
                            Play
                          </>
                        ) : (
                          <>
                            <Pause className="h-2.5 w-2.5" aria-hidden="true" />
                            Pause
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Stage Headline & Copy */}
                  <div className="mt-6">
                    <h3 className="text-2xl font-semibold tracking-[-0.03em] text-ink-900 sm:text-3xl lg:text-[2rem]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-900 sm:text-base">
                      {step.description}
                    </p>
                    {step.detail && (
                      <p className="mt-2.5 text-xs leading-relaxed text-ink-700 sm:text-sm">
                        {step.detail}
                      </p>
                    )}
                  </div>

                  {/* 3-Column Architectural Breakdown */}
                  <div className="mt-7 grid grid-cols-1 divide-y divide-ink-900/10 border-y border-ink-900/12 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                    <div className="py-4 sm:pr-5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-700">
                        01 · Your Input
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-ink-900/85">
                        {meta.youShare}
                      </p>
                    </div>

                    <div className="py-4 sm:px-5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-900">
                        02 · What We Handle
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-ink-900">
                        {meta.weDo}
                      </p>
                    </div>

                    <div className="py-4 sm:pl-5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0D9F6E]">
                        03 · Stage Outcome
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-ink-900">
                        {meta.outcome}
                      </p>
                    </div>
                  </div>

                  {/* Stage Schematic Diagram */}
                  <div className="mt-6">
                    <StageSchematic stageIndex={index} />
                  </div>
                </div>

                {/* Footer Controls (single-line sharp buttons) */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink-900/10 pt-5">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        handleSelect((index - 1 + steps.length) % steps.length)
                      }
                      className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap border border-ink-900/20 bg-transparent px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-900 transition-colors hover:border-ink-900 hover:bg-ink-900/5"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      Previous
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelect((index + 1) % steps.length)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap bg-[#0D1117] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#1E293B]"
                    >
                      Next Stage
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.12em] text-[#0D9F6E] transition-colors hover:text-[#0B855C]"
                  >
                    Start Step 01 with Our Team
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
