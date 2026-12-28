"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Lock, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/BrandLogo";
import { serviceCategories } from "@/data/services";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const pathname = usePathname();
  const closeTimerRef = useRef<number | null>(null);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const openMega = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setMegaOpen(false);
    }, 140);
  };

  // Close menus whenever route changes
  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  // Close mega menu on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMegaOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  return (
    <header
      onMouseLeave={scheduleCloseMega}
      className="sticky top-0 z-40 border-b border-white/15 bg-[#090C11]/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between px-6 sm:px-10 lg:px-12">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          onClick={() => {
            setMobileOpen(false);
            setMegaOpen(false);
          }}
        >
          <BrandLogo variant="light" />
        </Link>

        {/* Minimal Uppercase Swiss Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {siteConfig.navLinks.map((item) => {
            const active = isActive(item.href);
            const isServices = item.href === "/services";

            if (isServices) {
              return (
                <div
                  key={item.href}
                  onMouseEnter={openMega}
                  onFocus={openMega}
                  className="relative flex h-16 items-center"
                >
                  <Link
                    href={item.href}
                    replace={pathname !== "/"}
                    aria-expanded={megaOpen}
                    aria-haspopup="true"
                    onClick={() => setMegaOpen(false)}
                    className={`editorial-line-link relative inline-flex items-center gap-1.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                      active || megaOpen
                        ? "text-white"
                        : "text-muted-blue-200 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        megaOpen ? "rotate-180 text-[#34D399]" : "opacity-70"
                      }`}
                    />
                    {(active || megaOpen) && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-[2px] h-[2px] bg-[#34D399]"
                      />
                    )}
                  </Link>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                replace={pathname !== "/"}
                onMouseEnter={scheduleCloseMega}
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

        <div className="hidden items-center lg:flex">
          <Link
            href="/contact#enquiry-form"
            className="group inline-flex items-center gap-2 whitespace-nowrap border border-white/75 bg-transparent px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#E1E7EF] hover:text-navy-950"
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

      {/* Desktop Full-Width Minimal Silver-Slate Dropdown */}
      <div
        onMouseEnter={openMega}
        onMouseLeave={scheduleCloseMega}
        aria-hidden={!megaOpen}
        className={`absolute inset-x-0 top-full hidden origin-top border-b border-ink-900/12 bg-[#E1E7EF] text-[#0D1117] transition-all duration-200 ease-out lg:block ${
          megaOpen
            ? "pointer-events-auto visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-1.5 opacity-0"
        }`}
      >
        <div className="mx-auto w-full max-w-[1280px] px-6 py-10 sm:px-10 lg:px-12">
          <div className="grid grid-cols-12 gap-12">
            {/* Left: Clean Open Services List */}
            <div className="col-span-8">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-700">
                  Services
                </span>
                <Link
                  href="/services"
                  onClick={() => setMegaOpen(false)}
                  className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-semibold text-[#0D9F6E] transition-colors hover:text-[#0B855C]"
                >
                  <span>View All</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-x-10 gap-y-2">
                {serviceCategories.map((cat, idx) => {
                  const num = String(idx + 1).padStart(2, "0");
                  const isLocked = Boolean(cat.comingSoon);

                  return (
                    <Link
                      key={cat.slug}
                      href={`/services/${cat.slug}`}
                      onClick={() => setMegaOpen(false)}
                      className="group flex items-center justify-between gap-3 border-b border-ink-900/10 py-3.5 transition-colors hover:border-[#0D9F6E]/50"
                    >
                      <div className="flex min-w-0 items-baseline gap-3">
                        <span
                          className={`text-[11px] font-medium tabular-nums ${
                            isLocked ? "text-ink-700/45" : "text-ink-700/60 group-hover:text-[#0D9F6E]"
                          }`}
                        >
                          {num}
                        </span>
                        <span
                          className={`truncate text-sm font-medium tracking-[-0.01em] transition-colors ${
                            isLocked
                              ? "text-ink-700/65"
                              : "text-ink-900 group-hover:text-[#0D9F6E]"
                          }`}
                        >
                          {cat.title}
                        </span>
                      </div>

                      {isLocked ? (
                        <Lock
                          className="h-3.5 w-3.5 shrink-0 text-ink-700/40"
                          aria-hidden="true"
                        />
                      ) : (
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 text-ink-700/35 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0D9F6E]"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Right: Simple Quote & Direct Contact Button */}
            <div className="col-span-4 flex flex-col justify-between border-l border-ink-900/10 pl-10">
              <div className="space-y-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0D9F6E]">
                  One Point of Contact
                </span>
                <p className="text-xl font-semibold leading-snug tracking-[-0.02em] text-ink-900">
                  &ldquo;Whatever You Need. We&apos;re Between You.&rdquo;
                </p>
                <p className="text-xs leading-relaxed text-ink-700">
                  Share your requirement once—we help you find the right
                  solution and coordinate it cleanly.
                </p>
              </div>

              <div className="mt-6">
                <Link
                  href="/contact#enquiry-form"
                  onClick={() => setMegaOpen(false)}
                  className="group inline-flex items-center gap-2 whitespace-nowrap bg-[#0D1117] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#1E293B]"
                >
                  <span>Contact Us</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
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
                  replace={pathname !== "/"}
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
