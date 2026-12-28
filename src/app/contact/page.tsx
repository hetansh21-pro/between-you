import type { Metadata } from "next";
import Image from "next/image";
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
                Get in Touch
              </p>
              <h1 className="text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl lg:text-7xl">
                Have a Requirement? Let&apos;s Get It Done.
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#E5E7EB]/85 sm:text-lg lg:text-[19px]">
                Whether you need a single service provider or full project
                management, share your details below or message us directly on
                WhatsApp.
              </p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <a
                  href="#contact-section"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap border border-white bg-[#E1E7EF] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-950 transition-colors hover:bg-white"
                >
                  Send Requirement
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap border border-white/25 bg-transparent px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-white hover:bg-white/5"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <Image
                src="/images/illustrations/contact-channels.png?v=2"
                alt="Cut-paper illustration of phone, email envelope, chat bubble, and location pin representing Between You contact channels"
                width={755}
                height={414}
                sizes="(max-width: 1024px) 100vw, 42vw"
                priority
                className="h-auto w-full max-w-[500px] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="contact-section" className="scroll-mt-16 bg-[#D6DDE6] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Column — Direct Channels */}
            <Scroll3DReveal className="lg:col-span-5 space-y-6">
              <div className="border border-navy-950 bg-[#10151D] p-8 text-white">
                <h2 className="text-xl font-semibold tracking-[-0.02em]">
                  Fastest Response via WhatsApp
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#E5E7EB]/90">
                  Prefer a quick conversation? Start a WhatsApp chat directly
                  with our team to discuss your scope and budget.
                </p>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 border border-whatsapp-500 bg-whatsapp-600 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-whatsapp-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>

              <div className="border border-ink-900/12 bg-[#CBD3DF] p-8 space-y-5">
                <div>
                  <h2 className="text-lg font-semibold tracking-[-0.02em] text-ink-900">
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
                        Service Availability
                      </p>
                      <p className="mt-0.5 text-ink-700">
                        Online services available across India. Location-based
                        services subject to partner availability.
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
