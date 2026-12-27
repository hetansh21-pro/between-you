import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { siteConfig } from "@/config/site";
import { serviceCategories } from "@/data/services";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/15 bg-[#090C11] text-[#E5E7EB]">
      <div className="mx-auto w-full max-w-[1280px] px-5 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-20">
        <div className="grid grid-cols-[0.72fr_1.28fr] gap-x-5 gap-y-9 border-b border-white/15 pb-10 sm:grid-cols-2 sm:gap-10 sm:pb-14 lg:grid-cols-12">
          {/* Brand & Description */}
          <div className="col-span-2 space-y-4 border-b border-white/10 pb-8 md:border-b-0 md:pb-0 lg:col-span-4 lg:space-y-5">
            <div className="space-y-2.5">
              <Link href="/" className="inline-block">
                <BrandLogo variant="light" />
              </Link>
              <p className="whitespace-nowrap text-[9.5px] font-semibold uppercase tracking-[0.05em] text-white sm:text-[10.5px] sm:tracking-[0.08em]">
                Your Requirements. Our Connections. Better Solutions.
              </p>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#E5E7EB]/85">
              We help businesses find reliable service providers, compare
              solutions and manage projects through one point of contact.
            </p>
            <p className="text-xs text-muted-blue-300">
              Online services available across India. Location-based services
              subject to partner availability.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-blue-300 sm:mb-5 sm:text-[11px]">
              Company
            </h3>
            <ul className="space-y-2.5 text-[13px] sm:space-y-3 sm:text-sm">
              {siteConfig.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="editorial-line-link text-[#E5E7EB] transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Categories */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-blue-300 sm:mb-5 sm:text-[11px]">
              Services
            </h3>
            <ul className="space-y-2.5 text-[13px] sm:space-y-3 sm:text-sm">
              {serviceCategories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/services/${category.slug}`}
                    className="flex items-center justify-between gap-2 text-[#E5E7EB] transition-colors hover:text-white"
                  >
                    <span className="editorial-line-link truncate leading-snug sm:whitespace-normal">
                      {category.shortTitle || category.title}
                    </span>
                    {category.comingSoon && (
                      <span className="shrink-0 border border-white/20 px-1.5 py-0.5 text-[8.5px] font-semibold uppercase tracking-wider text-muted-blue-200">
                        Soon
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 space-y-4 border-t border-white/10 pt-8 md:border-t-0 md:pt-0 lg:col-span-3">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-blue-300 sm:text-[11px]">
              Direct Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white transition-colors hover:text-whatsapp-400"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-whatsapp-400" aria-hidden="true" />
                  <span className="editorial-line-link">WhatsApp Consultation</span>
                </a>
              </li>
              <li>
                <a
                  href={buildMailtoUrl()}
                  className="inline-flex items-center gap-2.5 break-all text-[#E5E7EB] transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-muted-blue-300" aria-hidden="true" />
                  <span className="editorial-line-link">{siteConfig.businessEmail}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-[#E5E7EB]">
                <MapPin className="h-4 w-4 shrink-0 text-muted-blue-300" aria-hidden="true" />
                <span>{siteConfig.location}</span>
              </li>
            </ul>
            <div className="pt-2">
              <Link
                href="/contact#enquiry-form"
                className="group inline-flex w-full items-center justify-center gap-2 whitespace-nowrap border border-white bg-[#E1E7EF] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-950 transition-colors hover:bg-[#CBD3DF] sm:w-auto sm:py-2.5"
              >
                <span>Get a Free Consultation</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-center text-[10px] uppercase tracking-[0.12em] text-muted-blue-300 sm:mt-8 sm:flex-row sm:items-center sm:text-left sm:text-[11px]">
          <div className="flex flex-wrap items-center justify-center gap-6 sm:order-2 sm:gap-8">
            <Link href="/privacy-policy" className="editorial-line-link transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="editorial-line-link transition-colors hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
          <p className="sm:order-1">
            &copy; {currentYear} {siteConfig.companyName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
