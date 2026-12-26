"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Lock } from "lucide-react";
import { type ServiceCategory, serviceCategories } from "@/data/services";
import { scrollToAccordionItem } from "@/lib/accordionScroll";
import { buildServiceWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Full-bleed dark editorial domain showcase.
 * Desktop (lg+): side-by-side media stage + hairline index selector.
 * Mobile (< lg): inline accordion so tapping any service opens its preview
 * right underneath that row.
 */
export function ServiceSpotlightShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0);
  const mobileItemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileContentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const active: ServiceCategory =
    serviceCategories[activeIndex] ?? serviceCategories[0];
  const isComingSoon = Boolean(active.comingSoon);

  const handleMobileToggle = (idx: number, isOpen: boolean) => {
    const next = isOpen ? null : idx;
    if (next !== null) {
      scrollToAccordionItem(
        mobileItemRefs.current[idx],
        mobileOpenIndex,
        idx,
        (i) => mobileContentRefs.current[i]
      );
    }
    setMobileOpenIndex(next);
  };

  return (
    <>
      {/* Mobile / Tablet Inline Accordion (< lg) */}
      <div className="divide-y divide-white/15 border-y border-white/15 lg:hidden">
        {serviceCategories.map((cat, idx) => {
          const isOpen = mobileOpenIndex === idx;
          const isLocked = Boolean(cat.comingSoon);
          const num = String(idx + 1).padStart(2, "0");

          return (
            <div
              key={`mob-${cat.slug}`}
              ref={(el) => {
                mobileItemRefs.current[idx] = el;
              }}
              className="scroll-mt-24"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => handleMobileToggle(idx, isOpen)}
                className={`flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors ${
                  isOpen ? "text-white" : "text-white/70 hover:text-white"
                }`}
              >
                <div className="flex min-w-0 items-baseline gap-4">
                  <span
                    className={`shrink-0 text-xs font-semibold tabular-nums tracking-[0.12em] ${
                      isOpen ? "text-[#34D399]" : "text-muted-blue-300/70"
                    }`}
                  >
                    {num}
                  </span>
                  <div className="min-w-0">
                    <p className="text-base font-semibold tracking-[-0.02em] sm:text-lg">
                      {cat.title}
                    </p>
                    <p className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-muted-blue-300">
                      {isLocked
                        ? "Opening in Future Soon"
                        : `${cat.services.length} Active Services`}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  {isLocked && (
                    <Lock
                      className="h-3.5 w-3.5 text-muted-blue-300/70"
                      aria-hidden="true"
                    />
                  )}
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-[#34D399]" : "text-white/45"
                    }`}
                  />
                </div>
              </button>

              <div
                ref={(el) => {
                  mobileContentRefs.current[idx] = el;
                }}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="space-y-4 pb-6 pt-1">
                    <div className="image-shine-sweep relative aspect-[16/10] w-full overflow-hidden border border-white/15 bg-[#090C11]">
                      <Image
                        src={cat.image}
                        alt={cat.imageAlt}
                        fill
                        sizes="100vw"
                        className="object-cover"
                      />
                      <div className="absolute left-3 top-3 z-10 inline-flex items-center gap-2 bg-[#0D1117]/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                        {isLocked ? (
                          <>
                            <Lock
                              className="h-3 w-3 text-muted-blue-300"
                              aria-hidden="true"
                            />
                            <span>Opening Soon</span>
                          </>
                        ) : (
                          <>
                            <span
                              className="h-1.5 w-1.5 bg-[#34D399]"
                              aria-hidden="true"
                            />
                            <span>Active Division</span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm leading-relaxed text-[#E5E7EB]/90">
                        {cat.extendedDescription}
                      </p>
                      {isLocked ? (
                        <p className="text-[11px] uppercase tracking-[0.12em] text-muted-blue-300">
                          Service modules will be revealed upon launch.
                        </p>
                      ) : (
                        <p className="text-xs leading-relaxed text-muted-blue-200">
                          {cat.services.slice(0, 5).join("  ·  ")}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <Link
                        href={`/services/${cat.slug}`}
                        className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap border border-white bg-[#E1E7EF] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-950 transition-colors hover:bg-muted-blue-50"
                      >
                        <span>Inspect</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      {!isLocked && (
                        <a
                          href={buildServiceWhatsAppUrl(cat.title)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.14em] text-[#34D399] hover:text-white"
                        >
                          <span>WhatsApp</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop Split Media Stage + Hairline Index Selector (lg+) */}
      <div className="hidden grid-cols-12 gap-14 lg:grid">
        {/* Left Large Edge-to-Edge Media Stage */}
        <div
          key={active.slug}
          className="editorial-rise col-span-7 flex flex-col justify-between gap-6"
        >
          <div className="image-shine-sweep relative aspect-[16/10] w-full overflow-hidden border border-white/15 bg-[#090C11]">
            <Image
              src={active.image}
              alt={active.imageAlt}
              fill
              sizes="58vw"
              className="object-cover"
            />
            <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 bg-[#0D1117]/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-xs">
              {isComingSoon ? (
                <>
                  <Lock
                    className="h-3 w-3 text-muted-blue-300"
                    aria-hidden="true"
                  />
                  <span>Opening Soon</span>
                </>
              ) : (
                <>
                  <span
                    className="h-1.5 w-1.5 bg-whatsapp-400"
                    aria-hidden="true"
                  />
                  <span>Active Division</span>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-row items-end justify-between gap-6 border-t border-white/15 pt-6">
            <div className="max-w-xl space-y-2">
              <h3 className="text-3xl font-semibold tracking-[-0.025em] text-white">
                {active.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#E5E7EB]/90">
                {active.extendedDescription}
              </p>
              {isComingSoon ? (
                <p className="pt-1 text-xs uppercase tracking-[0.12em] text-muted-blue-300">
                  Service modules will be revealed upon launch.
                </p>
              ) : (
                <p className="pt-1 text-xs text-muted-blue-200">
                  {active.services.slice(0, 5).join("  ·  ")}
                </p>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-4">
              <Link
                href={`/services/${active.slug}`}
                className="group inline-flex items-center gap-2 whitespace-nowrap border border-white bg-[#E1E7EF] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-950 transition-colors hover:bg-muted-blue-50"
              >
                <span>Inspect</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
              {!isComingSoon && (
                <a
                  href={buildServiceWhatsAppUrl(active.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-line-link inline-flex items-center gap-1.5 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.14em] text-whatsapp-400 hover:text-white"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right Hairline-Separated Index Selector */}
        <div
          role="tablist"
          aria-label="Explore service divisions"
          className="col-span-5 flex flex-col divide-y divide-white/15 border-y border-white/15"
        >
          {serviceCategories.map((cat, idx) => {
            const selected = idx === activeIndex;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIndex(idx)}
                className={`group flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left transition-all ${
                  selected
                    ? "pl-4 text-white"
                    : "text-white/60 hover:pl-2 hover:text-white"
                }`}
              >
                <div className="flex items-baseline gap-5">
                  <span
                    className={`text-xs font-semibold tabular-nums tracking-[0.12em] ${
                      selected ? "text-whatsapp-400" : "text-muted-blue-300/70"
                    }`}
                  >
                    {num}
                  </span>
                  <div>
                    <p className="text-xl font-semibold tracking-[-0.02em]">
                      {cat.title}
                    </p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-muted-blue-300">
                      {cat.comingSoon
                        ? "Opening in Future Soon"
                        : `${cat.services.length} Active Services`}
                    </p>
                  </div>
                </div>

                {cat.comingSoon ? (
                  <Lock
                    className="h-4 w-4 shrink-0 text-muted-blue-300/70"
                    aria-hidden="true"
                  />
                ) : (
                  <ArrowUpRight
                    className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                      selected
                        ? "translate-x-0.5 -translate-y-0.5 text-whatsapp-400"
                        : "opacity-40 group-hover:opacity-100"
                    }`}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
