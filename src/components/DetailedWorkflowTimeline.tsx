"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardList,
  Compass,
  FileCheck2,
  Handshake,
  Layers,
  MessageCircle,
  SearchCheck,
  ShieldCheck,
} from "lucide-react";
import type { WorkflowStepItem } from "@/components/WorkflowAnimation";

interface DetailedStageMeta {
  tag: string;
  youShare: string;
  weDo: string;
  outcome: string;
}

const STAGE_DETAILS: DetailedStageMeta[] = [
  {
    tag: "Step 01 • Requirement Intake",
    youShare:
      "Managed Delivery: scope, budget, timeline & deliverables. Network Access: category & matching preferences.",
    weDo: "Structure your brief around Managed Project Delivery or Professional Network Access.",
    outcome: "One clear project scope or partner matching brief through a single contact.",
  },
  {
    tag: "Step 02 • Evaluation & Screening",
    youShare: "Preferences on scale, timeline, or direct vs. managed execution.",
    weDo: "Evaluate providers on experience, portfolio, capabilities, location, and suitability.",
    outcome: "Curated professionals selected for Managed Delivery or screened for Network Access.",
  },
  {
    tag: "Step 03 • Execution or Connection",
    youShare: "Managed Project Delivery (primary) or Professional Network Access (secondary).",
    weDo: "Managed Delivery: milestones, quality checks & central updates. Network Access: structured introductions.",
    outcome: "Smooth progress—fully handled by our team or handed to you under clear referral terms.",
  },
  {
    tag: "Step 04 • Delivery & Handover",
    youShare: "Feedback during milestone reviews and final handover confirmation.",
    weDo: "Oversee final delivery checks and provide post-delivery assistance options.",
    outcome: "Work completed cleanly—with upgradeable support ready for your next need.",
  },
];

const STAGE_SHORT_LABELS = ["Intake", "Match", "Bridge", "Handover"];

