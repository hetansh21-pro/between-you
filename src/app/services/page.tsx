import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
      <section className="border-b border-slate-200/70 bg-transparent py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-blue-700">
              Multi-Industry Solutions
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
              Solutions for Every Requirement.
            </h1>
            <p className="text-base leading-relaxed text-ink-700 sm:text-lg">
              Your Requirements. Our Connections. Better Solutions. Online
              services available across India. Location-based services subject
              to partner availability. We evaluate providers based on their
              experience, portfolio, capabilities and suitability before
              recommending them.
            </p>
            <div className="pt-1">
              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center gap-2 text-sm font-semibold text-muted-blue-700 hover:text-muted-blue-800"
              >
                Need multiple services bundled together? Request a custom consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-transparent py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ServicesExplorer categories={serviceCategories} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
