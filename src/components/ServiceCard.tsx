"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronUp,
  Lock,
  MessageCircle,
  X,
} from "lucide-react";
import { ServiceIcon } from "@/components/ServiceIcon";
import type { ServiceCategory } from "@/data/services";
import { buildServiceWhatsAppUrl } from "@/lib/whatsapp";

interface ServiceCardProps {
  category: ServiceCategory;
}

function CardActions({ category }: { category: ServiceCategory }) {
  const isComingSoon = Boolean(category.comingSoon);

  return (
    <div className="flex flex-col gap-2 border-t border-muted-blue-100 bg-white p-4 sm:p-5">
      <div className="grid grid-cols-2 gap-2">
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
            Request Service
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
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border border-muted-blue-100 bg-white shadow-[0_10px_28px_-14px_rgba(0,35,165,0.09)] transition-[transform,border-color,box-shadow] duration-300 ease-out hover:border-muted-blue-200 hover:shadow-[0_14px_34px_-14px_rgba(0,35,165,0.13)] ${
        isComingSoon ? "" : "hover:-translate-y-1"
      }`}
    >
      {/* Upper Visual Stage: Image + Title + Subtitle (with Slide-Up Quick Services Overlay) */}
      <div className="relative flex flex-1 flex-col overflow-hidden">
        {/* Category Banner Image */}
        <div className="image-shine-sweep relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-muted-blue-50">
          <Image
            src={category.image}
            alt={category.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className={`object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isComingSoon ? "blur-[2px] opacity-85" : "group-hover:scale-[1.04]"
            }`}
          />
          <div className="absolute left-3.5 top-3.5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-muted-blue-100 bg-white text-navy-900 shadow-sm sm:left-4 sm:top-4 sm:h-10 sm:w-10">
            <ServiceIcon iconKey={category.icon} className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
          </div>
          {isComingSoon && (
            <span className="absolute right-3.5 top-3.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-muted-blue-200 bg-white/95 px-3 py-1 text-[11px] font-bold text-navy-900 shadow-xs sm:right-4 sm:top-4">
              <Lock className="h-3 w-3" aria-hidden="true" />
              Opening Soon
            </span>
          )}
        </div>

        {/* Resting Title + Subtitle Area */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <h3 className="text-lg font-bold tracking-tight text-ink-900">
              <Link
                href={`/services/${category.slug}`}
                className="transition-colors hover:text-navy-900"
              >
                {category.title}
              </Link>
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-700">
              {category.description}
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between gap-2 pt-2">
            {/* Desktop hover hint */}
            <span className="hidden items-center gap-1.5 text-xs font-semibold text-navy-900 md:inline-flex">
              <ChevronUp
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              {isComingSoon
                ? "Hover to preview future services"
                : `Hover for ${category.services.length} quick services`}
            </span>

            {/* Mobile/tablet tap trigger */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-muted-blue-200 bg-muted-blue-50 px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:bg-muted-blue-100 md:hidden"
            >
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              {isComingSoon ? "Preview Planned Services" : "Quick Services"}
            </button>

            {!isComingSoon && (
              <span className="rounded-full bg-[#15A82B]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#15A82B]">
                {category.services.length} Services
              </span>
            )}
          </div>
        </div>

        {/* Pure Bottom-to-Top / Top-to-Bottom Slide Quick Services Curtain (Desktop Hover / Focus + Mobile Tap) */}
        <div
          className={`absolute inset-0 z-20 flex flex-col justify-between border-t border-muted-blue-100 bg-white p-4 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform motion-reduce:transition-none sm:p-5 md:group-hover:translate-y-0 md:group-focus-within:translate-y-0 ${
            drawerOpen ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <div className="flex items-center justify-between gap-2 border-b border-muted-blue-100 pb-2.5">
            <div className="flex min-w-0 items-center gap-2">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-muted-blue-100 bg-muted-blue-50 text-navy-900">
                <ServiceIcon iconKey={category.icon} className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-ink-900">
                  {category.shortTitle}
                </p>
                <p className="text-[11px] font-medium text-navy-900">
                  {isComingSoon
                    ? "Planned Services (Opening Soon)"
                    : "Tap any service for WhatsApp"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label={`Close ${category.shortTitle} quick services`}
              className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-muted-blue-100 bg-white text-ink-700 hover:bg-muted-blue-50 md:hidden"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative mt-2.5 flex-1 overflow-y-auto pr-0.5">
            <ul
              aria-hidden={isComingSoon || undefined}
              className={`grid auto-rows-fr grid-cols-2 gap-1.5 sm:gap-2 ${
                isComingSoon ? "pointer-events-none select-none blur-[3.5px] opacity-55" : ""
              }`}
            >
              {category.services.map((service) => (
                <li key={service} className="h-full">
                  <a
                    href={
                      isComingSoon
                        ? undefined
                        : buildServiceWhatsAppUrl(service, category.title)
                    }
                    target={isComingSoon ? undefined : "_blank"}
                    rel={isComingSoon ? undefined : "noopener noreferrer"}
                    tabIndex={isComingSoon ? -1 : undefined}
                    title={`Enquire about ${service} on WhatsApp`}
                    className="group/item flex h-full min-h-[42px] items-center justify-between gap-1.5 rounded-xl border border-muted-blue-100 bg-muted-blue-50 px-2.5 py-1.5 text-[11px] font-medium leading-tight text-ink-900 transition-colors hover:border-whatsapp-500/50 hover:bg-whatsapp-50 hover:text-whatsapp-700 sm:text-xs"
                  >
                    <span className="line-clamp-2">{service}</span>
                    <MessageCircle
                      className="h-3 w-3 shrink-0 text-whatsapp-600 opacity-85 transition-opacity group-hover/item:opacity-100 sm:h-3.5 sm:w-3.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
            {isComingSoon && <ComingSoonOverlayPill />}
          </div>
        </div>
      </div>

      {/* Persistent Card Action Footer */}
      <CardActions category={category} />
    </article>
  );
}
