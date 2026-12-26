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
      <div className="mx-auto w-full max-w-[1280px] px-6 py-16 sm:px-10 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Description */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <BrandLogo variant="light" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#E5E7EB]/85">
              We help businesses find reliable service providers, compare
              solutions and manage projects through one point of contact.
            </p>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
              Your Requirements. Our Connections. Better Solutions.
            </p>
            <p className="text-xs text-muted-blue-300">
              Online services available across India. Location-based services
              subject to partner availability.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-blue-300">
              Company
            </h3>
            <ul className="space-y-3 text-sm">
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
          <div className="lg:col-span-3">
            <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-blue-300">
              Service Categories
            </h3>
            <ul className="space-y-3 text-sm">
              {serviceCategories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/services/${category.slug}`}
                    className="inline-flex items-center gap-2 text-[#E5E7EB] transition-colors hover:text-white"
                  >
                    <span className="editorial-line-link">{category.title}</span>
                    {category.comingSoon && (
                      <span className="border border-white/20 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-blue-200">
                        Soon
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-blue-300">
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
                <span>Operating Region: {siteConfig.location}</span>
              </li>
            </ul>
            <div className="pt-2">
              <Link
                href="/contact#enquiry-form"
                className="group inline-flex items-center justify-center gap-2 whitespace-nowrap border border-white bg-[#E1E7EF] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-950 transition-colors hover:bg-[#CBD3DF]"
              >
                <span>Get a Free Consultation</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-[11px] uppercase tracking-[0.12em] text-muted-blue-300 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.companyName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-8">
            <Link href="/privacy-policy" className="editorial-line-link transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="editorial-line-link transition-colors hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
