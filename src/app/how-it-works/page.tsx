import type { Metadata } from "next";
import Image from "next/image";
import { CTASection } from "@/components/CTASection";
import { DetailedWorkflowTimeline } from "@/components/DetailedWorkflowTimeline";
import { EngagementModelsGrid } from "@/components/EngagementModelsGrid";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "How It Works — Managed Project Delivery & Professional Network Access",
  description: `Discover how ${siteConfig.companyName} delivers projects end-to-end through Managed Project Delivery and connects you with suitable providers via Professional Network Access across India.`,
  openGraph: {
    title: `How It Works | ${siteConfig.companyName}`,
    description:
      "A clear four-step process built around Managed Project Delivery (Primary Model) and Professional Network Access.",
  },
};

const workflowSteps = [
  {
    number: "01",
    title: "Tell Us What You Need",
    description:
      "Share your requirements, budget, timeline, and goals through a single point of contact.",
    detail:
      "Choose Managed Project Delivery (most popular) for full project coordination—requirements, budget, timeline, and expected deliverables—or Professional Network Access by selecting your service category and matching preferences.",
  },
  {
    number: "02",
    title: "We Find the Right Solution",
    description:
      "We evaluate providers based on their experience, portfolio, capabilities and suitability before recommending them.",
    detail:
      "For Managed Project Delivery, our team selects and aligns the right service professionals for execution. For Professional Network Access, we conduct professional and portfolio screening matched to your category and preferences.",
  },
  {
    number: "03",
    title: "We Coordinate Everything",
    description:
      "Your engagement runs under Managed Project Delivery (full execution & quality oversight) or Professional Network Access (direct introductions).",
    detail:
      "Under Managed Project Delivery, we manage quotations, schedules, quality checks, milestone tracking, and centralized communication. Under Professional Network Access, we arrange structured introductions with transparent referral terms and optional coordination upgrades.",
  },
  {
    number: "04",
    title: "Get Your Work Done",
    description:
      "Receive the agreed deliverables, service, or completed project with clear communication through handover.",
    detail:
      "With Managed Project Delivery, post-delivery assistance options stay available—and you can return to the same point of contact whenever new business or personal requirements arise.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <section className="relative flex min-h-[calc(100svh-68px)] items-center overflow-hidden bg-[#0D1117] py-20 text-white sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "96px 96px",
          }}
        />
        <div className="relative mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-6 lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-whatsapp-400">
                Process &amp; Models
              </p>
              <h1 className="text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl lg:text-7xl">
                From Requirement to Result. Made Simple.
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#E5E7EB]/85 sm:text-lg lg:text-[19px]">
                Your Requirements. Our Connections. Better Solutions. Online
                services available across India. Location-based services subject
                to partner availability. We serve as your single point of
                coordination without claiming every service is delivered by an
                in-house department.
              </p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <a
                  href="#process-steps"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap border border-white bg-[#E1E7EF] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-950 transition-colors hover:bg-white"
                >
                  Explore Process
                </a>
                <a
                  href="#models"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap border border-white/25 bg-transparent px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-white hover:bg-white/5"
                >
                  Compare Models
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <Image
                src="/images/illustrations/hero-how-it-works.png"
                alt="Cut-paper illustration of a project brief linked by a folded Signal Emerald ribbon to a specialist's tablet"
                width={590}
                height={475}
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
                className="h-auto w-full max-w-[460px] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Process */}
      <section id="process-steps" className="scroll-mt-16 border-b border-ink-900/10 bg-[#D6DDE6] py-20 sm:py-24">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <DetailedWorkflowTimeline steps={workflowSteps} />
        </div>
      </section>

      {/* Engagement Models */}
      <section id="models" className="bg-[#E1E7EF]">
        <div className="mx-auto w-full max-w-[1280px] px-6 pb-8 pt-16 sm:px-10 lg:px-12 lg:pt-20">
          <div className="max-w-none space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-900">
              Flexible Engagement
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-ink-900 sm:text-4xl lg:text-5xl">
              Choose How You Work With Us
            </h2>
          </div>
        </div>
        <EngagementModelsGrid />
      </section>

      <CTASection />
    </>
  );
}
