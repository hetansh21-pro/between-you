import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Handshake,
  Layers,
  MessageSquare,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
  Users,
} from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { Hero } from "@/components/Hero";
import { Scroll3DReveal } from "@/components/Scroll3DReveal";
import { ServiceGrid } from "@/components/ServiceGrid";
import { serviceCategories } from "@/data/services";

const valueCards = [
  {
    title: "One Point of Contact",
    description: "One place to discuss all your requirements.",
    icon: MessageSquare,
  },
  {
    title: "Trusted Execution Partners",
    description: "We identify suitable service providers and professionals.",
    icon: UserCheck,
  },
  {
    title: "Managed Delivery",
    description:
      "We coordinate projects and help ensure agreed expectations are met.",
    icon: ClipboardCheck,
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
      "We help with quotations, communication and project coordination according to the selected service model.",
  },
  {
    number: "04",
    title: "Get Your Work Done",
    description: "Receive the agreed service, product or completed project.",
  },
];

const benefits = [
  {
    title: "Multiple Services, One Partner",
    description:
      "Coordinate technology, creative, operations, procurement, staffing, and infrastructure requirements through a single relationship.",
    icon: Layers,
  },
  {
    title: "Carefully Selected Service Providers",
    description:
      "We match your scope against relevant specialists, agencies, manufacturers, or contractors—starting across Gujarat as we grow nationwide.",
    icon: ShieldCheck,
  },
  {
    title: "Transparent Communication",
    description:
      "Clear expectations, structured quotation review, and straightforward updates throughout the engagement.",
    icon: MessageSquare,
  },
  {
    title: "Flexible Service Models",
    description:
      "Choose between direct partner introductions (Brokerage) or full coordination (Managed Service).",
    icon: SlidersHorizontal,
  },
  {
    title: "Dedicated Project Coordination",
    description:
      "Save internal bandwidth by letting our team manage vendor follow-ups, milestones, and alignment.",
    icon: Compass,
  },
  {
    title: "Solutions for Individuals and Businesses",
    description:
      "Built to support personal requirements (B2C) as well as growing enterprises and procurement teams (B2B).",
    icon: Users,
  },
];

