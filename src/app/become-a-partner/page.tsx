import type { Metadata } from "next";
import { CheckCircle2, Handshake, MessageCircle } from "lucide-react";
import { PartnerForm } from "@/components/PartnerForm";
import { Scroll3DReveal } from "@/components/Scroll3DReveal";
import { siteConfig } from "@/config/site";
import { partnerCategories } from "@/data/services";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Become a Partner — Collaborate Across India",
  description: `Partner with ${siteConfig.companyName}. We collaborate with freelancers, agencies, manufacturers, wholesale suppliers, contractors, and recruitment partners across Gujarat and India.`,
  openGraph: {
    title: `Become a Partner | ${siteConfig.companyName}`,
    description:
      "Submit your capabilities to collaborate on incoming B2B and B2C client requirements across Gujarat and India.",
  },
};

export default function BecomeAPartnerPage() {
  const partnerWhatsAppHref = buildWhatsAppUrl(
    `Hello! I visited the Become a Partner page on ${siteConfig.companyName} and would like to discuss collaborating as a service partner.`
  );

  return (
    <>
      <section className="border-b border-slate-200/70 bg-transparent py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-blue-700">
              <Handshake className="h-4 w-4" aria-hidden="true" />
              Partner Network
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
              Let&apos;s Grow Together.
            </h1>
            <p className="text-base leading-relaxed text-ink-700 sm:text-lg">
              We collaborate with agencies, freelancers, manufacturers,
              suppliers, contractors and professionals who want to work with new
              clients and businesses.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-transparent py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Side Information */}
            <Scroll3DReveal className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-navy-950 bg-navy-950 p-7 text-white shadow-[0_18px_44px_-14px_rgba(19,36,94,0.36)]">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-whatsapp-600 text-white ring-1 ring-whatsapp-500/50">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-xl font-bold">
                  Quick Partner Desk on WhatsApp
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#E6ECFA]">
                  Prefer a direct introduction? Message our partner coordination
                  team on WhatsApp along with your company profile.
                </p>
                <a
                  href={partnerWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp-600 px-5 py-3 text-sm font-semibold text-white ring-1 ring-whatsapp-500/50 transition-colors hover:bg-whatsapp-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Discuss Partnership on WhatsApp
                </a>
              </div>

              <div className="rounded-2xl border border-muted-blue-100 bg-white p-7 shadow-[0_12px_34px_-14px_rgba(0,35,165,0.12)]">
                <h2 className="text-lg font-bold text-ink-900">
                  Who Can Apply
                </h2>
                <p className="mt-2 text-sm text-ink-700">
                  We are actively onboarding execution partners across Gujarat
                  and welcoming enquiries ahead of our expansion across India in
                  the following categories:
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {partnerCategories.map((category) => (
                    <span
                      key={category}
                      className="rounded-lg border border-muted-blue-100 bg-muted-blue-50/70 px-3 py-1.5 text-xs font-medium text-ink-900"
                    >
                      {category}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-muted-blue-100 bg-white p-7 shadow-[0_12px_34px_-14px_rgba(0,35,165,0.12)] space-y-4">
                <h2 className="text-lg font-bold text-ink-900">
                  How Partnership Works
                </h2>
                <ul className="space-y-3 text-sm text-ink-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-muted-blue-700"
                      aria-hidden="true"
                    />
                    <span>
                      We evaluate submissions based on domain experience,
                      service quality, and client fit.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-muted-blue-700"
                      aria-hidden="true"
                    />
                    <span>
                      Opportunities may be shared under either Brokerage
                      (direct referral/commission) or Managed Service
                      agreements.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-muted-blue-700"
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
