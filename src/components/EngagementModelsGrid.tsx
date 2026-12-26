import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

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
 * Balanced compact two-column split aligned to the site's max-w-[1280px] grid rail
 * with full-width inner content (zero dead right-side gaps inside either panel).
 */
export function EngagementModelsGrid() {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-6 pb-16 sm:px-10 lg:px-12 lg:pb-20">
      <div className="grid grid-cols-1 border border-ink-900/12 lg:grid-cols-2">
        {/* PRIMARY MODEL — MANAGED PROJECT DELIVERY */}
        <div className="flex flex-col justify-between bg-[#10151D] p-6 text-white sm:p-10">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-blue-200">
                Primary Model
              </span>
              <span className="bg-whatsapp-600 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                Most Popular
              </span>
            </div>

            <div>
              <h3 className="text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
                Managed Project Delivery
              </h3>
              <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-whatsapp-400">
                Your Project. Our Team. One Point of Contact.
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[#E5E7EB]/90">
              Share your requirements with us and let us handle the complete
              execution. From selecting the right professionals to coordinating
              work, quality checks and final delivery, we manage it all.
            </p>

            <ul className="divide-y divide-white/10 border-y border-white/10 text-sm text-[#E5E7EB]">
              {managedFeatures.map((feature) => (
                <li key={feature} className="flex items-center gap-3 py-3">
                  <Check
                    className="h-4 w-4 shrink-0 text-whatsapp-400"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <Link
              href="/contact?model=Managed%20Project%20Delivery#enquiry-form"
              className="group inline-flex w-full items-center justify-center gap-3 border border-white bg-navy-950/70 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#E1E7EF] hover:text-navy-950 sm:w-auto"
            >
              <span>Start a Project</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* SECONDARY MODEL — PROFESSIONAL NETWORK ACCESS */}
        <div className="flex flex-col justify-between bg-[#CBD3DF] p-6 text-ink-900 sm:p-10">
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-3 border-b border-ink-900/15 pb-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-700">
                Secondary Option
              </span>
            </div>

            <div>
              <h3 className="text-2xl font-semibold tracking-[-0.025em] text-ink-900 sm:text-3xl">
                Professional Network Access
              </h3>
              <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-900">
                The Right People for Your Next Project.
              </p>
            </div>

            <p className="text-sm leading-relaxed text-ink-700">
              Already know what you need and prefer managing the work yourself?
              We help identify suitable professionals and facilitate the right
              connections.
            </p>

            <ul className="divide-y divide-ink-900/10 border-y border-ink-900/10 text-sm text-ink-900/90">
              {networkFeatures.map((feature) => (
                <li key={feature} className="flex items-center gap-3 py-3">
                  <Check
                    className="h-4 w-4 shrink-0 text-navy-900"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <Link
              href="/contact?model=Professional%20Network%20Access#enquiry-form"
              className="group inline-flex w-full items-center justify-center gap-3 border border-navy-950 bg-transparent px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-950 transition-colors hover:bg-navy-950 hover:text-white sm:w-auto"
            >
              <span>Explore Our Network</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
