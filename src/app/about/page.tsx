import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { EngagementModelsGrid } from "@/components/EngagementModelsGrid";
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

const pillars = [
  {
    number: "01",
    title: "Our Mission",
    body: "To give individuals and businesses across India one dependable partner they can approach for online requirements across the country and location-based requirements subject to partner availability—without starting from scratch every time.",
  },
  {
    number: "02",
    title: "Our Vision",
    body: "To build a dependable India-wide business solutions network where online services are available nationwide and every partner recommendation follows clear evaluation of experience, portfolio, capabilities, and suitability.",
  },
  {
    number: "03",
    title: "Our Approach",
    body: "We start by listening carefully to your requirement, budget, and timeline. Rather than forcing a one-size-fits-all vendor, we match your scope with suitable execution partners and align on deliverables before work begins.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Full-Bleed Dark Hero */}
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
        <div className="relative mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-whatsapp-400">
                About {siteConfig.companyName}
              </p>
              <h1 className="text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
                Making Business Connections Simple.
              </h1>
              <p className="text-base leading-relaxed text-[#E5E7EB]/90 sm:text-lg">
                We believe getting things done should be simple. Businesses and
                individuals often spend unnecessary time searching for
                suppliers, professionals and service providers. Our goal is to
                simplify that process by connecting requirements with the right
                execution partners.
              </p>
              <p className="text-sm leading-relaxed text-muted-blue-200 sm:text-base">
                Your Requirements. Our Connections. Better Solutions. Online
                services available across India. Location-based services subject
                to partner availability—we evaluate providers based on their
                experience, portfolio, capabilities and suitability before
                recommending them.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="image-shine-sweep relative aspect-[16/10] w-full overflow-hidden border border-white/20 bg-[#090C11]">
                <Image
                  src="/images/about-coordination.jpg?v=4"
                  alt="Between You branded hardcover book and workspace featuring the six-bar logo in obsidian slate and signal emerald"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical White Mission / Vision / Approach */}
      <section className="border-b border-ink-900/10 bg-[#D6DDE6] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <div className="mb-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-900">
                Direction &amp; Clarity
              </p>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-ink-900 sm:text-4xl">
                Built to Simplify Every Connection.
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-ink-700 sm:text-base">
                From nationwide online services to location-based execution
                subject to partner availability, our focus is clear
                communication, structured evaluation, and dependable delivery.
              </p>
            </div>
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <Image
                src="/images/illustrations/vision.png"
                alt="Cut-paper illustration of a leader looking through a telescope over slate hills with a Signal Emerald horizon"
                width={823}
                height={643}
                sizes="(max-width: 1024px) 280px, 340px"
                className="h-auto w-full max-w-[330px] object-contain"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y divide-ink-900/10 border-y border-ink-900/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {pillars.map((item) => (
              <div
                key={item.title}
                className="py-10 md:px-10 md:first:pl-0 md:last:pr-0"
              >
                <span className="text-xs font-semibold tabular-nums tracking-[0.14em] text-navy-900">
                  {item.number}
                </span>
                <h2 className="mt-4 text-2xl font-semibold tracking-[-0.025em] text-ink-900">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-700 sm:text-base">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Model Split */}
      <section className="bg-[#E1E7EF]">
        <div className="mx-auto w-full max-w-[1280px] px-6 pb-8 pt-16 sm:px-10 lg:px-12 lg:pt-20">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-900">
                Transparency First
              </p>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-ink-900 sm:text-5xl">
                Our Business Model
              </h2>
              <p className="text-base leading-relaxed text-ink-700">
                We are not a traditional single-specialty agency, nor an open
                classifieds board. We operate a structured network of service
                providers, suppliers, manufacturers, agencies, and professionals,
                offering two transparent ways to engage.
              </p>
            </div>
            <div className="flex flex-wrap gap-6">
              <Link
                href="/services"
                className="group editorial-line-link inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-900"
              >
                <span>Explore Services</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
              <Link
                href="/how-it-works"
                className="group editorial-line-link inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-900/75 hover:text-navy-900"
              >
                <span>How It Works</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
        <EngagementModelsGrid />
      </section>

      <CTASection />
    </>
  );
}
