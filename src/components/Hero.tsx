import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Handshake,
  Layers,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const heroPillars = [
  {
    title: "Multi-Service",
    subtitle: "Tech, sourcing, staffing & ops",
    icon: Layers,
  },
  {
    title: "Brokerage Model",
    subtitle: "Direct partner & vendor match",
    icon: Handshake,
  },
  {
    title: "Managed Service",
    subtitle: "End-to-end delivery oversight",
    icon: ShieldCheck,
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-muted-blue-100/80 bg-transparent">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-22">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            {/* Regional Status Pill */}
            <p className="inline-flex items-center gap-2 rounded-full border border-muted-blue-200 bg-muted-blue-50 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-muted-blue-700 shadow-[0_4px_14px_-6px_rgba(43,82,130,0.2)]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="relative inline-flex h-2 w-2 rounded-full bg-muted-blue-700" />
              </span>
              Currently Serving Gujarat • Expanding Across India
            </p>

            {/* Two-Tone Eye-Catching Headline */}
            <h1 className="text-[2.15rem] font-bold leading-[1.12] tracking-tight text-ink-900 sm:text-5xl lg:text-[3.25rem]">
              Whatever You Need.
              <span className="mt-1 block text-muted-blue-700">
                We&apos;re Between You.
              </span>
            </h1>

            {/* Highlighted Tagline Callout */}
            <div className="inline-block rounded-r-xl border-l-4 border-muted-blue-700 bg-muted-blue-50/85 px-4 py-2.5 shadow-[0_4px_16px_-8px_rgba(43,82,130,0.18)]">
              <p className="text-xs font-semibold tracking-wide text-ink-900 sm:text-sm">
                Your Requirements. Our Connections. Better Solutions.
              </p>
            </div>

            <p className="max-w-xl text-sm leading-relaxed text-ink-700 sm:text-base lg:text-lg">
              From business operations and technology to sourcing and
              professional services, we connect individuals and businesses across
              Gujarat with trusted execution partners—and get the job done.
            </p>

            {/* Symmetrical Action Buttons */}
            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/services"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-muted-blue-700 px-5 py-3.5 text-sm font-semibold text-white shadow-[0_12px_26px_-8px_rgba(43,82,130,0.42)] hover:bg-muted-blue-600 sm:w-auto"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-muted-blue-200 bg-white px-4 py-3.5 text-sm font-semibold text-ink-900 shadow-[0_6px_18px_-6px_rgba(30,58,95,0.1)] hover:border-muted-blue-300 hover:bg-muted-blue-50 hover:text-muted-blue-700 sm:px-5"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-muted-blue-700"
                    aria-hidden="true"
                  />
                  <span>Talk to Team</span>
                </Link>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp-600 px-4 py-3.5 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(22,163,74,0.4)] ring-1 ring-whatsapp-500/40 hover:bg-whatsapp-700 sm:px-5"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            {/* 3 Crisp Soft-Shadow Value Cards */}
            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
              {heroPillars.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded-xl border border-muted-blue-100 bg-white p-3.5 shadow-[0_8px_22px_-10px_rgba(30,58,95,0.12)] sm:flex-col sm:gap-2"
                  >
                    <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted-blue-50 text-muted-blue-700">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-ink-900">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-ink-700">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column Visual */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-muted-blue-100 bg-white shadow-[0_22px_54px_-16px_rgba(30,58,95,0.2)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted-blue-50 sm:aspect-[4/3]">
                <Image
                  src="/images/hero-corporate.jpg"
                  alt="Business advisors collaborating in a modern daylight meeting room"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="border-t border-muted-blue-100 bg-white px-4 py-3.5 sm:px-6 sm:py-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-ink-900">
                    <CheckCircle2
                      className="h-4 w-4 text-muted-blue-700 shrink-0"
                      aria-hidden="true"
                    />
                    Serving Individuals (B2C) &amp; Businesses (B2B)
                  </span>
                  <span className="rounded-full bg-muted-blue-50 px-2.5 py-1 text-[11px] font-semibold text-muted-blue-700">
                    Active in Gujarat • Expanding Nationwide
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
