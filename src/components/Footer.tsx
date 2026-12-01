import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { siteConfig } from "@/config/site";
import { serviceCategories } from "@/data/services";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-muted-blue-100 bg-navy-950 text-muted-blue-100">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Description */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <BrandLogo variant="light" />
            </Link>
            <p className="text-sm leading-relaxed text-muted-blue-200/90 max-w-sm">
              {siteConfig.description}
            </p>
            <p className="text-xs font-medium text-muted-blue-300">
              Your Requirements. Our Connections. Better Solutions.
            </p>
            <p className="text-xs text-muted-blue-200/80">
              Currently operating across Gujarat — expanding across India.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted-blue-200/85 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white mb-4">
              Service Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {serviceCategories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/services/${category.slug}`}
                    className="text-muted-blue-200/85 transition-colors hover:text-white"
                  >
                    {category.title}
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
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-whatsapp-500"
                >
                  <MessageCircle className="h-4 w-4 text-whatsapp-500 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Consultation</span>
                </a>
              </li>
              <li>
                <a
                  href={buildMailtoUrl()}
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-muted-blue-300 break-all"
                >
                  <Mail className="h-4 w-4 text-muted-blue-300 shrink-0" aria-hidden="true" />
                  <span>{siteConfig.businessEmail}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-slate-400">
                <MapPin className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                <span>Operating Region: {siteConfig.location}</span>
              </li>
            </ul>
            <div className="pt-2">
              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-muted-blue-700 hover:border-muted-blue-700"
              >
                Get a Free Consultation
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-muted-blue-400/20 pt-8 text-xs text-muted-blue-200/80 sm:flex-row sm:items-center">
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
