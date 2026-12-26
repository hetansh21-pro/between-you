import type { Metadata } from "next";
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
      <section className="relative overflow-hidden bg-[#0D1117] py-20 text-white sm:py-24 lg:py-28">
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
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-whatsapp-400">
                Multi-Industry Solutions
              </p>
              <h1 className="text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
                Solutions for Every Requirement.
              </h1>
              <p className="text-base leading-relaxed text-[#E5E7EB]/85 sm:text-lg">
                Your Requirements. Our Connections. Better Solutions. Online
                services available across India. Location-based services subject
                to partner availability. We evaluate providers based on their
                experience, portfolio, capabilities and suitability before
                recommending them.
              </p>
            </div>
            <Link
              href="/contact#enquiry-form"
              className="group editorial-line-link inline-flex shrink-0 items-center gap-2 self-start text-[11px] font-semibold uppercase tracking-[0.14em] text-white lg:self-auto"
            >
              <span>Request a custom consultation</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#D6DDE6] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <ServicesExplorer categories={serviceCategories} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
