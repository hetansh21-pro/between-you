import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Scroll3DReveal } from "@/components/Scroll3DReveal";
import { siteConfig } from "@/config/site";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact Us — Get a Free Consultation",
  description: `Contact ${siteConfig.companyName} via WhatsApp, email, or our requirement form to discuss technology, marketing, operations, sourcing, workforce, or infrastructure needs across India.`,
  openGraph: {
    title: `Contact Us | ${siteConfig.companyName}`,
    description:
      "Share your requirement with our coordination team via enquiry form, WhatsApp, or email.",
  },
};

interface ContactPageProps {
  searchParams: Promise<{
    category?: string;
    service?: string;
    model?: string;
  }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialCategory = params.category || "";
  const initialService = params.service || "";
  const initialModel = params.model || "";

  return (
    <>
      <section className="border-b border-slate-200/70 bg-transparent py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-blue-700">
              Get in Touch
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
              Have a Requirement? Let&apos;s Get It Done.
            </h1>
            <p className="text-base leading-relaxed text-ink-700 sm:text-lg">
              Whether you need a single service provider or full project
              management, share your details below or message us directly on
              WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-transparent py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Column — Direct Channels */}
            <Scroll3DReveal className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-navy-950 bg-navy-950 p-7 text-white shadow-[0_18px_44px_-14px_rgba(19,36,94,0.36)]">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-whatsapp-600 text-white ring-1 ring-whatsapp-500/50">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-xl font-bold">
                  Fastest Response via WhatsApp
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#E6ECFA]">
                  Prefer a quick conversation? Start a WhatsApp chat directly
                  with our team to discuss your scope and budget.
                </p>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-whatsapp-600 px-5 py-3 text-sm font-semibold text-white ring-1 ring-whatsapp-500/50 transition-colors hover:bg-whatsapp-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>

              <div className="rounded-2xl border border-muted-blue-100 bg-white shadow-[0_12px_34px_-14px_rgba(0,35,165,0.12)] p-7 space-y-5">
                <div>
                  <h2 className="text-lg font-bold text-ink-900">
                    Direct Contact Details
                  </h2>
                  <p className="mt-1 text-sm text-ink-700">
                    Reach out through whichever channel works best for you.
                  </p>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-muted-blue-700"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-ink-900">
                        Email Address
                      </p>
                      <a
                        href={buildMailtoUrl()}
                        className="mt-0.5 inline-block text-muted-blue-700 underline-offset-2 hover:underline break-all"
                      >
                        {siteConfig.businessEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-muted-blue-700"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-ink-900">
                        Current Service Region
                      </p>
                      <p className="mt-0.5 text-ink-700">
                        Gujarat, India — Currently serving individuals &amp;
                        businesses across Gujarat, with expansion across India
                        planned next.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Scroll3DReveal>

            {/* Right Column — Enquiry Form */}
            <Scroll3DReveal delayMs={90} className="lg:col-span-7">
              <ContactForm
                initialCategory={initialCategory}
                initialService={initialService}
                initialModel={initialModel}
              />
            </Scroll3DReveal>
          </div>
        </div>
      </section>
    </>
  );
}
