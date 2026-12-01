import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { ServiceIcon } from "@/components/ServiceIcon";
import type { ServiceCategory } from "@/data/services";
import { buildServiceWhatsAppUrl } from "@/lib/whatsapp";

interface ServiceCardProps {
  category: ServiceCategory;
}

export function ServiceCard({ category }: ServiceCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-muted-blue-100 bg-white shadow-[0_12px_34px_-14px_rgba(30,58,95,0.12)] transition-colors duration-200 hover:border-muted-blue-200 hover:shadow-[0_20px_44px_-16px_rgba(30,58,95,0.2)]">
      {/* MOBILE-ONLY CARD DESIGN (< md): Compact, native-feeling, zero fade animation */}
      <div className="flex flex-col p-4 md:hidden">
        {/* Compact Header Row: Thumbnail + Title & Description */}
        <div className="flex items-start gap-3.5">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-muted-blue-100 bg-muted-blue-50">
            <Image
              src={category.image}
              alt={category.imageAlt}
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-blue-700">
              <ServiceIcon iconKey={category.icon} className="h-3.5 w-3.5" />
              <span>{category.shortTitle}</span>
            </div>
            <h3 className="mt-0.5 text-base font-bold leading-snug tracking-tight text-ink-900">
              <Link href={`/services/${category.slug}`}>{category.title}</Link>
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-ink-700 line-clamp-2">
              {category.description}
            </p>
          </div>
        </div>

        {/* Equal-Size 2-Column Service Grid */}
        <div className="mt-3.5">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-400">
            Tap any service for WhatsApp enquiry
          </p>
          <div className="grid grid-cols-2 auto-rows-fr gap-2">
            {category.services.map((service) => (
              <a
                key={service}
                href={buildServiceWhatsAppUrl(service, category.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full min-h-[42px] items-center justify-between gap-1.5 rounded-xl border border-muted-blue-100 bg-muted-blue-50/70 px-2.5 py-2 text-[11px] font-medium leading-tight text-ink-900 shadow-[0_2px_6px_-2px_rgba(30,58,95,0.06)] hover:border-whatsapp-500/40 hover:bg-whatsapp-50 hover:text-whatsapp-800"
              >
                <span className="line-clamp-2">{service}</span>
                <MessageCircle
                  className="h-3 w-3 shrink-0 text-whatsapp-600"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Mobile Action Bar */}
        <div className="mt-4 space-y-2 border-t border-muted-blue-100/80 pt-3.5">
          <div className="grid grid-cols-2 gap-2">
            <Link
              href={`/services/${category.slug}`}
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-muted-blue-200 bg-white px-3 py-2.5 text-xs font-semibold text-ink-900 hover:bg-muted-blue-50 hover:text-muted-blue-700"
            >
              View Details
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href={`/contact?category=${encodeURIComponent(category.title)}#enquiry-form`}
              className="inline-flex items-center justify-center rounded-xl bg-muted-blue-700 px-3 py-2.5 text-xs font-semibold text-white hover:bg-muted-blue-600"
            >
              Request Service
            </Link>
          </div>
          <a
            href={buildServiceWhatsAppUrl(category.title)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-whatsapp-600 px-3 py-2.5 text-xs font-semibold text-white ring-1 ring-whatsapp-500/40 hover:bg-whatsapp-700"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            WhatsApp Enquiry — {category.shortTitle}
          </a>
        </div>
      </div>

      {/* DESKTOP / TABLET CARD DESIGN (>= md): Unchanged layout, no image fade */}
      <div className="hidden md:flex md:flex-1 md:flex-col">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted-blue-50">
          <Image
            src={category.image}
            alt={category.imageAlt}
            fill
            sizes="(max-width: 1280px) 50vw, 33vw"
            className="object-cover"
          />
          <div className="absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-muted-blue-100 bg-white text-muted-blue-700 shadow-xs">
            <ServiceIcon iconKey={category.icon} className="h-5 w-5" />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg font-bold tracking-tight text-ink-900">
            <Link
              href={`/services/${category.slug}`}
              className="transition-colors hover:text-muted-blue-700"
            >
              {category.title}
            </Link>
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-ink-700">
            {category.description}
          </p>

          <div className="mt-5 flex-1">
            <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-400">
              Partner-Executed Services (Click to enquire on WhatsApp)
            </p>
            <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {category.services.map((service) => (
                <li key={service}>
                  <a
                    href={buildServiceWhatsAppUrl(service, category.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Enquire about ${service} on WhatsApp`}
                    className="flex items-center justify-between gap-1.5 rounded-md border border-slate-100 bg-slate-50/70 px-2.5 py-1.5 text-xs font-medium text-ink-900/85 transition-colors hover:border-whatsapp-500/40 hover:bg-whatsapp-50 hover:text-whatsapp-800"
                  >
                    <span className="truncate">{service}</span>
                    <MessageCircle
                      className="h-3 w-3 shrink-0 text-whatsapp-600"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 border-t border-muted-blue-100/80 pt-5">
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href={`/services/${category.slug}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-muted-blue-200 bg-white px-3 py-2.5 text-xs font-semibold text-ink-900 transition-colors hover:border-muted-blue-300 hover:bg-muted-blue-50 hover:text-muted-blue-700"
              >
                View Details
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href={`/contact?category=${encodeURIComponent(category.title)}#enquiry-form`}
                className="inline-flex items-center justify-center rounded-lg bg-muted-blue-700 px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-muted-blue-600"
              >
                Request This Service
              </Link>
            </div>

            <a
              href={buildServiceWhatsAppUrl(category.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-whatsapp-500/35 bg-whatsapp-50 px-3 py-2 text-xs font-semibold text-whatsapp-700 transition-colors hover:bg-whatsapp-600 hover:border-whatsapp-600 hover:text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              WhatsApp Enquiry — {category.shortTitle}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
