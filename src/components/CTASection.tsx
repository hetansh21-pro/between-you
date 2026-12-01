import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface CTASectionProps {
  heading?: string;
  description?: string;
  whatsappMessage?: string;
}

export function CTASection({
  heading = "Have a Requirement? Let's Get It Done.",
  description = "Tell us what you need. Our team will help you explore the right solution.",
  whatsappMessage,
}: CTASectionProps) {
  return (
    <section className="bg-muted-blue-700 text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-white/15 bg-navy-950/60 p-8 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.3)] sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {heading}
            </h2>
            <p className="text-base leading-relaxed text-slate-300">
              {description}
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-whatsapp-600 px-6 py-3.5 text-sm font-semibold text-white ring-1 ring-whatsapp-500/50 transition-colors hover:bg-whatsapp-700"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Us
            </a>
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white px-6 py-3.5 text-sm font-semibold text-ink-900 transition-colors hover:bg-muted-blue-50"
            >
              Send an Enquiry
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
