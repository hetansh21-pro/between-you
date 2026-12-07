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
import {
  BrokerageCardBg,
  HomePillarCardBg,
  ManagedCardBg,
} from "@/components/EngagementCardBg";
import { Hero } from "@/components/Hero";
import { Scroll3DReveal } from "@/components/Scroll3DReveal";
import { ServiceGrid } from "@/components/ServiceGrid";
import { WorkflowAnimation } from "@/components/WorkflowAnimation";
import { serviceCategories } from "@/data/services";

const valueCards = [
  {
    title: "One Point of Contact",
    description: "One place to discuss all your requirements.",
    icon: MessageSquare,
  },
  {
    title: "Evaluated Execution Partners",
    description:
      "We evaluate providers based on their experience, portfolio, capabilities and suitability before recommending them.",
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
    title: "Experience & Portfolio Evaluation",
    description:
      "We evaluate providers based on their experience, portfolio, capabilities and suitability before recommending them.",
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
              through a single structured platform. Online services available
              across India. Location-based services subject to partner
              availability—whether you need a single service or complete
              project management.
            </p>
          </div>

          <Scroll3DReveal>
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {valueCards.map((card, index) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="group relative overflow-hidden rounded-2xl border border-muted-blue-200/80 bg-gradient-to-br from-white via-[#FAFBFD] to-[#EEF3FF] p-7 shadow-[0_12px_34px_-14px_rgba(0,35,165,0.10)] transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-[#2548B8]/40 hover:shadow-[0_18px_42px_-16px_rgba(0,35,165,0.17)]"
                  >
                    <HomePillarCardBg index={index} />
                    <div className="relative z-10">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-muted-blue-200/80 bg-white text-muted-blue-700 shadow-2xs transition-colors duration-300 group-hover:border-navy-900 group-hover:bg-navy-900 group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 text-lg font-bold text-ink-900">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-700">
                        {card.description}
                      </p>
                    </div>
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
                service below is arranged through our network of evaluated
                execution partners—online services available across India, with
                location-based services subject to partner availability.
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
            <div className="mt-12">
              <WorkflowAnimation steps={steps} headingLevel="h3" />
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
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-muted-blue-200/80 bg-gradient-to-br from-white via-[#F9FBFF] to-[#EDF2FF] p-8 shadow-[0_14px_38px_-14px_rgba(0,35,165,0.12)] transition-[border-color,box-shadow] duration-300 hover:border-[#2548B8]/40 hover:shadow-[0_18px_44px_-16px_rgba(0,35,165,0.17)] sm:p-10">
              <BrokerageCardBg />
              <div className="relative z-10 space-y-4">
                <span className="inline-flex rounded-md border border-muted-blue-200/80 bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink-900/85 shadow-2xs">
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
                      Direct introductions to evaluated partners, suppliers, and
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

              <div className="relative z-10 mt-8 border-t border-muted-blue-200/60 pt-6">
                <Link
                  href="/contact?model=Brokerage%20(Find%20a%20Partner)#enquiry-form"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-muted-blue-300 bg-white/95 px-6 py-3 text-sm font-semibold text-muted-blue-700 transition-colors hover:border-muted-blue-400 hover:bg-muted-blue-50 hover:text-muted-blue-700"
                >
                  Find a Partner
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* CARD B — LET US MANAGE YOUR PROJECT (Managed Service Model) */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-navy-950 bg-gradient-to-br from-[#162B70] via-[#13245E] to-[#0B173D] p-8 text-white shadow-[0_18px_44px_-14px_rgba(19,36,94,0.36)] transition-[border-color,box-shadow] duration-300 hover:shadow-[0_22px_50px_-14px_rgba(19,36,94,0.44)] sm:p-10">
              <ManagedCardBg />
              <div className="relative z-10 space-y-4">
                <span className="inline-flex rounded-md border border-muted-blue-300/30 bg-muted-blue-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-blue-200">
                  Managed Service Model
                </span>
                <h3 className="text-2xl font-bold tracking-tight text-white">
                  Let Us Manage Your Project
                </h3>
                <p className="text-base leading-relaxed text-[#E6ECFA]">
                  Want someone to handle everything? Share your requirement and
                  let our team coordinate the complete project.
                </p>
                <ul className="space-y-2.5 pt-2 text-sm text-[#E6ECFA]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-whatsapp-400"
                      aria-hidden="true"
                    />
                    <span>
                      Requirement scoping, partner selection, and single-point
                      coordination
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-whatsapp-400"
                      aria-hidden="true"
                    />
                    <span>
                      Milestone monitoring, quality checks, and consolidated
                      communication
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-whatsapp-400"
                      aria-hidden="true"
                    />
                    <span>
                      Ideal for multi-vendor work or busy teams needing full
                      delivery oversight
                    </span>
                  </li>
                </ul>
              </div>

              <div className="relative z-10 mt-8 border-t border-white/15 pt-6">
                <Link
                  href="/contact?model=Managed%20Service%20(Full%20Coordination)#enquiry-form"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white bg-navy-950/70 px-6 py-3 text-sm font-semibold text-white shadow-sm backdrop-blur-xs transition-colors hover:bg-white/12"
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
                    className="rounded-xl border border-muted-blue-100 bg-white shadow-[0_12px_34px_-14px_rgba(0,35,165,0.12)] p-6 transition-all duration-300  hover:border-muted-blue-300"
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
          <div className="group relative flex flex-col items-start justify-between gap-8 overflow-hidden rounded-2xl border border-muted-blue-200/80 bg-gradient-to-br from-white via-[#F9FBFF] to-[#EDF2FF] p-8 shadow-[0_14px_38px_-14px_rgba(0,35,165,0.11)] transition-[border-color,box-shadow] duration-300 hover:border-[#2548B8]/40 hover:shadow-[0_20px_46px_-16px_rgba(0,35,165,0.16)] sm:p-12 lg:flex-row lg:items-center">
            {/* Top Brand Palette Strip */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#2548B8]/75 via-[#0033FC]/80 to-[#15A82B]/75"
            />

            {/* Soft Brand-Palette Corner Glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-12 -top-12 h-40 w-40 rounded-full bg-[#0033FC]/[0.06] blur-2xl transition-transform duration-500 group-hover:scale-110"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-10 -bottom-12 h-36 w-36 rounded-full bg-[#15A82B]/[0.07] blur-2xl transition-transform duration-500 group-hover:scale-110"
            />

            {/* Partner Network & Business Growth Geometric Background Graphic */}
            <svg
              viewBox="0 0 420 200"
              aria-hidden="true"
              className="pointer-events-none absolute right-2 bottom-0 h-44 w-auto opacity-[0.11] transition-all duration-500 group-hover:opacity-[0.17] group-hover:scale-[1.02] sm:right-6 sm:h-52"
            >
              {/* Network connection lines bridging partners */}
              <line x1="56" y1="142" x2="152" y2="96" stroke="#2548B8" strokeWidth="2.5" strokeDasharray="5 5" />
              <line x1="78" y1="54" x2="152" y2="96" stroke="#2548B8" strokeWidth="2.5" />
              <line x1="152" y1="96" x2="246" y2="74" stroke="#15A82B" strokeWidth="3" />
              <line x1="152" y1="96" x2="226" y2="148" stroke="#2548B8" strokeWidth="2.5" />

              {/* Ascending business growth bars */}
              <rect x="268" y="132" width="24" height="58" rx="4" fill="#2548B8" />
              <rect x="304" y="104" width="24" height="86" rx="4" fill="#0033FC" />
              <rect x="340" y="72" width="24" height="118" rx="4" fill="#15A82B" />
              <rect x="376" y="42" width="24" height="148" rx="4" fill="#0033FC" />

              {/* Growth trend arc */}
              <path
                d="M262 114 L316 84 L352 54 L388 22"
                fill="none"
                stroke="#15A82B"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M374 22 H388 V36"
                fill="none"
                stroke="#15A82B"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Partner network nodes */}
              <circle cx="78" cy="54" r="9" fill="#0033FC" />
              <circle cx="56" cy="142" r="8" fill="#2548B8" />
              <circle cx="152" cy="96" r="13" fill="#15A82B" />
              <circle cx="246" cy="74" r="9" fill="#0033FC" />
              <circle cx="226" cy="148" r="8" fill="#2548B8" />
            </svg>

            <div className="relative z-10 max-w-2xl space-y-3">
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
              className="relative z-10 inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-muted-blue-700 px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-muted-blue-600"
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
