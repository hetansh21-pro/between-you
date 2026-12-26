"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/BrandLogo";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/15 bg-[#090C11]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between px-6 sm:px-10 lg:px-12">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          onClick={() => setMobileOpen(false)}
        >
          <BrandLogo variant="light" />
        </Link>

        {/* Minimal Uppercase Swiss Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
          {siteConfig.navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`editorial-line-link relative py-1 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "text-white"
                    : "text-muted-blue-200 hover:text-white"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[2px] h-[2px] bg-whatsapp-400"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center">
          <Link
            href="/contact#enquiry-form"
            className="group inline-flex items-center gap-2 border border-white/75 bg-transparent px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#E1E7EF] hover:text-navy-950"
          >
            <span>Start a Project</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="inline-flex items-center justify-center border border-white/25 bg-transparent p-2 text-white lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/15 bg-[#090C11] px-6 pb-8 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col divide-y divide-white/10">
            {siteConfig.navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? "text-whatsapp-400"
                      : "text-[#E5E7EB] hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-5">
              <Link
                href="/contact#enquiry-form"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 border border-white bg-[#E1E7EF] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-950"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
