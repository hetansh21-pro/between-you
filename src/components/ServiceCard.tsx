import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MessageCircle } from "lucide-react";
import { ServiceIcon } from "@/components/ServiceIcon";
import type { ServiceCategory } from "@/data/services";
import { buildServiceWhatsAppUrl } from "@/lib/whatsapp";

interface ServiceCardProps {
  category: ServiceCategory;
}

export function ServiceCard({ category }: ServiceCardProps) {
  const isComingSoon = Boolean(category.comingSoon);
  const blurLayerClass = isComingSoon
    ? "pointer-events-none select-none blur-[4.5px] opacity-60"
    : "";

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-muted-blue-100 bg-white shadow-[0_14px_38px_-14px_rgba(0,35,165,0.12)] transition-colors duration-200 hover:border-muted-blue-200 hover:shadow-[0_20px_46px_-16px_rgba(0,35,165,0.18)]">
      {/* MOBILE-ONLY CARD DESIGN (< md): Clean white, equal 2-col pills */}
      <div
        aria-hidden={isComingSoon || undefined}
        className={`flex flex-col gap-4 p-4 md:hidden ${blurLayerClass}`}
      >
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
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-navy-900">
              <ServiceIcon iconKey={category.icon} className="h-3.5 w-3.5" />
              <span>{category.shortTitle}</span>
            </div>
            <h3 className="mt-0.5 text-base font-bold leading-snug tracking-tight text-ink-900">
              <Link href={`/services/${category.slug}`}>{category.title}</Link>
            </h3>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-700">
              {category.description}
            </p>
          </div>
        </div>

        {/* Equal-Size 2-Column Service Grid */}
        <div>
          <p className="mb-2 text-[11px] font-medium text-slate-500">
            Tap any service to enquire on WhatsApp
          </p>
          <div className="grid auto-rows-fr grid-cols-2 gap-2">
            {category.services.map((service) => (
              <a
                key={service}
                href={buildServiceWhatsAppUrl(service, category.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full min-h-[42px] items-center justify-between gap-1.5 rounded-xl border border-muted-blue-100 bg-muted-blue-50 px-2.5 py-2 text-[11px] font-medium leading-tight text-ink-900 hover:border-whatsapp-500/50 hover:bg-whatsapp-50 hover:text-whatsapp-700"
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
        <div className="space-y-2 border-t border-muted-blue-100 pt-3.5">
          <div className="grid grid-cols-2 gap-2">
            <Link
              href={`/services/${category.slug}`}
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-muted-blue-200 bg-white px-3 py-2.5 text-xs font-semibold text-navy-950 hover:bg-muted-blue-50"
            >
              View Details
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href={`/contact?category=${encodeURIComponent(category.title)}#enquiry-form`}
              className="inline-flex items-center justify-center rounded-xl bg-navy-900 px-3 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-navy-800"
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

      {/* DESKTOP / TABLET CARD DESIGN (>= md): Clean white, 100% readable list */}
      <div
        aria-hidden={isComingSoon || undefined}
        className={`hidden md:flex md:flex-1 md:flex-col ${blurLayerClass}`}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted-blue-50">
          <Image
            src={category.image}
            alt={category.imageAlt}
            fill
            sizes="(max-width: 1280px) 50vw, 33vw"
            className="object-cover"
          />
          <div className="absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-muted-blue-100 bg-white text-navy-900 shadow-sm">
            <ServiceIcon iconKey={category.icon} className="h-5 w-5" />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg font-bold tracking-tight text-ink-900">
            <Link
              href={`/services/${category.slug}`}
              className="transition-colors hover:text-navy-900"
            >
              {category.title}
            </Link>
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-ink-700">
            {category.description}
          </p>

          {/* Equal-Size 2-Column Service Grid — Full readable names, zero truncation */}
          <div className="mt-5 flex-1">
            <p className="mb-2.5 text-xs font-semibold text-navy-900">
              Services Included (Click to enquire)
            </p>
            <ul className="grid auto-rows-fr grid-cols-2 gap-2">
              {category.services.map((service) => (
                <li key={service} className="h-full">
                  <a
                    href={buildServiceWhatsAppUrl(service, category.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Enquire about ${service} on WhatsApp`}
                    className="group/item flex h-full min-h-[46px] items-center justify-between gap-1.5 rounded-xl border border-muted-blue-100 bg-muted-blue-50 px-3 py-2 text-xs font-medium leading-snug text-ink-900 transition-colors hover:border-whatsapp-500/50 hover:bg-whatsapp-50 hover:text-whatsapp-700"
                  >
                    <span>{service}</span>
                    <MessageCircle
                      className="h-3.5 w-3.5 shrink-0 text-whatsapp-600 opacity-85 transition-opacity group-hover/item:opacity-100"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Card Actions */}
          <div className="mt-6 flex flex-col gap-2.5 border-t border-muted-blue-100 pt-5">
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href={`/services/${category.slug}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-muted-blue-200 bg-white px-3 py-2.5 text-xs font-semibold text-navy-950 transition-colors hover:bg-muted-blue-50"
              >
                View Details
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href={`/contact?category=${encodeURIComponent(category.title)}#enquiry-form`}
                className="inline-flex items-center justify-center rounded-xl bg-navy-900 px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-navy-800"
              >
                Request This Service
              </Link>
            </div>

            <a
              href={buildServiceWhatsAppUrl(category.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp-600 px-3 py-2.5 text-xs font-semibold text-white ring-1 ring-whatsapp-500/40 transition-colors hover:bg-whatsapp-700"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              WhatsApp Enquiry — {category.shortTitle}
            </a>
          </div>
        </div>
      </div>

      {/* Coming Soon Overlay for future service categories */}
      {isComingSoon && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/45 p-5 backdrop-blur-[2px]">
          <div className="w-full max-w-[300px] rounded-2xl border border-muted-blue-200 bg-white/95 p-6 text-center shadow-[0_18px_40px_-14px_rgba(19,36,94,0.22)]">
            <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-xl border border-muted-blue-100 bg-muted-blue-50 text-navy-900">
              <ServiceIcon iconKey={category.icon} className="h-5 w-5" />
            </div>
            <div className="mt-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-muted-blue-200 bg-muted-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-900">
                <Clock className="h-3 w-3 text-whatsapp-600" aria-hidden="true" />
                Opening Soon
              </span>
            </div>
            <h3 className="mt-3 text-base font-bold tracking-tight text-ink-900 sm:text-lg">
              {category.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-700 sm:text-sm">
              We are not currently offering this service—we will open this
              division in the future soon.
            </p>
          </div>
        </div>
      )}
    </article>
  );
}
