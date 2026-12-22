import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Eye, Layers, Target } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import {
  AboutPillarBg,
  BrokerageCardBg,
  ManagedCardBg,
} from "@/components/EngagementCardBg";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us — Business & Online Solutions Across India",
  description: `Learn how ${siteConfig.companyName} simplifies business sourcing, partner discovery, and managed project delivery. Online services available across India. Location-based services subject to partner availability.`,
  openGraph: {
    title: `About Us | ${siteConfig.companyName}`,
    description:
      "Your Requirements. Our Connections. Better Solutions. Online services available across India. Location-based services subject to partner availability.",
  },
};

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-slate-200/70 bg-transparent py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-blue-700">
                About {siteConfig.companyName}
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
                Making Business Connections Simple.
              </h1>
              <p className="text-base leading-relaxed text-ink-700 sm:text-lg">
                We believe getting things done should be simple. Businesses and
                individuals often spend unnecessary time searching for
                suppliers, professionals and service providers. Our goal is to
                simplify that process by connecting requirements with the right
                execution partners.
              </p>
              <p className="text-base leading-relaxed text-ink-700">
                Your Requirements. Our Connections. Better Solutions. Online
                services available across India. Location-based services subject
                to partner availability—we evaluate providers based on their
                experience, portfolio, capabilities and suitability before
                recommending them.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="group overflow-hidden rounded-2xl border border-muted-blue-100 bg-white shadow-xs">
                <div className="image-shine-sweep relative aspect-[16/9] w-full bg-muted-blue-50">
                  <Image
                    src="/images/about-coordination.jpg"
                    alt="Between You branded workspace featuring white, royal blue, deep navy, and emerald coordination visuals"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-opacity duration-500 group-hover:opacity-90"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Approach */}
      <section className="border-b border-slate-200/70 bg-transparent py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="group relative overflow-hidden rounded-2xl border border-muted-blue-200/80 bg-gradient-to-br from-white via-[#F9FBFF] to-[#EDF2FF] p-7 shadow-[0_12px_34px_-14px_rgba(0,35,165,0.10)] transition-[border-color,box-shadow] duration-300 hover:border-[#2548B8]/40 hover:shadow-[0_18px_40px_-16px_rgba(0,35,165,0.16)]">
              <AboutPillarBg kind="mission" />
              <div className="relative z-10">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-muted-blue-200/80 bg-white/95 text-muted-blue-700 shadow-2xs">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-5 text-xl font-bold text-ink-900">
                  Our Mission
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-700">
                  To give individuals and businesses across India one dependable
                  partner they can approach for online requirements across the
                  country and location-based requirements subject to partner
                  availability—without starting from scratch every time.
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border border-muted-blue-200/80 bg-gradient-to-br from-white via-[#F9FBFF] to-[#EDF2FF] p-7 shadow-[0_12px_34px_-14px_rgba(0,35,165,0.10)] transition-[border-color,box-shadow] duration-300 hover:border-[#2548B8]/40 hover:shadow-[0_18px_40px_-16px_rgba(0,35,165,0.16)]">
              <AboutPillarBg kind="vision" />
              <div className="relative z-10">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-muted-blue-200/80 bg-white/95 text-muted-blue-700 shadow-2xs">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-5 text-xl font-bold text-ink-900">
                  Our Vision
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-700">
                  To build a dependable India-wide business solutions network
                  where online services are available nationwide and every
                  partner recommendation follows clear evaluation of experience,
                  portfolio, capabilities, and suitability.
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border border-muted-blue-200/80 bg-gradient-to-br from-white via-[#F9FBFF] to-[#EDF2FF] p-7 shadow-[0_12px_34px_-14px_rgba(0,35,165,0.10)] transition-[border-color,box-shadow] duration-300 hover:border-[#2548B8]/40 hover:shadow-[0_18px_40px_-16px_rgba(0,35,165,0.16)]">
              <AboutPillarBg kind="approach" />
              <div className="relative z-10">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-muted-blue-200/80 bg-white/95 text-muted-blue-700 shadow-2xs">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-5 text-xl font-bold text-ink-900">
                  Our Approach
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-700">
                  We start by listening carefully to your requirement, budget, and
                  timeline. Rather than forcing a one-size-fits-all vendor, we
                  match your scope with suitable execution partners and align on
                  deliverables before work begins.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Business Model */}
      <section className="border-b border-slate-200/70 bg-transparent py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-blue-700">
              <Layers className="h-4 w-4" aria-hidden="true" />
              Transparency First
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              Our Business Model
            </h2>
            <p className="text-base leading-relaxed text-ink-700">
              We are not a traditional single-specialty agency, nor an open
              classifieds board. We operate a structured network of service
              providers, suppliers, manufacturers, agencies, and professionals,
              offering two transparent ways to engage.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="group relative overflow-hidden rounded-2xl border-2 border-[#2548B8]/40 bg-gradient-to-br from-white via-[#F9FBFF] to-[#EDF2FF] p-8 shadow-[0_16px_40px_-14px_rgba(0,35,165,0.15)] transition-[border-color,box-shadow] duration-300 hover:border-[#2548B8]/60 hover:shadow-[0_20px_48px_-16px_rgba(0,35,165,0.20)]">
              <ManagedCardBg variant="light" />
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-ink-900">
                    1. Managed Project Delivery
                  </h3>
                  <span className="inline-flex rounded-full bg-whatsapp-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    Primary · Most Popular
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-700">
                  Your Project. Our Team. One Point of Contact. Share your
                  requirements, budget, timeline, and expected deliverables and
                  let us handle complete execution—from selecting suitable
                  professionals to coordinating work, quality checks, and final
                  delivery.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-ink-900/85">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15A82B]" aria-hidden="true" />
                    <span>Dedicated coordination, quality checks &amp; milestone tracking</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15A82B]" aria-hidden="true" />
                    <span>Centralized communication &amp; post-delivery assistance options</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border border-muted-blue-200/80 bg-gradient-to-br from-white via-[#F9FBFF] to-[#EDF2FF] p-8 shadow-[0_14px_38px_-14px_rgba(0,35,165,0.12)] transition-[border-color,box-shadow] duration-300 hover:border-[#2548B8]/40 hover:shadow-[0_18px_44px_-16px_rgba(0,35,165,0.17)]">
              <BrokerageCardBg />
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-ink-900">
                  2. Professional Network Access
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-700">
                  The Right People for Your Next Project. Already know what you
                  need and prefer managing work yourself? Based on your required
                  service category and matching preferences, we conduct
                  portfolio screening and facilitate structured introductions.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-ink-900/85">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-muted-blue-700" aria-hidden="true" />
                    <span>Requirement-based matching &amp; portfolio screening</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-muted-blue-700" aria-hidden="true" />
                    <span>Transparent referral terms with optional coordination upgrades</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-lg bg-muted-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-muted-blue-600"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 rounded-lg border border-muted-blue-200 bg-white px-6 py-3 text-sm font-semibold text-ink-900 transition-colors hover:bg-muted-blue-50"
            >
              How It Works
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
