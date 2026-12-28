import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Handshake, MessageCircle } from "lucide-react";
import { PartnerForm } from "@/components/PartnerForm";
import { Scroll3DReveal } from "@/components/Scroll3DReveal";
import { siteConfig } from "@/config/site";
import { partnerCategories } from "@/data/services";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Become a Partner — Collaborate Across India",
  description: `Partner with ${siteConfig.companyName}. We collaborate with freelancers, agencies, manufacturers, wholesale suppliers, contractors, and recruitment partners across India.`,
  openGraph: {
    title: `Become a Partner | ${siteConfig.companyName}`,
    description:
      "Submit your capabilities to collaborate on incoming B2B and B2C client requirements across India.",
  },
};

export default function BecomeAPartnerPage() {
  const partnerWhatsAppHref = buildWhatsAppUrl(
    `Hello! I visited the Become a Partner page on ${siteConfig.companyName} and would like to discuss collaborating as a service partner.`
  );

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
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-whatsapp-400">
                <Handshake className="h-4 w-4" aria-hidden="true" />
                <span>Partner Network</span>
              </div>
              <h1 className="text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl lg:text-7xl">
                Let&apos;s Grow Together.
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#E5E7EB]/85 sm:text-lg lg:text-[19px]">
                We collaborate with agencies, freelancers, manufacturers,
                suppliers, contractors and professionals who want to work with new
                clients and businesses.
              </p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <a
                  href="#partner-section"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap border border-white bg-[#E1E7EF] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-950 transition-colors hover:bg-white"
                >
                  Apply as Partner
                </a>
                <a
                  href={partnerWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap border border-white/25 bg-transparent px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-white hover:bg-white/5"
                >
                  WhatsApp Desk
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <Image
                src="/images/illustrations/partner-handshake.png?v=3"
                alt="Cut-paper illustration of two partners shaking hands"
                width={841}
                height={313}
                sizes="(max-width: 1024px) 100vw, 44vw"
                priority
                className="h-auto w-full max-w-[520px] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="partner-section" className="scroll-mt-16 bg-[#D6DDE6] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Side Information */}
            <Scroll3DReveal className="lg:col-span-5 space-y-6">
              <div className="border border-navy-950 bg-[#10151D] p-8 text-white">
                <h2 className="text-xl font-semibold tracking-[-0.02em]">
                  Quick Partner Desk on WhatsApp
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#E5E7EB]/90">
                  Prefer a direct introduction? Message our partner coordination
                  team on WhatsApp along with your company profile.
                </p>
                <a
                  href={partnerWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap border border-whatsapp-500 bg-whatsapp-600 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-whatsapp-700"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  WhatsApp Partner Desk
                </a>
              </div>

              <div className="border border-ink-900/12 bg-[#CBD3DF] p-8">
                <h2 className="text-lg font-semibold tracking-[-0.02em] text-ink-900">
                  Who Can Apply
                </h2>
                <p className="mt-2 text-sm text-ink-700">
                  We welcome execution partners across India for nationwide
                  online work and location-based regional requirements in the
                  following categories:
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {partnerCategories.map((category) => (
                    <span
                      key={category}
                      className="border border-ink-900/15 bg-[#E1E7EF] px-3 py-1.5 text-xs font-medium text-ink-900"
                    >
                      {category}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border border-ink-900/12 bg-[#E1E7EF] p-8 space-y-4">
                <h2 className="text-lg font-semibold tracking-[-0.02em] text-ink-900">
                  How Partnership Works
                </h2>
                <ul className="space-y-3 text-sm text-ink-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-navy-900"
                      aria-hidden="true"
                    />
                    <span>
                      We evaluate submissions based on domain experience,
                      service quality, and client fit.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-navy-900"
                      aria-hidden="true"
                    />
                    <span>
                      Opportunities may be shared under either Managed Project
                      Delivery (full team coordination) or Professional Network
                      Access (structured referral introductions).
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-navy-900"
                      aria-hidden="true"
                    />
                    <span>
                      Submitting this form does not automatically create an
                      exclusive agreement or guarantee project volume; our team
                      reaches out when relevant client scopes align.
                    </span>
                  </li>
                </ul>
              </div>
            </Scroll3DReveal>

            {/* Right Side Form */}
            <Scroll3DReveal delayMs={90} className="lg:col-span-7">
              <PartnerForm />
            </Scroll3DReveal>
          </div>
        </div>
      </section>
    </>
  );
}
