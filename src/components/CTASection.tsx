import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
    <section className="relative overflow-hidden border-t border-white/15 bg-[#0D1117] text-white">
      <div className="mx-auto w-full max-w-[1280px] px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="min-w-0 flex-1 max-w-3xl space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-whatsapp-400">
              Start a Conversation
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem]">
              {heading}
            </h2>
            <p className="text-base leading-relaxed text-[#E5E7EB]/85 sm:text-lg">
              {description}
            </p>
          </div>
          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap border border-whatsapp-500 bg-whatsapp-600 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-whatsapp-700"
            >
              <span>WhatsApp Us</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
            <Link
              href="/contact#enquiry-form"
              className="group inline-flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap border border-white bg-[#E1E7EF] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-950 transition-colors hover:bg-muted-blue-50"
            >
              <span>Send an Enquiry</span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
