import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "How It Works — Brokerage & Managed Service Models",
  description: `Discover how ${siteConfig.companyName} connects individuals and businesses across India with vetted execution partners through Brokerage and Managed Service models.`,
  openGraph: {
    title: `How It Works | ${siteConfig.companyName}`,
    description:
      "A clear four-step process from requirement to result, with flexible Brokerage and Managed Service models.",
  },
};

const workflowSteps = [
  {
    number: "01",
    title: "Tell Us What You Need",
    description:
      "Share your requirement, budget and expectations. Whether you are an individual (B2C) or a business (B2B), you only need one point of contact.",
    detail:
      "Use our online requirement form, WhatsApp consultation, or email to explain your scope, city/region in India, and timeline.",
  },
  {
    number: "02",
    title: "We Find the Right Solution",
    description:
      "We identify suitable professionals, suppliers or service providers from our network based on capability, location, and budget alignment.",
    detail:
      "Instead of cold-calling dozens of unvetted vendors, we shortlist partners matched to your specific technical, creative, operational, or sourcing requirements.",
  },
  {
    number: "03",
    title: "We Coordinate Everything",
    description:
      "We help with quotations, communication and project coordination according to the selected service model.",
    detail:
      "In our Brokerage Model, we arrange direct introductions and quotes. In our Managed Service Model, we oversee execution, timelines, and quality milestones.",
  },
  {
    number: "04",
    title: "Get Your Work Done",
    description:
      "Receive the agreed service, product or completed project—with clear communication from start to handover.",
    detail:
      "Come back to the same team whenever new business or personal requirements arise across any category.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <section className="border-b border-slate-200/70 bg-transparent py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-blue-700">
              Process &amp; Models
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
              From Requirement to Result. Made Simple.
            </h1>
            <p className="text-base leading-relaxed text-ink-700 sm:text-lg">
              Your Requirements. Our Connections. Better Solutions. Currently
              operating across Gujarat as we build toward nationwide coverage in
              India, we serve as your single point of coordination without
              claiming every service is delivered by an in-house department.
            </p>
          </div>
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="border-b border-slate-200/70 bg-transparent py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {workflowSteps.map((step) => (
              <div
                key={step.number}
                className="flex flex-col rounded-xl border border-muted-blue-100 bg-white shadow-[0_12px_34px_-14px_rgba(0,35,165,0.12)] p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-muted-blue-700 text-sm font-bold text-white shadow-xs">
                  {step.number}
                </span>
                <h2 className="mt-5 text-lg font-bold text-ink-900">
                  {step.title}
                </h2>
                <p className="mt-2 text-sm font-medium text-ink-900/85">
                  {step.description}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-ink-700">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section
        id="models"
        className="border-b border-slate-200/70 bg-transparent py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-blue-700">
              Flexible Engagement
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-ink-900">
              Choose How You Work With Us
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-muted-blue-100 bg-white p-8 shadow-[0_14px_38px_-14px_rgba(0,35,165,0.12)]">
              <div className="space-y-4">
                <span className="inline-flex rounded-md bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink-900/85">
                  1. Brokerage Model
                </span>
                <h3 className="text-2xl font-bold text-ink-900">
                  Find a Service Provider
                </h3>
                <p className="text-sm leading-relaxed text-ink-700">
                  Already know what you need? We identify suitable service
                  providers, suppliers, manufacturers, or professionals and
                  connect you directly. We earn agreed commissions or referral
                  fees without inflating complexity.
                </p>
                <ul className="space-y-2.5 pt-2 text-sm text-ink-900/85">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-muted-blue-700" aria-hidden="true" />
                    <span>Focused partner discovery across Gujarat (expanding across India)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-muted-blue-700" aria-hidden="true" />
                    <span>Direct relationship with your chosen provider</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-muted-blue-700" aria-hidden="true" />
                    <span>Ideal for focused single-category needs</span>
                  </li>
                </ul>
              </div>
              <div className="mt-8 pt-6 border-t border-slate-100">
                <Link
                  href="/contact?model=Brokerage%20(Find%20a%20Partner)#enquiry-form"
                  className="inline-flex items-center gap-2 rounded-lg border border-muted-blue-300 px-5 py-2.5 text-sm font-semibold text-muted-blue-700 transition-colors hover:bg-muted-blue-50 hover:border-muted-blue-400 hover:text-muted-blue-700"
                >
                  Find a Partner
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-navy-950 bg-navy-950 p-8 text-white shadow-[0_18px_44px_-14px_rgba(19,36,94,0.36)]">
              <div className="space-y-4">
                <span className="inline-flex rounded-md border border-muted-blue-300/30 bg-muted-blue-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-blue-200">
                  2. Managed Service Model
                </span>
                <h3 className="text-2xl font-bold text-white">
                  Let Us Manage Your Project
                </h3>
                <p className="text-sm leading-relaxed text-[#E6ECFA]">
                  Want someone to handle everything? We accept your requirement,
                  select the execution partners, manage schedules, monitor
                  quality, and deliver the final solution through transparent
                  project margins and management fees.
                </p>
                <ul className="space-y-2.5 pt-2 text-sm text-[#E6ECFA]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-whatsapp-400" aria-hidden="true" />
                    <span>Single-window project coordination</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-whatsapp-400" aria-hidden="true" />
                    <span>Multi-vendor orchestration across disciplines</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-whatsapp-400" aria-hidden="true" />
                    <span>Milestone tracking and quality alignment</span>
                  </li>
                </ul>
              </div>
              <div className="mt-8 pt-6 border-t border-white/15">
                <Link
                  href="/contact?model=Managed%20Service%20(Full%20Coordination)#enquiry-form"
                  className="inline-flex items-center gap-2 rounded-xl border border-white bg-navy-950 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-white/10"
                >
                  Manage My Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
