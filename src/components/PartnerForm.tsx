"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { partnerCategories } from "@/data/services";
import { type PartnerPayload, validatePartnerPayload } from "@/lib/validation";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/whatsapp";

interface PartnerSubmissionResult {
  transmitted: boolean;
  message: string;
}

const experienceOptions = [
  "1–2 years",
  "3–5 years",
  "5–10 years",
  "10+ years",
] as const;

const inputBaseClass =
  "mt-1.5 w-full rounded-xl border border-muted-blue-200/90 bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-slate-400 shadow-[0_2px_10px_-3px_rgba(0,35,165,0.06)] transition-all focus:border-muted-blue-600 focus:ring-4 focus:ring-muted-blue-100/70 focus:outline-none";

export function PartnerForm() {
  const [form, setForm] = useState<PartnerPayload>({
    name: "",
    companyName: "",
    email: "",
    phone: "",
    city: "",
    partnerCategory: "",
    servicesOffered: "",
    experience: "",
    websiteUrl: "",
    introduction: "",
  });

  const [showOptionalLink, setShowOptionalLink] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<PartnerSubmissionResult | null>(null);
  const [submittedSnapshot, setSubmittedSnapshot] =
    useState<PartnerPayload | null>(null);
  const statusBannerRef = useRef<HTMLDivElement | null>(null);
  const formCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (result) {
      statusBannerRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [result]);

  const updateField = <K extends keyof PartnerPayload>(
    key: K,
    value: PartnerPayload[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const buildPartnerSummary = (data: PartnerPayload) => {
    return [
      `Hello! I would like to apply as an execution partner with ${siteConfig.companyName}.`,
      `Name: ${data.name}`,
      `Company Name: ${data.companyName}`,
      `City: ${data.city}`,
      `Partner Category: ${data.partnerCategory}`,
      `Services Offered: ${data.servicesOffered}`,
      `Experience: ${data.experience}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      data.websiteUrl ? `Website / Portfolio: ${data.websiteUrl}` : null,
      `Introduction: ${data.introduction}`,
    ]
      .filter(Boolean)
      .join("\n");
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setResult(null);

    const validation = validatePartnerPayload(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      formCardRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/partner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.status === 400 && data.errors) {
        setErrors(data.errors);
        setSubmitting(false);
        return;
      }

      setSubmittedSnapshot(form);
      const isSuccess = Boolean(data.transmitted);
      setResult({
        transmitted: isSuccess,
        message:
          data.message ||
          (isSuccess
            ? "Thank you for your interest. Our team will review your information and contact you."
            : "Automated delivery is currently unavailable. Please send your partner profile via WhatsApp or Email below."),
      });
      if (isSuccess) {
        setForm({
          name: "",
          companyName: "",
          email: "",
          phone: "",
          city: "",
          partnerCategory: "",
          servicesOffered: "",
          experience: "",
          websiteUrl: "",
          introduction: "",
        });
      }
    } catch {
      setSubmittedSnapshot(form);
      setResult({
        transmitted: false,
        message:
          "Network error while submitting your application. Please send your partner profile directly via WhatsApp or Email below.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const snapshot = submittedSnapshot || form;
  const whatsappHref = buildWhatsAppUrl(buildPartnerSummary(snapshot));
  const mailtoHref = buildMailtoUrl(
    `Partner Application — ${snapshot.partnerCategory || "Service Provider"} (${snapshot.companyName || snapshot.name})`,
    buildPartnerSummary(snapshot)
  );

  return (
    <div
      ref={formCardRef}
      className="scroll-mt-24 rounded-2xl border border-muted-blue-100 bg-white p-6 shadow-[0_20px_50px_-16px_rgba(0,35,165,0.12)] sm:p-9"
    >
      <div className="mb-7 border-b border-muted-blue-100/80 pb-5">
        <span className="inline-flex rounded-full bg-muted-blue-50 px-3 py-1 text-xs font-semibold text-muted-blue-700">
          Partner Network Application
        </span>
        <h2 className="mt-3 text-xl font-bold tracking-tight text-ink-900 sm:text-2xl">
          Share Your Partner Profile
        </h2>
        <p className="mt-1.5 text-sm text-ink-700">
          Tell us briefly what you offer. Takes less than 2 minutes to submit
          for evaluation.
        </p>
      </div>

      {result && (
        <div
          ref={statusBannerRef}
          role="status"
          aria-live="polite"
          className={`scroll-mt-24 mb-7 rounded-2xl border p-5 shadow-sm ${
            result.transmitted
              ? "border-whatsapp-200 bg-whatsapp-50 text-ink-900"
              : "border-amber-200 bg-amber-50/80 text-ink-900"
          }`}
        >
          <div className="flex items-start gap-3">
            {result.transmitted ? (
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-whatsapp-600"
                aria-hidden="true"
              />
            ) : (
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                aria-hidden="true"
              />
            )}
            <div className="flex-1 space-y-3">
              <div>
                <p className="text-sm font-bold text-ink-900">
                  {result.transmitted
                    ? "Application Received"
                    : "Direct Channel Required (WhatsApp / Email Fallback)"}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-700">
                  {result.message}
                </p>
              </div>
              <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm ring-1 ring-whatsapp-500/40 transition-colors hover:bg-whatsapp-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Send via WhatsApp
                </a>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-muted-blue-200 bg-white px-4 py-2.5 text-xs font-semibold text-ink-900 shadow-xs transition-colors hover:bg-muted-blue-50"
                >
                  <Mail className="h-4 w-4 text-muted-blue-700" aria-hidden="true" />
                  Send via Email
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-7">
        {/* Step 1: Contact & Location */}
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-blue-700">
            1. Your Details
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="partner-name"
                className="block text-sm font-medium text-ink-900"
              >
                Your Name <span className="text-red-600">*</span>
              </label>
              <input
                id="partner-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="Ananya Verma"
                className={inputBaseClass}
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="partner-phone"
                className="block text-sm font-medium text-ink-900"
              >
                Phone / WhatsApp Number <span className="text-red-600">*</span>
              </label>
              <input
                id="partner-phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                placeholder="+91 98765 43210"
                className={inputBaseClass}
              />
              {errors.phone && (
                <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="partner-email"
                className="block text-sm font-medium text-ink-900"
              >
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                id="partner-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="partner@company.in"
                className={inputBaseClass}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="partner-city"
                className="block text-sm font-medium text-ink-900"
              >
                City <span className="text-red-600">*</span>
              </label>
              <input
                id="partner-city"
                type="text"
                required
                value={form.city}
                onChange={(e) => updateField("city", e.target.value)}
                placeholder="e.g. Ahmedabad, Surat, Vadodara"
                className={inputBaseClass}
              />
              {errors.city && (
                <p className="mt-1.5 text-xs text-red-600">{errors.city}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="partner-company"
                className="block text-sm font-medium text-ink-900"
              >
                Company / Studio Name <span className="text-red-600">*</span>
              </label>
              <input
                id="partner-company"
                type="text"
                required
                value={form.companyName}
                onChange={(e) => updateField("companyName", e.target.value)}
                placeholder="Company, Studio, Firm or Independent"
                className={inputBaseClass}
              />
              {errors.companyName && (
                <p className="mt-1.5 text-xs text-red-600">
                  {errors.companyName}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Step 2: Capabilities & Experience */}
        <div className="space-y-5 border-t border-muted-blue-100/80 pt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-blue-700">
            2. Capabilities &amp; Experience
          </p>

          {/* One-tap Partner Category Chips */}
          <div>
            <span className="block text-sm font-medium text-ink-900">
              What describes you best? <span className="text-red-600">*</span>
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {partnerCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => updateField("partnerCategory", cat)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-medium shadow-[0_2px_8px_-3px_rgba(0,35,165,0.06)] transition-all ${
                    form.partnerCategory === cat
                      ? "border-muted-blue-700 bg-muted-blue-700 text-white"
                      : "border-muted-blue-200/90 bg-white text-ink-900 hover:bg-muted-blue-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            {errors.partnerCategory && (
              <p className="mt-1.5 text-xs text-red-600">
                {errors.partnerCategory}
              </p>
            )}
          </div>

          {/* One-tap Experience Pills */}
          <div>
            <span className="block text-sm font-medium text-ink-900">
              Years of Experience <span className="text-red-600">*</span>
            </span>
            <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {experienceOptions.map((exp) => (
                <button
                  key={exp}
                  type="button"
                  onClick={() => updateField("experience", exp)}
                  className={`rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-medium shadow-[0_2px_8px_-3px_rgba(0,35,165,0.06)] transition-all ${
                    form.experience === exp
                      ? "border-muted-blue-700 bg-muted-blue-700 text-white"
                      : "border-muted-blue-200/90 bg-white text-ink-900 hover:bg-muted-blue-50"
                  }`}
                >
                  {exp}
                </button>
              ))}
            </div>
            {errors.experience && (
              <p className="mt-1.5 text-xs text-red-600">{errors.experience}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="partner-services"
              className="block text-sm font-medium text-ink-900"
            >
              Services or Products Offered <span className="text-red-600">*</span>
            </label>
            <input
              id="partner-services"
              type="text"
              required
              value={form.servicesOffered}
              onChange={(e) => updateField("servicesOffered", e.target.value)}
              placeholder="e.g. Custom corrugated packaging, Offset printing, Website development"
              className={inputBaseClass}
            />
            {errors.servicesOffered && (
              <p className="mt-1.5 text-xs text-red-600">
                {errors.servicesOffered}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="partner-intro"
              className="block text-sm font-medium text-ink-900"
            >
              Short Introduction <span className="text-red-600">*</span>
            </label>
            <textarea
              id="partner-intro"
              required
              rows={4}
              value={form.introduction}
              onChange={(e) => updateField("introduction", e.target.value)}
              placeholder="Tell us about your team size, key capabilities, cities served in Gujarat / India, and typical project scope..."
              className={inputBaseClass}
            />
            {errors.introduction && (
              <p className="mt-1.5 text-xs text-red-600">{errors.introduction}</p>
            )}
          </div>

          {/* Collapsible Optional Portfolio Link */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowOptionalLink((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-blue-700 transition-colors hover:text-muted-blue-600"
            >
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  showOptionalLink ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
              {showOptionalLink
                ? "Hide website or portfolio link"
                : "Add website or portfolio link (optional)"}
            </button>

            {showOptionalLink && (
              <div className="mt-4 rounded-xl border border-muted-blue-100 bg-muted-blue-50/50 p-4">
                <label
                  htmlFor="partner-website"
                  className="block text-sm font-medium text-ink-900"
                >
                  Website or Portfolio URL (Optional)
                </label>
                <input
                  id="partner-website"
                  type="url"
                  value={form.websiteUrl}
                  onChange={(e) => updateField("websiteUrl", e.target.value)}
                  placeholder="https://yourportfolio.in"
                  className={inputBaseClass}
                />
                {errors.websiteUrl && (
                  <p className="mt-1.5 text-xs text-red-600">
                    {errors.websiteUrl}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-muted-blue-700 px-6 py-4 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(0,35,165,0.35)] transition-all hover:bg-muted-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Submitting Application...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Submit Partner Application
            </>
          )}
        </button>
      </form>
    </div>
  );
}
