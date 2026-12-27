import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Lock,
  MessageCircle,
} from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { ServiceIcon } from "@/components/ServiceIcon";
import { siteConfig } from "@/config/site";
import {
  getServiceCategoryBySlug,
  serviceCategories,
} from "@/data/services";
import { buildServiceWhatsAppUrl } from "@/lib/whatsapp";

interface ServiceCategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return serviceCategories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServiceCategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getServiceCategoryBySlug(slug);

  if (!category) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: category.seoTitle,
    description: category.seoDescription,
    keywords: category.keywords,
    openGraph: {
      title: `${category.seoTitle} | ${siteConfig.companyName}`,
      description: category.seoDescription,
      images: [
        {
          url: category.image,
          width: 1200,
          height: 675,
          alt: category.imageAlt,
        },
      ],
    },
  };
}

export default async function ServiceCategoryPage({
  params,
}: ServiceCategoryPageProps) {
  const { slug } = await params;
  const category = getServiceCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const otherCategories = serviceCategories.filter(
    (item) => item.slug !== category.slug
  );

  return (
    <>
      {/* Full-Bleed Dark Category Hero */}
      <section className="relative flex min-h-[calc(100svh-68px)] items-center overflow-hidden bg-[#0D1117] py-16 text-white sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "96px 96px",
          }}
        />
        <div className="relative mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <Link
            href="/services"
            className="editorial-line-link inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-blue-200 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Service Categories
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 border border-white/20 bg-[#E1E7EF]/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-whatsapp-400">
                <ServiceIcon iconKey={category.icon} className="h-4 w-4" />
                <span>
                  {category.comingSoon
                    ? "Opening in the Future Soon"
                    : "Partner-Executed Solutions"}
                </span>
              </div>

              {category.comingSoon && (
                <div className="flex items-start gap-2.5 border border-white/20 bg-[#E1E7EF]/5 px-4 py-3 text-xs leading-relaxed text-[#E5E7EB] sm:text-sm">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-muted-blue-200"
                    aria-hidden="true"
                  />
                  <span>
                    We are not offering this category right now—we will open this
                    service division in the future soon.
                  </span>
                </div>
              )}

              <h1 className="text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl xl:text-[66px]">
                {category.title}
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#E5E7EB]/85 sm:text-lg lg:text-[19px]">
                {category.extendedDescription}
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                {category.comingSoon ? (
                  <>
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="inline-flex cursor-not-allowed items-center justify-center gap-2 whitespace-nowrap border border-white/15 bg-[#E1E7EF]/5 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-muted-blue-300"
                    >
                      <Lock className="h-4 w-4" aria-hidden="true" />
                      Request Locked
                    </button>
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="inline-flex cursor-not-allowed items-center justify-center gap-2 whitespace-nowrap border border-white/15 bg-[#E1E7EF]/5 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-muted-blue-300"
                    >
                      <Lock className="h-4 w-4" aria-hidden="true" />
                      WhatsApp Locked
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href={`/contact?category=${encodeURIComponent(category.title)}#enquiry-form`}
                      className="group inline-flex items-center justify-center gap-2 whitespace-nowrap border border-white bg-[#E1E7EF] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-950 transition-colors hover:bg-muted-blue-50"
                    >
                      <span>Request Service</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </Link>
                    <a
                      href={buildServiceWhatsAppUrl(category.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 whitespace-nowrap border border-whatsapp-500 bg-whatsapp-600 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-whatsapp-700"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp Us
                    </a>
                  </>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="image-shine-sweep relative aspect-[16/10] w-full overflow-hidden border border-white/20 bg-[#090C11]">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                {category.comingSoon && (
                  <span className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 bg-[#0D1117]/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    Opening Soon
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services List with Direct WhatsApp & Request Actions */}
      <section className="border-b border-ink-900/10 bg-[#D6DDE6] py-20 sm:py-24">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12">
          {category.comingSoon ? (
            <div className="border border-ink-900/12 bg-[#CBD3DF] p-10 text-center sm:p-16">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center border border-ink-900/15 bg-[#E1E7EF] text-navy-900">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-900">
                Opening in Future Soon
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink-900 sm:text-4xl">
                Services Under {category.title} Are Locked for Now
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-700 sm:text-base">
                We are not accepting requirements for this division yet. Specific
                services under {category.title} will be revealed and opened soon.
              </p>
              <div className="mt-8">
                <Link
                  href="/services"
                  className="group inline-flex items-center justify-center gap-2 border border-navy-950 bg-navy-950 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-navy-900"
                >
                  <span>Explore Active Services</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="max-w-2xl space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-900">
                  Service Modules
                </p>
                <h2 className="text-3xl font-semibold tracking-[-0.03em] text-ink-900 sm:text-4xl">
                  Services Available Under {category.title}
                </h2>
                <p className="text-sm text-ink-700 sm:text-base">
                  Select any specific service below to start a pre-filled WhatsApp
                  discussion or submit a structured requirement.
                </p>
              </div>

              <div className="mt-12 grid grid-cols-1 gap-px border border-ink-900/12 bg-ink-900/12 sm:grid-cols-2 xl:grid-cols-4">
                {category.services.map((service, index) => {
                  const stepNum = String(index + 1).padStart(2, "0");

                  return (
                    <div
                      key={service}
                      className="group flex flex-col justify-between bg-[#E1E7EF] p-6 transition-colors hover:bg-[#CBD3DF] sm:p-7"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold tabular-nums tracking-[0.14em] text-navy-900">
                            {stepNum}
                          </span>
                          <Link
                            href={`/contact?category=${encodeURIComponent(category.title)}&service=${encodeURIComponent(service)}#enquiry-form`}
                            aria-label={`Request quote for ${service}`}
                            className="text-ink-900/40 transition-colors group-hover:text-navy-900"
                          >
                            <ArrowUpRight
                              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>

                        <h3 className="mt-5 text-lg font-semibold leading-snug tracking-[-0.02em] text-ink-900">
                          {service}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-ink-700">
                          {category.serviceDescriptions[service] ??
                            "Available via Managed Project Delivery or Professional Network Access."}
                        </p>
                      </div>

                      <div className="mt-6 grid grid-cols-2 gap-2 border-t border-ink-900/10 pt-4">
                        <a
                          href={buildServiceWhatsAppUrl(service, category.title)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 bg-whatsapp-600 px-2.5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-whatsapp-700"
                        >
                          <MessageCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          WhatsApp
                        </a>
                        <Link
                          href={`/contact?category=${encodeURIComponent(category.title)}&service=${encodeURIComponent(service)}#enquiry-form`}
                          className="inline-flex items-center justify-center gap-1 border border-navy-950 bg-transparent px-2.5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-navy-950 transition-colors hover:bg-navy-950 hover:text-white"
                        >
                          Quote
                          <ArrowRight
                            className="h-3 w-3 shrink-0"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Full-Bleed 3-Col Who It Is For & Delivery Models */}
      <section className="grid grid-cols-1 border-b border-ink-900/10 lg:grid-cols-3">
        <div className="border-b border-ink-900/10 bg-[#E1E7EF] p-8 sm:p-12 lg:border-b-0 lg:border-r">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-900">
            Scope Fit
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-ink-900">
            Typical Use Cases
          </h2>
          <ul className="mt-6 space-y-3 text-sm text-ink-700">
            {category.whoItIsFor.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-navy-900"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#10151D] p-8 text-white sm:p-12">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-blue-200">
              Managed Project Delivery
            </span>
            <span className="bg-whatsapp-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
              Most Popular
            </span>
          </div>
          <h2 className="mt-4 text-2xl font-semibold tracking-[-0.025em] text-white">
            End-to-End Coordination
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#E5E7EB]/90">
            {category.managedExample}
          </p>
          {category.comingSoon ? (
            <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-muted-blue-300">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Request Locked — Opening Soon
            </span>
          ) : (
            <Link
              href={`/contact?category=${encodeURIComponent(category.title)}&model=Managed%20Project%20Delivery#enquiry-form`}
              className="group editorial-line-link mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white"
            >
              <span>Start a {category.shortTitle} Project</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="bg-[#CBD3DF] p-8 text-ink-900 sm:p-12">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-700">
            Professional Network Access
          </span>
          <h2 className="mt-4 text-2xl font-semibold tracking-[-0.025em] text-ink-900">
            Direct Partner Match
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-700">
            {category.brokerageExample}
          </p>
          {category.comingSoon ? (
            <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Request Locked — Opening Soon
            </span>
          ) : (
            <Link
              href={`/contact?category=${encodeURIComponent(category.title)}&model=Professional%20Network%20Access#enquiry-form`}
              className="group editorial-line-link mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy-900"
            >
              <span>Explore Network for {category.shortTitle}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </section>

      {/* Explore Other Categories (Internal Links for SEO) */}
      <section className="bg-[#D6DDE6] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-ink-900">
            Explore Other Solution Categories
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-px border border-ink-900/12 bg-ink-900/12 sm:grid-cols-2 lg:grid-cols-5">
            {otherCategories.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group bg-[#E1E7EF] p-6 transition-colors hover:bg-[#CBD3DF]"
              >
                <div className="flex items-center justify-between text-navy-900">
                  <ServiceIcon iconKey={item.icon} className="h-5 w-5" />
                  {item.comingSoon && (
                    <span className="inline-flex items-center gap-1 border border-ink-900/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-navy-900">
                      <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                      Soon
                    </span>
                  )}
                </div>
                <p className="mt-4 text-sm font-semibold text-ink-900 group-hover:text-navy-900">
                  {item.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        heading={
          category.comingSoon
            ? "Need Active Technology or Creative Support Today?"
            : `Need ${category.title}? Let's Discuss Your Requirement.`
        }
        description={
          category.comingSoon
            ? `${category.title} will open in the future soon. Meanwhile, our Technology Solutions and Creative & Digital Marketing divisions are active right now.`
            : undefined
        }
        whatsappMessage={
          category.comingSoon
            ? undefined
            : `Hello! I visited your website and would like to enquire about ${category.title}. Please help me with the details.`
        }
      />
    </>
  );
}
