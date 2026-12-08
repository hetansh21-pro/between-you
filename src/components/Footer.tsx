import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { siteConfig } from "@/config/site";
import { serviceCategories } from "@/data/services";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/15 bg-navy-950 text-[#E6ECFA]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Description */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <BrandLogo variant="light" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#E6ECFA]">
              We help businesses find reliable service providers, compare
              solutions and manage projects through one point of contact.
            </p>
            <p className="text-xs font-semibold text-white">
              Your Requirements. Our Connections. Better Solutions.
            </p>
            <p className="text-xs text-muted-blue-300">
              Online services available across India. Location-based services
              subject to partner availability.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-white">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#E6ECFA] transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Categories */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-white">
              Service Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {serviceCategories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/services/${category.slug}`}
                    className="inline-flex items-center gap-2 text-[#E6ECFA] transition-colors hover:text-white"
                  >
                    <span>{category.title}</span>
                    {category.comingSoon && (
                      <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-muted-blue-200">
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
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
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
                  <span>WhatsApp Consultation</span>
                </a>
              </li>
              <li>
                <a
                  href={buildMailtoUrl()}
                  className="inline-flex items-center gap-2.5 break-all text-[#E6ECFA] transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-muted-blue-300" aria-hidden="true" />
                  <span>{siteConfig.businessEmail}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-[#E6ECFA]">
                <MapPin className="h-4 w-4 shrink-0 text-muted-blue-300" aria-hidden="true" />
                <span>Operating Region: {siteConfig.location}</span>
              </li>
            </ul>
            <div className="pt-2">
              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center justify-center rounded-lg bg-white px-4 py-2 text-xs font-semibold text-navy-950 shadow-sm transition-colors hover:bg-[#F5F7FC]"
              >
                Get a Free Consultation
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-muted-blue-300 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.companyName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="transition-colors hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
