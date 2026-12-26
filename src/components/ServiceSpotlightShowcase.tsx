"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import { type ServiceCategory, serviceCategories } from "@/data/services";
import { buildServiceWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Full-bleed dark editorial domain showcase inspired by Anduril's systems index.
 * Preserves locked future division privacy (zero unlaunched service names leaked).
 */
export function ServiceSpotlightShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active: ServiceCategory =
    serviceCategories[activeIndex] ?? serviceCategories[0];
  const isComingSoon = Boolean(active.comingSoon);

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
      {/* Left Large Edge-to-Edge Media Stage */}
      <div key={active.slug} className="editorial-rise lg:col-span-7 flex flex-col justify-between gap-6">
        <div className="image-shine-sweep relative aspect-[16/10] w-full overflow-hidden border border-white/15 bg-[#090C11]">
          <Image
            src={active.image}
            alt={active.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover"
          />
          <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 bg-[#0D1117]/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-xs">
            {isComingSoon ? (
              <>
                <Lock className="h-3 w-3 text-muted-blue-300" aria-hidden="true" />
                <span>Opening Soon</span>
              </>
            ) : (
              <>
                <span className="h-1.5 w-1.5 bg-whatsapp-400" aria-hidden="true" />
                <span>Active Division</span>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-end">
          <div className="max-w-xl space-y-2">
            <h3 className="text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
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

          <div className="flex shrink-0 flex-wrap items-center gap-4">
            <Link
              href={`/services/${active.slug}`}
              className="group inline-flex items-center gap-2 border border-white bg-[#E1E7EF] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-950 transition-colors hover:bg-muted-blue-50"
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
                className="editorial-line-link inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-whatsapp-400 hover:text-white"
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
        className="flex flex-col divide-y divide-white/15 border-y border-white/15 lg:col-span-5"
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
                  <p className="text-lg font-semibold tracking-[-0.02em] sm:text-xl">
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
                <Lock className="h-4 w-4 shrink-0 text-muted-blue-300/70" aria-hidden="true" />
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
  );
}
