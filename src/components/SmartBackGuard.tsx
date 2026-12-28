"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const EXIT_SHOWN_KEY = "by_exit_prompt_shown";

/**
 * Clean exit-friendly navigation guard:
 * - On the Homepage (/), intercepts the FIRST browser Back attempt once per
 *   session to display a warm farewell + Contact/WhatsApp modal.
 * - Never traps the user: dismissing or clicking Exit leaves cleanly.
 */
export function SmartBackGuard() {
  const pathname = usePathname();
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;
    if (typeof window === "undefined") return;
    if (window.sessionStorage.getItem(EXIT_SHOWN_KEY) === "1") return;

    // Push a single sentinel entry only once per visit on /
    const state = window.history.state as { byExitSentinel?: boolean } | null;
    if (!state?.byExitSentinel) {
      window.history.pushState({ ...state, byExitSentinel: true }, "", window.location.href);
    }

    const handlePopState = () => {
      if (window.sessionStorage.getItem(EXIT_SHOWN_KEY) === "1") return;
      window.sessionStorage.setItem(EXIT_SHOWN_KEY, "1");
      setShowModal(true);
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [pathname]);

  useEffect(() => {
    if (!showModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowModal(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showModal]);

  const handleExit = () => {
    setShowModal(false);
    window.sessionStorage.setItem(EXIT_SHOWN_KEY, "1");
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.close();
    }
  };

  if (!showModal) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="farewell-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090C11]/75 p-4 backdrop-blur-xs"
      onClick={() => setShowModal(false)}
    >
      <div
        className="relative w-full max-w-md border border-white/15 bg-[#0D1117] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Signal Emerald Hairline */}
        <div className="h-[3px] w-full bg-[#34D399]" aria-hidden="true" />

        <button
          type="button"
          onClick={() => setShowModal(false)}
          aria-label="Close message"
          className="absolute right-4 top-4 inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-white/15 text-[#D8E0EA]/75 transition-colors hover:border-white/40 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="p-7 sm:p-8">
          <BrandLogo variant="light" />

          <div className="mt-6 space-y-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#34D399]">
              Before You Go
            </p>
            <h2
              id="farewell-modal-title"
              className="text-2xl font-semibold leading-tight tracking-[-0.025em] text-white"
            >
              Thank You for Visiting.
            </h2>
            <p className="text-sm leading-relaxed text-[#D8E0EA]/80">
              Whatever you need—a quick quote, a trusted recommendation, or a
              managed project—we&apos;re always one message away.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <Link
              href="/contact#enquiry-form"
              onClick={() => setShowModal(false)}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap bg-[#D6DDE6] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0D1117] transition-colors hover:bg-white"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setShowModal(false)}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap bg-[#0D9F6E] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#0B855C]"
            >
              <span>WhatsApp Us</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-[11px]">
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="cursor-pointer font-semibold uppercase tracking-[0.12em] text-[#D8E0EA]/80 transition-colors hover:text-white"
            >
              Stay on Site
            </button>
            <button
              type="button"
              onClick={handleExit}
              className="cursor-pointer font-medium uppercase tracking-[0.12em] text-[#94A3B8] transition-colors hover:text-[#34D399]"
            >
              Leave Site
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
