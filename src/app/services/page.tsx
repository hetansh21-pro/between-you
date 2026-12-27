import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { ServicesExplorer } from "@/components/ServicesExplorer";
import { siteConfig } from "@/config/site";
import { serviceCategories } from "@/data/services";

export const metadata: Metadata = {
  title: "Services — Business, Technology, Sourcing & Workforce Solutions",
  description: `Explore multi-industry business solutions arranged by ${siteConfig.companyName} across India: Technology, Creative & Marketing, Business Support, Supply & Procurement, Workforce, and Infrastructure.`,
  openGraph: {
    title: `Our Services | ${siteConfig.companyName}`,
    description:
      "Multi-service solutions across technology, marketing, business operations, manufacturing sourcing, recruitment, and infrastructure.",
  },
};

export default function ServicesPage() {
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
                Multi-Industry Solutions
              </p>
              <h1 className="text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl lg:text-7xl">
                Solutions for Every Requirement.
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#E5E7EB]/85 sm:text-lg lg:text-[19px]">
                Your Requirements. Our Connections. Better Solutions. Online
                services available across India. Location-based services subject
                to partner availability. We evaluate providers based on their
                experience, portfolio, capabilities and suitability before
                recommending them.
              </p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <Link
                  href="/contact#enquiry-form"
                  className="group inline-flex items-center justify-center gap-2 whitespace-nowrap border border-white bg-[#E1E7EF] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-950 transition-colors hover:bg-white"
                >
                  <span>Request Consultation</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </Link>
                <a
                  href="#service-categories"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap border border-white/25 bg-transparent px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-white hover:bg-white/5"
                >
                  Explore 6 Categories
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <Image
                src="/images/illustrations/hero-services.png"
                alt="Cut-paper illustration of 6 modular service tiles connected by flowing Signal Emerald ribbons"
                width={1044}
                height={350}
                sizes="(max-width: 1024px) 100vw, 44vw"
                priority
                className="h-auto w-full max-w-[540px] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="service-categories" className="scroll-mt-16 bg-[#D6DDE6] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <ServicesExplorer categories={serviceCategories} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
