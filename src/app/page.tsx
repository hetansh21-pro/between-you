import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { EngagementModelsGrid } from "@/components/EngagementModelsGrid";
import { Hero } from "@/components/Hero";
import { Scroll3DReveal } from "@/components/Scroll3DReveal";
import { ServiceSpotlightShowcase } from "@/components/ServiceSpotlightShowcase";
import { WorkflowAnimation } from "@/components/WorkflowAnimation";

const valueCards = [
  {
    number: "01",
    title: "One Point of Contact",
    description: "One place to discuss all your requirements.",
  },
  {
    number: "02",
    title: "Evaluated Execution Partners",
    description:
      "We evaluate providers based on their experience, portfolio, capabilities and suitability before recommending them.",
  },
  {
    number: "03",
    title: "Managed Delivery",
    description:
      "We coordinate projects and help ensure agreed expectations are met.",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell Us What You Need",
    description: "Share your requirement, budget and expectations.",
  },
  {
    number: "02",
    title: "We Find the Right Solution",
    description:
      "We identify suitable professionals, suppliers or service providers.",
  },
  {
    number: "03",
    title: "We Coordinate Everything",
    description:
      "We manage delivery end-to-end, or introduce the right partners for direct work.",
  },
  {
    number: "04",
    title: "Get Your Work Done",
    description: "Receive the agreed service, product or completed project.",
  },
];

const benefits = [
  {
    number: "01",
    title: "Multiple Services, One Partner",
    description:
      "Coordinate technology, creative, operations, procurement, staffing, and infrastructure requirements through a single relationship.",
  },
  {
    number: "02",
    title: "Experience & Portfolio Evaluation",
    description:
      "We evaluate providers based on their experience, portfolio, capabilities and suitability before recommending them.",
  },
  {
    number: "03",
    title: "Transparent Communication",
    description:
      "Clear expectations, structured quotation review, and straightforward updates throughout the engagement.",
  },
  {
    number: "04",
    title: "Flexible Service Models",
    description:
      "Choose Managed Project Delivery (primary end-to-end execution) or Professional Network Access (structured partner introductions).",
  },
  {
    number: "05",
    title: "Dedicated Project Coordination",
    description:
      "Save internal bandwidth by letting our team manage vendor follow-ups, milestones, and alignment.",
  },
  {
    number: "06",
    title: "Solutions for Individuals and Businesses",
    description:
      "Built to support personal requirements (B2C) as well as growing enterprises and procurement teams (B2B).",
  },
];

