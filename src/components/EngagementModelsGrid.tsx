import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BrokerageCardBg, ManagedCardBg } from "@/components/EngagementCardBg";

const managedFeatures = [
  "Dedicated project coordination.",
  "Carefully selected service professionals.",
  "Quality checks and milestone tracking.",
  "Centralized communication and support.",
  "Post-delivery assistance options.",
];

const networkFeatures = [
  "Requirement-based partner matching.",
  "Professional and portfolio screening.",
  "Structured introductions.",
  "Transparent referral terms.",
  "Optional project coordination upgrades.",
];

/**
 * Shared two-column engagement model comparison with Managed Project Delivery
 * positioned first as the prominent primary/recommended option and
 * Professional Network Access as the secondary option.
 */
export function EngagementModelsGrid() {
  return (
    <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-stretch">
      {/* CARD 1 — PRIMARY MODEL: MANAGED PROJECT DELIVERY */}
      <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#2548B8]/70 bg-gradient-to-br from-[#162B70] via-[#13245E] to-[#0B173D] p-8 text-white shadow-[0_24px_56px_-16px_rgba(19,36,94,0.46)] transition-[border-color,box-shadow] duration-300 hover:border-[#3860FF]/80 hover:shadow-[0_28px_64px_-16px_rgba(19,36,94,0.54)] sm:p-10">
        <ManagedCardBg />

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex rounded-md border border-muted-blue-300/30 bg-muted-blue-500/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-blue-200">
              Primary Model
            </span>
            <span className="inline-flex items-center rounded-full bg-whatsapp-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white ring-1 ring-whatsapp-400/50 shadow-xs">
              MOST POPULAR
            </span>
          </div>

          <div>
            <h3 className="text-2xl font-bold tracking-tight text-white sm:text-[1.65rem]">
              Managed Project Delivery
            </h3>
            <p className="mt-1.5 text-sm font-semibold tracking-wide text-whatsapp-400">
              Your Project. Our Team. One Point of Contact.
            </p>
          </div>

          <p className="text-sm leading-relaxed text-[#E6ECFA] sm:text-base">
            Share your requirements with us and let us handle the complete
            execution. From selecting the right professionals to coordinating
            work, quality checks and final delivery, we manage it all.
          </p>

          <ul className="space-y-2.5 pt-2 text-sm text-[#E6ECFA]">
            {managedFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-whatsapp-400"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 mt-8 border-t border-white/15 pt-6">
          <Link
            href="/contact?model=Managed%20Project%20Delivery#enquiry-form"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white bg-navy-950/70 px-6 py-3 text-sm font-semibold text-white shadow-sm backdrop-blur-xs transition-colors hover:bg-white/12 sm:w-auto"
          >
            Start a Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* CARD 2 — SECONDARY MODEL: PROFESSIONAL NETWORK ACCESS */}
      <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-muted-blue-200/80 bg-gradient-to-br from-white via-[#F9FBFF] to-[#EDF2FF] p-8 shadow-[0_12px_32px_-14px_rgba(0,35,165,0.10)] transition-[border-color,box-shadow] duration-300 hover:border-[#2548B8]/40 hover:shadow-[0_16px_40px_-16px_rgba(0,35,165,0.15)] sm:p-10">
        <BrokerageCardBg />

        <div className="relative z-10 space-y-4">
          <span className="inline-flex rounded-md border border-muted-blue-200/80 bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink-700 shadow-2xs">
            Secondary Option
          </span>

          <div>
            <h3 className="text-2xl font-bold tracking-tight text-ink-900">
              Professional Network Access
            </h3>
            <p className="mt-1.5 text-sm font-semibold tracking-wide text-muted-blue-700">
              The Right People for Your Next Project.
            </p>
          </div>

          <p className="text-sm leading-relaxed text-ink-700 sm:text-base">
            Already know what you need and prefer managing the work yourself?
            We help identify suitable professionals and facilitate the right
            connections.
          </p>

          <ul className="space-y-2.5 pt-2 text-sm text-ink-900/85">
            {networkFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-muted-blue-700"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 mt-8 border-t border-muted-blue-200/60 pt-6">
          <Link
            href="/contact?model=Professional%20Network%20Access#enquiry-form"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-muted-blue-300 bg-white/95 px-6 py-3 text-sm font-semibold text-muted-blue-700 transition-colors hover:border-muted-blue-400 hover:bg-muted-blue-50 hover:text-muted-blue-700 sm:w-auto"
          >
            Explore Our Network
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