function StageBlueprintVisual({ stageIndex }: { stageIndex: number }) {
  if (stageIndex === 0) {
    return (
      <div className="rounded-xl border border-muted-blue-100 bg-muted-blue-50/55 p-3.5 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-navy-900">
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <ClipboardList
              className="h-4 w-4 shrink-0 text-[#0033FC]"
              aria-hidden="true"
            />
            <span>Single Intake Channel (B2B &amp; B2C)</span>
          </span>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-[#15A82B]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#15A82B]">
            1 Point of Contact
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5">
          {["Scope Brief", "Budget Band", "City / Region", "Timeline"].map(
            (chip, idx) => (
              <div
                key={chip}
                style={{ animationDelay: `${idx * 90}ms` }}
                className="route-content-align flex items-center gap-1.5 rounded-lg border border-muted-blue-200 bg-white px-2.5 py-2 text-[11px] font-semibold text-ink-900 shadow-2xs sm:gap-2 sm:px-3 sm:text-xs"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#15A82B]" />
                <span className="truncate">{chip}</span>
              </div>
            )
          )}
        </div>
      </div>
    );
  }

  if (stageIndex === 1) {
    return (
      <div className="rounded-xl border border-muted-blue-100 bg-muted-blue-50/55 p-3.5 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-navy-900">
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <SearchCheck
              className="h-4 w-4 shrink-0 text-[#0033FC]"
              aria-hidden="true"
            />
            <span>Capability + Location + Budget Screening</span>
          </span>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-[#0033FC]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#0033FC]">
            Filtered Match
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {[
            { label: "Capability Check", sub: "Domain & portfolio fit", delay: 0 },
            { label: "Regional Coverage", sub: "Online India · Local by availability", delay: 110 },
            { label: "Commercial Alignment", sub: "Budget & timeline fit", delay: 220 },
          ].map((node) => (
            <div
              key={node.label}
              style={{ animationDelay: `${node.delay}ms` }}
              className="route-content-align rounded-lg border border-muted-blue-200 bg-white p-3 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-ink-900">
                  {node.label}
                </span>
                <CheckCircle2
                  className="h-3.5 w-3.5 shrink-0 text-[#15A82B]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1 text-[11px] text-ink-700">{node.sub}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (stageIndex === 2) {
    return (
      <div className="rounded-xl border border-muted-blue-100 bg-muted-blue-50/55 p-3.5 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-navy-900">
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <Layers
              className="h-4 w-4 shrink-0 text-[#15A82B]"
              aria-hidden="true"
            />
            <span>Between You Alignment Bridge</span>
          </span>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-[#15A82B]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#15A82B]">
            Active Coordination
          </span>
        </div>

        <div className="grid grid-cols-1 items-center gap-2.5 sm:grid-cols-7 sm:gap-3">
          <div className="route-content-align sm:col-span-2 rounded-lg border border-muted-blue-200 bg-white p-3 text-center">
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted-blue-700">
              Client Side
            </p>
            <p className="mt-0.5 text-xs font-semibold text-ink-900">
              Requirements &amp; Feedback
            </p>
          </div>

          <div className="sm:col-span-3 flex flex-col items-center justify-center gap-1.5 py-1.5">
            <svg viewBox="0 0 488 376" aria-hidden="true" className="h-7 w-9">
              <rect
                x="4"
                y="4"
                width="322"
                height="43"
                fill="#0033FC"
                className="intro-bar-left"
              />
              <rect
                x="143"
                y="69"
                width="342"
                height="43"
                fill="#0033FC"
                className="intro-bar-right"
              />
              <rect
                x="4"
                y="134"
                width="322"
                height="43"
                fill="#0033FC"
                className="intro-bar-left"
              />
              <rect
                x="104"
                y="199"
                width="381"
                height="43"
                fill="#15A82B"
                className="intro-green-bridge"
              />
              <rect
                x="104"
                y="264"
                width="381"
                height="43"
                fill="#0033FC"
                className="intro-bar-right"
              />
              <rect
                x="104"
                y="329"
                width="381"
                height="44"
                fill="#0033FC"
                className="intro-bar-left"
              />
            </svg>
            <span className="text-center text-[10px] font-bold tracking-wide text-navy-900">
              Quotes • Communication • Milestones
            </span>
          </div>

          <div className="route-content-align sm:col-span-2 rounded-lg border border-muted-blue-200 bg-white p-3 text-center">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#15A82B]">
              Execution Side
            </p>
            <p className="mt-0.5 text-xs font-semibold text-ink-900">
              Matched Partner Delivery
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-muted-blue-100 bg-muted-blue-50/55 p-3.5 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-navy-900">
        <span className="inline-flex min-w-0 items-center gap-1.5">
          <FileCheck2
            className="h-4 w-4 shrink-0 text-[#15A82B]"
            aria-hidden="true"
          />
          <span>Handover &amp; Ongoing Relationship</span>
        </span>
        <span className="shrink-0 whitespace-nowrap rounded-full bg-[#15A82B]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#15A82B]">
          Completed
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {[
          { icon: ShieldCheck, label: "Expectations Aligned", delay: 0 },
          { icon: CheckCircle2, label: "Clean Final Handover", delay: 100 },
          { icon: Handshake, label: "Ready for Next Need", delay: 200 },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              style={{ animationDelay: `${item.delay}ms` }}
              className="route-content-align flex items-center gap-2 rounded-lg border border-[#15A82B]/30 bg-white px-3 py-2.5 text-xs font-semibold text-ink-900 shadow-2xs"
            >
              <Icon className="h-4 w-4 shrink-0 text-[#15A82B]" aria-hidden="true" />
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Detailed interactive stage-by-stage workflow blueprint dedicated to /how-it-works.
 * Combines a vertical connected step rail on the left with a rich live stage
 * spotlight card on the right—distinct from the homepage 4-card overview grid.
 */
export function DetailedWorkflowTimeline({
  steps,
}: {
  steps: WorkflowStepItem[];
}) {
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
    }, 4200);

    return () => window.clearInterval(timer);
  }, [isPaused, steps.length]);

  const handleSelect = (index: number) => {
    setActiveIndex(index);
    setIsManualPaused(true);
  };

  const verticalProgress =
    steps.length > 1 ? (activeIndex / (steps.length - 1)) * 100 : 100;

  return (
    <div
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
      className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-8"
    >
      {/* Mobile / Tablet Compact Step Switcher Grid (< lg) */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:hidden">
        {steps.map((step, index) => {
          const isActive = index === activeIndex;
          const isCompleted = index < activeIndex;
          return (
            <button
              key={step.number}
              type="button"
              onClick={() => handleSelect(index)}
              aria-pressed={isActive}
              className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-left transition-all duration-300 ${
                isActive
                  ? "border-[#15A82B]/55 bg-white ring-2 ring-[#15A82B]/15 shadow-sm"
                  : isCompleted
                    ? "border-muted-blue-200 bg-muted-blue-50/60"
                    : "border-muted-blue-100 bg-white hover:border-muted-blue-200"
              }`}
            >
              <span
                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors ${
                  isActive
                    ? "bg-[#15A82B] text-white"
                    : isCompleted
                      ? "bg-muted-blue-700 text-white"
                      : "bg-muted-blue-50 text-navy-900 border border-muted-blue-200"
                }`}
              >
                {isCompleted ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  step.number
                )}
              </span>
              <span
                className={`truncate text-xs font-bold ${
                  isActive ? "text-[#13245E]" : "text-ink-900"
                }`}
              >
                {STAGE_SHORT_LABELS[index] ?? step.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Desktop Left Column: Connected Vertical Step Timeline Selector (lg+) */}
      <div className="relative hidden lg:block lg:col-span-5">
        {/* Vertical Connection Track aligned dead-center to 1px border + 20px padding + 22px half icon (43px) */}
        <div
          aria-hidden="true"
          className="absolute left-[43px] top-11 bottom-14 hidden w-[3px] -translate-x-1/2 overflow-hidden rounded-full bg-muted-blue-100 lg:block"
        >
          <div
            className="w-full rounded-full bg-gradient-to-b from-[#0033FC] via-[#2548B8] to-[#15A82B] transition-all duration-700 ease-out"
            style={{ height: `${verticalProgress}%` }}
          />
        </div>

        <div className="space-y-3.5">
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
                className={`relative z-10 flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5 ${
                  isActive
                    ? "border-[#15A82B]/50 bg-white ring-2 ring-[#15A82B]/15 shadow-[0_18px_42px_-16px_rgba(21,168,43,0.20)]"
                    : "border-muted-blue-100 bg-white/90 hover:border-muted-blue-200 hover:bg-white shadow-[0_8px_24px_-14px_rgba(0,35,165,0.10)]"
                }`}
              >
                <div className="relative shrink-0">
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 animate-ping rounded-xl bg-[#15A82B]/28 motion-reduce:hidden"
                    />
                  )}
                  <span
                    className={`relative inline-flex h-11 w-11 items-center justify-center rounded-xl text-sm font-bold transition-all duration-300 ${
                      isActive
                        ? "bg-[#15A82B] text-white shadow-sm scale-105"
                        : isCompleted
                          ? "bg-muted-blue-700 text-white"
                          : "border border-muted-blue-200 bg-muted-blue-50 text-navy-900"
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      step.number
                    )}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className={`text-[11px] font-bold uppercase tracking-wider transition-colors ${
                      isActive
                        ? "text-[#15A82B]"
                        : isCompleted
                          ? "text-muted-blue-700"
                          : "text-slate-500"
                    }`}
                  >
                    {meta?.tag ?? `Stage ${step.number}`}
                  </p>
                  <h2 className="mt-1 text-base font-bold text-ink-900 sm:text-lg">
                    {step.title}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-700">
                    {step.description}
                  </p>
                </div>

                <ArrowRight
                  aria-hidden="true"
                  className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-300 ${
                    isActive
                      ? "translate-x-0.5 text-[#15A82B]"
                      : "text-slate-300"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Column: Fixed Section Area with Snug Natural Card Sizing */}
      <div className="lg:col-span-7 grid grid-cols-1 items-start">
        {steps.map((step, index) => {
          const isActive = index === activeIndex;
          const meta = STAGE_DETAILS[index] ?? STAGE_DETAILS[0];

          return (
            <div
              key={step.number}
              aria-hidden={!isActive}
              className={`col-start-1 row-start-1 self-start relative overflow-hidden rounded-2xl border border-muted-blue-100 bg-white p-4 shadow-[0_22px_54px_-18px_rgba(0,35,165,0.16)] transition-opacity duration-300 ease-out motion-reduce:transition-none sm:p-8 ${
                isActive
                  ? "relative z-10 opacity-100"
                  : "pointer-events-none invisible opacity-0 select-none"
              }`}
            >
              {/* Top auto-progress bar */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-muted-blue-50"
              >
                {isActive && !isPaused ? (
                  <div
                    key={`timer-bar-${activeIndex}`}
                    className="workflow-step-fill-slow h-full bg-gradient-to-r from-[#0033FC] to-[#15A82B]"
                  />
                ) : (
                  <div className="h-full w-full bg-[#15A82B]" />
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#15A82B]/25 bg-[#15A82B]/8 px-3 py-1 text-[11px] font-bold text-[#15A82B] sm:text-xs">
                  <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {meta.tag}
                </span>

                <div className="flex shrink-0 items-center gap-2 whitespace-nowrap">
                  {isManualPaused && (
                    <button
                      type="button"
                      onClick={() => setIsManualPaused(false)}
                      className="cursor-pointer rounded-full border border-muted-blue-200 bg-muted-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-navy-900 transition-colors hover:bg-muted-blue-100"
                    >
                      Auto-play
                    </button>
                  )}
                  <span className="text-xs font-semibold text-slate-500">
                    Stage {step.number} of 0{steps.length}
                  </span>
                </div>
              </div>

              <h3 className="mt-3.5 text-xl font-bold tracking-tight text-ink-900 sm:mt-4 sm:text-3xl">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-900/90 sm:mt-3 sm:text-base">
                {step.description}
              </p>
              {step.detail && (
                <p className="mt-2 text-xs leading-relaxed text-ink-700 sm:mt-2.5 sm:text-sm">
                  {step.detail}
                </p>
              )}

              {/* 3-Part Client / Between You / Output Breakdown */}
              <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-3">
                <div className="rounded-xl border border-muted-blue-100 bg-slate-50/70 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-muted-blue-700">
                    Your Input
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-700">
                    {meta.youShare}
                  </p>
                </div>

                <div className="rounded-xl border border-muted-blue-100 bg-muted-blue-50/60 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0033FC]">
                    What We Handle
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-900">
                    {meta.weDo}
                  </p>
                </div>

                <div className="rounded-xl border border-[#15A82B]/25 bg-[#15A82B]/6 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#15A82B]">
                    Stage Outcome
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-900">
                    {meta.outcome}
                  </p>
                </div>
              </div>

              {/* Stage-Specific Visual Animation Diagram */}
              <div className="mt-5 sm:mt-6">
                <StageBlueprintVisual stageIndex={index} />
              </div>

              {/* Card Footer Navigation Controls */}
              <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:mt-6 sm:flex-row sm:items-center sm:justify-between sm:pt-5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleSelect((index - 1 + steps.length) % steps.length)
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-muted-blue-200 bg-white px-3 py-2 text-xs font-semibold text-ink-900 transition-colors hover:bg-muted-blue-50"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelect((index + 1) % steps.length)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-800"
                  >
                    Next Stage
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15A82B] transition-colors hover:text-whatsapp-700"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Start Step 01 with Our Team
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
