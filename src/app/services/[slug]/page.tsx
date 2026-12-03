import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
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
      {/* Breadcrumb & Hero */}
      <section className="border-b border-slate-200/70 bg-transparent py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-700 transition-colors hover:text-muted-blue-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Service Categories
          </Link>

          <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2.5 rounded-lg border border-muted-blue-100 bg-white px-3 py-1.5 text-xs font-semibold text-muted-blue-700">
                <ServiceIcon iconKey={category.icon} className="h-4 w-4" />
                <span>
                  {category.comingSoon
                    ? "Opening in the Future Soon"
                    : "Partner-Executed Solutions"}
                </span>
              </div>

              {category.comingSoon && (
                <div className="flex items-start gap-2.5 rounded-xl border border-muted-blue-200 bg-muted-blue-50 px-4 py-3 text-xs leading-relaxed text-ink-900 sm:text-sm">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-navy-900"
                    aria-hidden="true"
                  />
                  <span>
                    We are not offering this category right now—we will open this
                    service division in the future soon.
                  </span>
                </div>
              )}

              <h1 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
                {category.title}
              </h1>

              <p className="text-base leading-relaxed text-ink-700 sm:text-lg">
                {category.extendedDescription}
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                {category.comingSoon ? (
                  <>
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-muted-blue-100 bg-slate-100 px-6 py-3.5 text-sm font-semibold text-slate-400"
                    >
                      <Lock className="h-4 w-4" aria-hidden="true" />
                      Request Locked — Opening Soon
                    </button>
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-muted-blue-100 bg-slate-100 px-6 py-3.5 text-sm font-semibold text-slate-400"
                    >
                      <Lock className="h-4 w-4" aria-hidden="true" />
                      WhatsApp Locked
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href={`/contact?category=${encodeURIComponent(category.title)}#enquiry-form`}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-muted-blue-700 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-muted-blue-600"
                    >
                      Request This Service
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={buildServiceWhatsAppUrl(category.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-whatsapp-500/40 bg-whatsapp-50 px-6 py-3.5 text-sm font-semibold text-whatsapp-700 transition-colors hover:bg-whatsapp-600 hover:border-whatsapp-600 hover:text-white"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp About {category.shortTitle}
                    </a>
                  </>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="group overflow-hidden rounded-2xl border border-muted-blue-100 bg-white shadow-xs">
                <div className="image-shine-sweep relative aspect-[16/9] w-full bg-muted-blue-50">
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className={`object-cover transition-opacity duration-500 ${
                      category.comingSoon ? "blur-[2px] opacity-80" : "group-hover:opacity-90"
                    }`}
                  />
                  {category.comingSoon && (
                    <span className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-muted-blue-200 bg-white/95 px-3.5 py-1.5 text-xs font-bold text-navy-900 shadow-sm">
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      Opening in Future Soon
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services List with Direct WhatsApp & Request Actions */}
      <section className="border-b border-slate-200/70 bg-transparent py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {category.comingSoon ? (
            <div className="rounded-2xl border border-muted-blue-200 bg-white p-8 text-center shadow-[0_14px_38px_-14px_rgba(19,36,94,0.12)] sm:p-12">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl border border-muted-blue-100 bg-muted-blue-50 text-navy-900">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="mt-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-muted-blue-200 bg-muted-blue-50 px-3 py-1 text-xs font-bold text-navy-900">
                  Opening in Future Soon
                </span>
              </div>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
                Services Under {category.title} Are Locked for Now
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-ink-700 sm:text-base">
                We are not accepting requirements for this division yet. Specific
                services under {category.title} will be revealed and opened soon.
              </p>
              <div className="mt-6">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-navy-800"
                >
                  Explore Active Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="max-w-2xl space-y-2">
                <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
                  Services Available Under {category.title}
                </h2>
                <p className="text-sm text-ink-700 sm:text-base">
                  Select any specific service below to start a pre-filled WhatsApp
                  discussion or submit a structured requirement.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {category.services.map((service) => (
                  <div
                    key={service}
                    className="flex flex-col justify-between rounded-xl border border-muted-blue-100 bg-white shadow-[0_12px_34px_-14px_rgba(0,35,165,0.12)] p-5 transition-colors hover:border-muted-blue-300"
                  >
                    <div>
                      <h3 className="text-base font-bold text-ink-900">
                        {service}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-700">
                        {category.serviceDescriptions[service] ??
                          "Arranged through vetted execution partners under Brokerage or Managed Service models."}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-col gap-2 pt-4 border-t border-slate-200/70">
                      <a
                        href={buildServiceWhatsAppUrl(service, category.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-whatsapp-600 px-3 py-2 text-xs font-semibold text-white ring-1 ring-whatsapp-500/40 transition-colors hover:bg-whatsapp-700"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        WhatsApp Enquiry
                      </a>
                      <Link
                        href={`/contact?category=${encodeURIComponent(category.title)}&service=${encodeURIComponent(service)}#enquiry-form`}
                        className="inline-flex items-center justify-center rounded-lg border border-muted-blue-200 bg-white px-3 py-2 text-xs font-semibold text-ink-900 transition-colors hover:bg-muted-blue-50"
                      >
                        Request Quote
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Who It Is For & Delivery Models */}
      <section className="border-b border-slate-200/70 bg-transparent py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="rounded-xl border border-muted-blue-100 bg-white p-7 shadow-[0_12px_34px_-14px_rgba(0,35,165,0.12)]">
              <h2 className="text-lg font-bold text-ink-900">
                Typical Use Cases
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-ink-700">
                {category.whoItIsFor.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-muted-blue-700"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-muted-blue-100 bg-white p-7 shadow-[0_12px_34px_-14px_rgba(0,35,165,0.12)]">
              <span className="inline-flex rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink-900/85">
                Brokerage Model
              </span>
              <h2 className="mt-3 text-lg font-bold text-ink-900">
                Direct Partner Match
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-700">
                {category.brokerageExample}
              </p>
              {category.comingSoon ? (
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  Request Locked — Opening Soon
                </span>
              ) : (
                <Link
                  href={`/contact?category=${encodeURIComponent(category.title)}&model=Brokerage%20(Find%20a%20Partner)#enquiry-form`}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-blue-700 hover:text-muted-blue-800"
                >
                  Find a Partner for {category.shortTitle}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>

            <div className="rounded-xl border border-navy-950 bg-navy-950 p-7 text-white shadow-[0_18px_44px_-14px_rgba(19,36,94,0.36)]">
              <span className="inline-flex rounded-md border border-muted-blue-300/30 bg-muted-blue-500/20 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-blue-200">
                Managed Service Model
              </span>
              <h2 className="mt-3 text-lg font-bold text-white">
                End-to-End Coordination
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#E6ECFA]">
                {category.managedExample}
              </p>
              {category.comingSoon ? (
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-blue-300">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  Request Locked — Opening Soon
                </span>
              ) : (
                <Link
                  href={`/contact?category=${encodeURIComponent(category.title)}&model=Managed%20Service%20(Full%20Coordination)#enquiry-form`}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-muted-blue-200"
                >
                  Let Us Manage This Project
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Explore Other Categories (Internal Links for SEO) */}
      <section className="bg-transparent py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-ink-900">
            Explore Other Solution Categories
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {otherCategories.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group rounded-xl border border-muted-blue-100 bg-white p-4 transition-colors hover:border-muted-blue-700/40 hover:bg-muted-blue-50"
              >
                <div className="flex items-center justify-between text-muted-blue-700">
                  <ServiceIcon iconKey={item.icon} className="h-5 w-5" />
                  {item.comingSoon && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-muted-blue-50 px-2 py-0.5 text-[10px] font-bold text-navy-900">
                      <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                      Soon
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm font-bold text-ink-900 group-hover:text-muted-blue-700">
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
