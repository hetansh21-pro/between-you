import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-64px)] flex-col justify-between overflow-hidden bg-[#0D1117] text-[#D8E0EA]">
      {/* Whisper-Subtle Architectural Grid + Soft Ambient Cobalt & Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "88px 88px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-[#334155]/22 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/4 h-[340px] w-[340px] rounded-full bg-[#0D9F6E]/16 blur-[120px]"
      />

      {/* Minimal Top Metadata Strip */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pt-6 sm:px-10 sm:pt-10 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-b border-white/10 pb-4 text-[9.5px] font-medium uppercase tracking-[0.12em] text-[#9CA3AF] sm:gap-4 sm:pb-5 sm:text-[11px] sm:tracking-[0.16em]">
          <span className="inline-flex items-center gap-2 text-[#D8E0EA] sm:gap-2.5">
            <span
              className="h-1.5 w-1.5 bg-[#34D399] sm:h-2 sm:w-2"
              aria-hidden="true"
            />
            Online Services Across India
          </span>
          <span>Location-Based Subject to Partner Availability</span>
        </div>
      </div>

      {/* Main Split Editorial Headline + Signature Animated 6-Bar Bridge Graphic */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1280px] px-6 py-16 sm:px-10 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1
              style={{ animationDelay: "160ms" }}
              className="editorial-rise text-[2.65rem] font-semibold leading-[0.98] tracking-[-0.04em] text-[#D8E0EA] sm:text-6xl md:text-7xl lg:text-[5rem]"
            >
              Whatever You Need.
              <span className="mt-2 block text-[#34D399]">
                We&apos;re Between You.
              </span>
            </h1>

            <div
              style={{ animationDelay: "300ms" }}
              className="editorial-rise mt-8 border-l-2 border-[#34D399] pl-5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D8E0EA] sm:text-sm">
                Your Requirements. Our Connections. Better Solutions.
              </p>
            </div>
          </div>

          {/* Minimal Geometric 6-Bar Emblem Echoing Our New Custom Logo */}
          <div className="hidden lg:flex lg:col-span-4 justify-end">
            <svg
              viewBox="0 0 260 200"
              aria-hidden="true"
              className="w-64 overflow-visible opacity-90"
            >
              <rect
                x="0"
                y="0"
                width="164"
                height="16"
                fill="#D8E0EA"
                className="intro-bar-left"
                style={{ animationDuration: "3.2s" }}
              />
              <rect
                x="76"
                y="36"
                width="184"
                height="16"
                fill="#D8E0EA"
                fillOpacity="0.82"
                className="intro-bar-right"
                style={{ animationDuration: "3.6s" }}
              />
              <rect
                x="0"
                y="72"
                width="164"
                height="16"
                fill="#D8E0EA"
                fillOpacity="0.64"
                className="intro-bar-left"
                style={{ animationDuration: "3.8s" }}
              />
              <rect
                x="52"
                y="108"
                width="208"
                height="16"
                fill="#34D399"
                className="intro-green-bridge"
                style={{ animationDuration: "3.4s" }}
              />
              <rect
                x="52"
                y="144"
                width="208"
                height="16"
                fill="#334155"
                className="intro-bar-right"
                style={{ animationDuration: "4s" }}
              />
              <rect
                x="52"
                y="180"
                width="208"
                height="16"
                fill="#D8E0EA"
                fillOpacity="0.45"
                className="intro-bar-left"
                style={{ animationDuration: "4.2s" }}
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom Split Description & Crisp Single-Line Actions */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pb-12 sm:px-10 lg:px-12 lg:pb-14">
        <div className="grid grid-cols-1 items-end gap-8 border-t border-white/10 pt-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-base font-medium leading-relaxed text-[#E5E7EB] sm:text-lg">
              We help businesses find reliable service providers, compare
              solutions and manage projects through one point of contact.
            </p>
            <p className="text-sm leading-relaxed text-[#9CA3AF]">
              We evaluate providers based on their experience, portfolio,
              capabilities and suitability before recommending them.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <Link
              href="/services"
              className="group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap border border-[#D8E0EA] bg-[#D6DDE6] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0D1117] transition-colors hover:bg-[#C9D2DE]"
            >
              <span>Explore Services</span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap border border-[#34D399]/60 bg-transparent px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#D8E0EA] transition-colors hover:border-[#0D9F6E] hover:bg-[#0D9F6E]"
            >
              <span>WhatsApp Us</span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