export default function HomePage() {
  return (
    <>
      {/* SECTION 1 — HERO */}
      <Hero />

      {/* SECTION 2 — INTRODUCTION */}
      <section className="border-b border-slate-200/70 bg-transparent py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-blue-700">
              How We Help
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              Everything You Need, Under One Roof.
            </h2>
            <p className="text-base leading-relaxed text-ink-700 sm:text-lg">
              Finding reliable service providers should not be complicated. We
              bring customers, businesses and skilled professionals together
              through one trusted platform. Currently serving clients across
              Gujarat—with plans to expand across India—we help you find the
              right solution, whether you need a single service or complete
              project management.
            </p>
          </div>

          <Scroll3DReveal>
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {valueCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-xl border border-muted-blue-100 bg-white shadow-[0_12px_34px_-14px_rgba(30,58,95,0.12)] p-7 transition-all duration-300  hover:border-muted-blue-300"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-muted-blue-100 bg-white text-muted-blue-700">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-ink-900">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-700">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </Scroll3DReveal>
        </div>
      </section>

      {/* SECTION 3 — OUR SERVICES */}
      <section
        id="services"
        className="border-b border-slate-200/70 bg-transparent py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-blue-700">
                Our Services
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
                Solutions for Every Requirement.
              </h2>
              <p className="text-sm leading-relaxed text-ink-700 sm:text-base">
                Your Requirements. Our Connections. Better Solutions. Every
                service below is arranged through our network of execution
                partners—currently active across Gujarat, with expansion across
                India underway.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 self-start rounded-lg border border-muted-blue-200 bg-white px-4 py-2.5 text-sm font-semibold text-ink-900 transition-colors hover:bg-muted-blue-50 md:self-auto"
            >
              Browse All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 md:mt-12">
            <ServiceGrid categories={serviceCategories} />
          </div>
        </div>
      </section>

      {/* SECTION 4 — HOW IT WORKS */}
      <section
        id="how-it-works"
        className="border-b border-slate-200/70 bg-transparent py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-blue-700">
              Process
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              From Requirement to Result. Made Simple.
            </h2>
          </div>

          <Scroll3DReveal>
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <div
                  key={step.number}
                  className="relative flex flex-col rounded-xl border border-muted-blue-100 bg-white shadow-[0_12px_34px_-14px_rgba(30,58,95,0.12)] p-6 transition-all duration-300  hover:border-muted-blue-300"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-muted-blue-700 text-sm font-bold text-white shadow-xs">
                      {step.number}
                    </span>
                    {index < steps.length - 1 && (
                      <ArrowRight
                        className="hidden h-4 w-4 text-slate-300 lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="mt-5 text-base font-bold text-ink-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </Scroll3DReveal>

          <div className="mt-8">
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 text-sm font-semibold text-muted-blue-700 transition-colors hover:text-muted-blue-800"
            >
              See detailed workflow &amp; engagement models
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 5 — TWO WAYS TO WORK WITH US */}
      <section className="border-b border-slate-200/70 bg-transparent py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-blue-700">
              Engagement Models
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              Two Ways to Work With Us
            </h2>
            <p className="text-base text-ink-700">
              Choose the level of involvement that fits your internal team,
              budget, and project complexity.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* CARD A — FIND A SERVICE PROVIDER (Brokerage Model) */}
            <div className="flex flex-col justify-between rounded-2xl border border-muted-blue-100 bg-white p-8 shadow-[0_14px_38px_-14px_rgba(30,58,95,0.12)] sm:p-10">
              <div className="space-y-4">
                <span className="inline-flex rounded-md border border-muted-blue-100 bg-muted-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink-900/85">
                  Brokerage Model
                </span>
                <h3 className="text-2xl font-bold tracking-tight text-ink-900">
                  Find a Service Provider
                </h3>
                <p className="text-base leading-relaxed text-ink-700">
                  Already know what you need? We can help you find the right
                  supplier, professional or service provider.
                </p>
                <ul className="space-y-2.5 pt-2 text-sm text-ink-900/85">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-muted-blue-700"
                      aria-hidden="true"
                    />
                    <span>
                      Direct introductions to vetted partners, suppliers, and
                      professionals
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-muted-blue-700"
                      aria-hidden="true"
                    />
                    <span>
                      Transparent referral or commission-based brokerage
                      structure
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-muted-blue-700"
                      aria-hidden="true"
                    />
                    <span>
                      Ideal when you want to manage execution directly once
                      connected
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <Link
                  href="/contact?model=Brokerage%20(Find%20a%20Partner)#enquiry-form"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-muted-blue-300 bg-white px-6 py-3 text-sm font-semibold text-muted-blue-700 transition-colors hover:bg-muted-blue-50 hover:border-muted-blue-400 hover:text-muted-blue-700"
                >
                  Find a Partner
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* CARD B — LET US MANAGE YOUR PROJECT (Managed Service Model) */}
            <div className="flex flex-col justify-between rounded-2xl border border-navy-900 bg-navy-900 p-8 text-white shadow-[0_18px_44px_-14px_rgba(19,37,64,0.32)] shadow-[0_18px_44px_-14px_rgba(19,37,64,0.32)] sm:p-10">
              <div className="space-y-4">
                <span className="inline-flex rounded-md border border-muted-blue-500/30 bg-muted-blue-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-blue-300">
                  Managed Service Model
                </span>
                <h3 className="text-2xl font-bold tracking-tight text-white">
                  Let Us Manage Your Project
                </h3>
                <p className="text-base leading-relaxed text-slate-300">
                  Want someone to handle everything? Share your requirement and
                  let our team coordinate the complete project.
                </p>
                <ul className="space-y-2.5 pt-2 text-sm text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-muted-blue-300"
                      aria-hidden="true"
                    />
                    <span>
                      Requirement scoping, partner selection, and single-point
                      coordination
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-muted-blue-300"
                      aria-hidden="true"
                    />
                    <span>
                      Milestone monitoring, quality checks, and consolidated
                      communication
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-muted-blue-300"
                      aria-hidden="true"
                    />
                    <span>
                      Ideal for multi-vendor work or busy teams needing full
                      delivery oversight
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <Link
                  href="/contact?model=Managed%20Service%20(Full%20Coordination)#enquiry-form"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-muted-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-muted-blue-600"
                >
                  Manage My Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — WHY CHOOSE US */}
      <section className="border-b border-slate-200/70 bg-transparent py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-blue-700">
              Our Commitment
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              Why Work With Us?
            </h2>
          </div>

          <Scroll3DReveal>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
                    className="rounded-xl border border-muted-blue-100 bg-white shadow-[0_12px_34px_-14px_rgba(30,58,95,0.12)] p-6 transition-all duration-300  hover:border-muted-blue-300"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-muted-blue-50 text-muted-blue-700">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-ink-900">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-700">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </Scroll3DReveal>
        </div>
      </section>

      {/* SECTION 7 — BECOME A PARTNER */}
      <section className="border-b border-slate-200/70 bg-transparent py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-muted-blue-100 bg-white p-8 shadow-[0_14px_38px_-14px_rgba(30,58,95,0.12)] sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-blue-700">
                <Handshake className="h-4 w-4" aria-hidden="true" />
                Partner Network
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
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
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-muted-blue-700 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-muted-blue-600"
            >
              Become a Partner
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 8 — FINAL CTA */}
      <CTASection />
    </>
  );
}
