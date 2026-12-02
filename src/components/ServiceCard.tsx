import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Lock, MessageCircle } from "lucide-react";
import { ServiceIcon } from "@/components/ServiceIcon";
import type { ServiceCategory } from "@/data/services";
import { buildServiceWhatsAppUrl } from "@/lib/whatsapp";

interface ServiceCardProps {
  category: ServiceCategory;
}

function CardActions({
  category,
  compact = false,
}: {
  category: ServiceCategory;
  compact?: boolean;
}) {
  const isComingSoon = Boolean(category.comingSoon);

  return (
    <div
      className={
        compact
          ? "space-y-2 border-t border-muted-blue-100 pt-3.5"
          : "mt-6 flex flex-col gap-2.5 border-t border-muted-blue-100 pt-5"
      }
    >
      <div className={compact ? "grid grid-cols-2 gap-2" : "grid grid-cols-2 gap-2.5"}>
        <Link
          href={`/services/${category.slug}`}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-muted-blue-200 bg-white px-3 py-2.5 text-xs font-semibold text-navy-950 transition-colors hover:bg-muted-blue-50"
        >
          View Details
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>

        {isComingSoon ? (
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="inline-flex cursor-not-allowed items-center justify-center gap-1.5 rounded-xl border border-muted-blue-100 bg-slate-100 px-3 py-2.5 text-xs font-semibold text-slate-400"
          >
            <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Request Locked
          </button>
        ) : (
          <Link
            href={`/contact?category=${encodeURIComponent(category.title)}#enquiry-form`}
            className="inline-flex items-center justify-center rounded-xl bg-navy-900 px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-navy-800"
          >
            {compact ? "Request Service" : "Request This Service"}
          </Link>
        )}
      </div>

      {isComingSoon ? (
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-muted-blue-100 bg-slate-100 px-3 py-2.5 text-xs font-semibold text-slate-500"
        >
          <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Opening in Future Soon
        </button>
      ) : (
        <a
          href={buildServiceWhatsAppUrl(category.title)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp-600 px-3 py-2.5 text-xs font-semibold text-white ring-1 ring-whatsapp-500/40 transition-colors hover:bg-whatsapp-700"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          WhatsApp Enquiry — {category.shortTitle}
        </a>
      )}
    </div>
  );
}

function ComingSoonOverlayPill() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center p-3">
      <div className="inline-flex items-center gap-2 rounded-full border border-muted-blue-200 bg-white/95 px-4 py-2 text-xs font-bold text-ink-900 shadow-[0_10px_28px_-8px_rgba(19,36,94,0.22)] backdrop-blur-xs">
        <Lock className="h-3.5 w-3.5 shrink-0 text-navy-900" aria-hidden="true" />
        <span>We Will Open in Future Soon</span>
      </div>
    </div>
  );
}

export function ServiceCard({ category }: ServiceCardProps) {
  const isComingSoon = Boolean(category.comingSoon);

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border border-muted-blue-100 bg-white shadow-[0_14px_38px_-14px_rgba(0,35,165,0.12)] transition-[transform,border-color,box-shadow] duration-300 ease-out hover:border-muted-blue-200 hover:shadow-[0_20px_46px_-16px_rgba(0,35,165,0.18)] ${
        isComingSoon ? "" : "hover:-translate-y-1"
      }`}
    >
      {/* MOBILE-ONLY CARD DESIGN (< md) */}
      <div className="flex flex-col gap-4 p-4 md:hidden">
        <div className="flex items-start gap-3.5">
          <div className="image-shine-sweep relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-muted-blue-100 bg-muted-blue-50">
            <Image
              src={category.image}
              alt={category.imageAlt}
              fill
              sizes="64px"
              className={`object-cover ${isComingSoon ? "blur-[1.5px] opacity-80" : ""}`}
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-navy-900">
              <ServiceIcon iconKey={category.icon} className="h-3.5 w-3.5" />
              <span>{category.shortTitle}</span>
              {isComingSoon && (
                <span className="inline-flex items-center gap-1 rounded-full bg-muted-blue-50 px-2 py-0.5 text-[10px] font-bold tracking-normal text-navy-900">
                  <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                  Soon
                </span>
              )}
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
            {isComingSoon
              ? "Service opening in future soon"
              : "Tap any service to enquire on WhatsApp"}
          </p>
          <div className="relative">
            <div
              aria-hidden={isComingSoon || undefined}
              className={`grid auto-rows-fr grid-cols-2 gap-2 ${
                isComingSoon ? "pointer-events-none select-none blur-[3.5px] opacity-55" : ""
              }`}
            >
              {category.services.map((service) => (
                <a
                  key={service}
                  href={isComingSoon ? undefined : buildServiceWhatsAppUrl(service, category.title)}
                  target={isComingSoon ? undefined : "_blank"}
                  rel={isComingSoon ? undefined : "noopener noreferrer"}
                  tabIndex={isComingSoon ? -1 : undefined}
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
            {isComingSoon && <ComingSoonOverlayPill />}
          </div>
        </div>

        <CardActions category={category} compact />
      </div>

      {/* DESKTOP / TABLET CARD DESIGN (>= md) */}
      <div className="hidden md:flex md:flex-1 md:flex-col">
        <div className="image-shine-sweep relative aspect-[16/9] w-full overflow-hidden bg-muted-blue-50">
          <Image
            src={category.image}
            alt={category.imageAlt}
            fill
            sizes="(max-width: 1280px) 50vw, 33vw"
            className={`object-cover transition-transform duration-500 ease-out ${
              isComingSoon ? "blur-[2px] opacity-85" : "group-hover:scale-[1.03]"
            }`}
          />
          <div className="absolute left-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-muted-blue-100 bg-white text-navy-900 shadow-sm">
            <ServiceIcon iconKey={category.icon} className="h-5 w-5" />
          </div>
          {isComingSoon && (
            <span className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-muted-blue-200 bg-white/95 px-3 py-1 text-[11px] font-bold text-navy-900 shadow-xs">
              <Lock className="h-3 w-3" aria-hidden="true" />
              Opening Soon
            </span>
          )}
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

          {/* Equal-Size 2-Column Service Grid */}
          <div className="mt-5 flex-1">
            <p className="mb-2.5 text-xs font-semibold text-navy-900">
              {isComingSoon
                ? "Planned Services (Opening in Future)"
                : "Services Included (Click to enquire)"}
            </p>
            <div className="relative">
              <ul
                aria-hidden={isComingSoon || undefined}
                className={`grid auto-rows-fr grid-cols-2 gap-2 ${
                  isComingSoon ? "pointer-events-none select-none blur-[3.5px] opacity-55" : ""
                }`}
              >
                {category.services.map((service) => (
                  <li key={service} className="h-full">
                    <a
                      href={isComingSoon ? undefined : buildServiceWhatsAppUrl(service, category.title)}
                      target={isComingSoon ? undefined : "_blank"}
                      rel={isComingSoon ? undefined : "noopener noreferrer"}
                      tabIndex={isComingSoon ? -1 : undefined}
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
              {isComingSoon && <ComingSoonOverlayPill />}
            </div>
          </div>

          <CardActions category={category} />
        </div>
      </div>
    </article>
  );
}