export default function HomePage() {
  return (
    <>
      {/* SECTION 1 — FULL-VIEWPORT DARK HERO */}
      <Hero />

      {/* SECTION 2 — CLEAN WHITE MANIFESTO STATEMENT */}
      <section className="border-b border-ink-900/10 bg-[#D6DDE6] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-900">
                Overview
              </p>
              <h2 className="text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink-900 sm:text-5xl">
                Everything You Need, Under One Roof.
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-ink-700 sm:text-lg">
                Finding reliable service providers should not be complicated. We
                bring customers, businesses and skilled professionals together
                through a single structured platform. Online services available
                across India. Location-based services subject to partner
                availability—whether you need a single service or complete
                project management.
              </p>
            </div>

            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <Image
                src="/images/illustrations/bridge.png"
                alt="Cut-paper illustration of two people connected across a Signal Emerald bridge representing Between You"
                width={851}
                height={381}
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="h-auto w-full max-w-[460px] object-contain"
              />
            </div>
          </div>

          <Scroll3DReveal>
            <div className="mt-16 grid grid-cols-1 divide-y divide-ink-900/10 border-t border-ink-900/10 md:grid-cols-3 md:divide-x md:divide-y-0">
              {valueCards.map((card) => (
                <div key={card.title} className="py-8 md:px-8 md:first:pl-0 md:last:pr-0">
                  <span className="text-xs font-semibold tabular-nums tracking-[0.14em] text-navy-900">
                    {card.number}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-ink-900">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-700">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </Scroll3DReveal>
        </div>
      </section>

      {/* SECTION 3 — FULL-BLEED DARK CAPABILITIES INDEX */}
      <section id="services" className="bg-[#0D1117] py-20 text-white sm:py-24 lg:py-32">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-whatsapp-400">
                Capabilities
              </p>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
                Solutions for Every Requirement.
              </h2>
            </div>
            <Link
              href="/services"
              className="group editorial-line-link inline-flex items-center gap-2 self-start text-[11px] font-semibold uppercase tracking-[0.14em] text-white md:self-auto"
            >
              <span>Browse All Services</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <Scroll3DReveal>
            <ServiceSpotlightShowcase />
          </Scroll3DReveal>
        </div>
      </section>

      {/* SECTION 4 — CLEAN WHITE EXECUTION PROCESS */}
      <section id="how-it-works" className="border-b border-ink-900/10 bg-[#D6DDE6] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-900">
                Process
              </p>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-ink-900 sm:text-5xl">
                From Requirement to Result. Made Simple.
              </h2>
            </div>
            <Link
              href="/how-it-works"
              className="group editorial-line-link inline-flex items-center gap-2 self-start text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-900 md:self-auto"
            >
              <span>Detailed Workflow</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <Scroll3DReveal>
            <WorkflowAnimation steps={steps} headingLevel="h3" />
          </Scroll3DReveal>
        </div>
      </section>

      {/* SECTION 5 — COMPACT ENGAGEMENT MODELS SPLIT */}
      <section className="border-b border-ink-900/10 bg-[#E1E7EF]">
        <div className="mx-auto w-full max-w-[1280px] px-6 pb-8 pt-16 sm:px-10 lg:px-12 lg:pt-20">
          <div className="max-w-none space-y-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-900">
              Engagement Models
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-ink-900 sm:text-4xl">
              Two Ways to Work With Us
            </h2>
          </div>
        </div>
        <EngagementModelsGrid />
      </section>

      {/* SECTION 6 — CLEAN WHITE HAIRLINE INDEX GRID */}
      <section className="border-b border-ink-900/10 bg-[#D6DDE6] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-900">
              Our Commitment
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-ink-900 sm:text-5xl">
              Why Work With Us?
            </h2>
          </div>

          <Scroll3DReveal>
            <div className="mt-14 grid grid-cols-1 gap-px border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="bg-[#E1E7EF] p-8 transition-colors hover:bg-[#CBD3DF]"
                >
                  <span className="text-xs font-semibold tabular-nums tracking-[0.14em] text-navy-900">
                    {benefit.number}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-ink-900">
                    {benefit.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-700">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </Scroll3DReveal>
        </div>
      </section>

      {/* SECTION 7 — PARTNER NETWORK EDITORIAL STRIP */}
      <section className="bg-[#CBD3DF] py-20 sm:py-24">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="max-w-2xl space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-900">
                  Partner Network
                </p>
                <h2 className="text-3xl font-semibold tracking-[-0.03em] text-ink-900 sm:text-4xl">
                  Grow Your Business With Us.
                </h2>
                <p className="text-base leading-relaxed text-ink-700">
                  Are you a freelancer, agency, manufacturer, supplier, contractor
                  or professional service provider? Partner with us to discover
                  new business opportunities and connect with potential customers.
                </p>
              </div>
              <Link
                href="/become-a-partner"
                className="group inline-flex shrink-0 items-center gap-3 border border-navy-950 bg-navy-950 px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-navy-900"
              >
                <span>Become a Partner</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <Image
                src="/images/illustrations/strategist.png"
                alt="Cut-paper illustration of a strategist presenting growth metrics with a Signal Emerald upward arrow"
                width={485}
                height={479}
                sizes="(max-width: 1024px) 260px, 320px"
                className="h-auto w-full max-w-[300px] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — FULL-BLEED FINAL CTA */}
      <CTASection />
    </>
  );
}
