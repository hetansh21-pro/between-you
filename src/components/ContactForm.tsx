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
import {
  budgetRanges,
  isCategoryLocked,
  serviceCategories,
} from "@/data/services";
import { type EnquiryPayload, validateEnquiryPayload } from "@/lib/validation";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/whatsapp";

interface ContactFormProps {
  initialCategory?: string;
  initialService?: string;
  initialModel?: string;
}

interface SubmissionResult {
  transmitted: boolean;
  emailSent?: boolean;
  savedToDatabase?: boolean;
  message: string;
}

const inputBaseClass =
  "mt-1.5 w-full rounded-xl border border-muted-blue-200/90 bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-slate-400 shadow-[0_2px_10px_-3px_rgba(0,35,165,0.06)] transition-all focus:border-muted-blue-600 focus:ring-4 focus:ring-muted-blue-100/70 focus:outline-none";

function normalizeModelParam(raw?: string): string {
  const val = (raw || "").trim();
  if (!val) return "Managed Project Delivery";
  if (val.toLowerCase().includes("managed")) return "Managed Project Delivery";
  if (
    val.toLowerCase().includes("network") ||
    val.toLowerCase().includes("brokerage") ||
    val.toLowerCase().includes("partner")
  ) {
    return "Professional Network Access";
  }
  return val;
}

export function ContactForm({
  initialCategory = "",
  initialService = "",
  initialModel = "",
}: ContactFormProps) {
  const safeInitialCategory = isCategoryLocked(initialCategory)
    ? ""
    : initialCategory;
  const safeInitialService = isCategoryLocked(initialCategory)
    ? ""
    : initialService;
  const normalizedInitialModel = normalizeModelParam(initialModel);

  const [form, setForm] = useState<EnquiryPayload>({
    fullName: "",
    email: "",
    phone: "",
    customerType: "Business",
    serviceCategory: safeInitialCategory,
    specificService: safeInitialService,
    serviceModel: normalizedInitialModel,
    projectTimeline: "",
    expectedDeliverables: "",
    matchingPreferences: "",
    requirementDescription: "",
    approximateBudget: "",
    preferredContactMethod: "WhatsApp",
  });

  const [showMoreOptions, setShowMoreOptions] = useState(
    Boolean(safeInitialService)
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [submittedSnapshot, setSubmittedSnapshot] =
    useState<EnquiryPayload | null>(null);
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

  useEffect(() => {
    if (safeInitialCategory || safeInitialService || initialModel) {
      setForm((prev) => ({
        ...prev,
        serviceCategory: safeInitialCategory || prev.serviceCategory,
        specificService: safeInitialService || prev.specificService,
        serviceModel: initialModel ? normalizeModelParam(initialModel) : prev.serviceModel,
      }));
      if (safeInitialService) {
        setShowMoreOptions(true);
      }
    }
  }, [safeInitialCategory, safeInitialService, initialModel]);

  const activeCategoryObj = serviceCategories.find(
    (c) => c.title === form.serviceCategory
  );

  const updateField = <K extends keyof EnquiryPayload>(
    key: K,
    value: EnquiryPayload[K]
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

  const buildSummaryText = (data: EnquiryPayload) => {
    return [
      `Hello! I would like to submit a requirement to ${siteConfig.companyName}.`,
      `Name: ${data.fullName}`,
      `Customer Type: ${data.customerType}`,
      `Service Category: ${data.serviceCategory}`,
      data.specificService ? `Specific Service: ${data.specificService}` : null,
      data.serviceModel ? `Engagement Model: ${data.serviceModel}` : null,
      data.projectTimeline ? `Target Timeline: ${data.projectTimeline}` : null,
      data.expectedDeliverables ? `Expected Deliverables: ${data.expectedDeliverables}` : null,
      data.matchingPreferences ? `Matching Preferences: ${data.matchingPreferences}` : null,
      `Approximate Budget: ${data.approximateBudget}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Preferred Contact: ${data.preferredContactMethod}`,
      `Requirement: ${data.requirementDescription}`,
    ]
      .filter(Boolean)
      .join("\n");
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setResult(null);

    const validation = validateEnquiryPayload(form);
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
      const response = await fetch("/api/enquiry", {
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
        emailSent: Boolean(data.emailSent),
        savedToDatabase: Boolean(data.savedToDatabase),
        message:
          data.message ||
          (isSuccess
            ? "Thank you. Your requirement has been received."
            : "Automated delivery is currently unavailable. Please send your requirement via WhatsApp or Email below."),
      });
      if (isSuccess) {
        setForm({
          fullName: "",
          email: "",
          phone: "",
          customerType: "Business",
          serviceCategory: safeInitialCategory,
          specificService: safeInitialService,
          serviceModel: normalizedInitialModel,
          projectTimeline: "",
          expectedDeliverables: "",
          matchingPreferences: "",
          requirementDescription: "",
          approximateBudget: "",
          preferredContactMethod: "WhatsApp",
        });
      }
    } catch {
      setSubmittedSnapshot(form);
      setResult({
        transmitted: false,
        message:
          "Network error while submitting your requirement. Please use WhatsApp or Email below to send it directly.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const snapshot = submittedSnapshot || form;
  const whatsappFallbackHref = buildWhatsAppUrl(buildSummaryText(snapshot));
  const mailtoFallbackHref = buildMailtoUrl(
    `${siteConfig.emailSubject} — ${snapshot.serviceCategory || "General"}`,
    buildSummaryText(snapshot)
  );

  return (
    <div
      ref={formCardRef}
      id="enquiry-form"
      className="scroll-mt-24 rounded-2xl border border-muted-blue-100 bg-white p-6 shadow-[0_20px_50px_-16px_rgba(0,35,165,0.12)] sm:p-9"
    >
      <div className="mb-7 border-b border-muted-blue-100/80 pb-5">
        <span className="inline-flex rounded-full bg-muted-blue-50 px-3 py-1 text-xs font-semibold text-muted-blue-700">
          Free Consultation
        </span>
        <h2 className="mt-3 text-xl font-bold tracking-tight text-ink-900 sm:text-2xl">
          Share Your Requirement
        </h2>
        <p className="mt-1.5 text-sm text-ink-700">
          Tell us briefly what you need. Takes less than 2 minutes.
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
                    ? "Requirement Submitted"
                    : "Direct Channel Required (WhatsApp / Email Fallback)"}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-700">
                  {result.message}
                </p>
              </div>

              <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                <a
                  href={whatsappFallbackHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm ring-1 ring-whatsapp-500/40 transition-colors hover:bg-whatsapp-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Continue through WhatsApp
                </a>
                <a
                  href={mailtoFallbackHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-muted-blue-200 bg-white px-4 py-2.5 text-xs font-semibold text-ink-900 shadow-xs transition-colors hover:bg-muted-blue-50"
                >
                  <Mail className="h-4 w-4 text-muted-blue-700" aria-hidden="true" />
                  Send through Email
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-7">
        {/* Step 1: Contact Info */}
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-blue-700">
            1. Your Details
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="enquiry-fullName"
                className="block text-sm font-medium text-ink-900"
              >
                Full Name <span className="text-red-600">*</span>
              </label>
              <input
                id="enquiry-fullName"
                type="text"
                required
                value={form.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                placeholder="Rajesh Sharma"
                className={inputBaseClass}
              />
              {errors.fullName && (
                <p className="mt-1.5 text-xs text-red-600">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="enquiry-phone"
                className="block text-sm font-medium text-ink-900"
              >
                Phone / WhatsApp Number <span className="text-red-600">*</span>
              </label>
              <input
                id="enquiry-phone"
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
                htmlFor="enquiry-email"
                className="block text-sm font-medium text-ink-900"
              >
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                id="enquiry-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="name@company.in"
                className={inputBaseClass}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <span className="block text-sm font-medium text-ink-900">
                Customer Type <span className="text-red-600">*</span>
              </span>
              <div className="mt-1.5 grid grid-cols-2 gap-2.5">
                {(["Individual", "Business"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => updateField("customerType", type)}
                    className={`rounded-xl border px-3 py-3 text-sm font-medium shadow-[0_2px_8px_-3px_rgba(0,35,165,0.06)] transition-all ${
                      form.customerType === type
                        ? "border-muted-blue-700 bg-muted-blue-700 text-white"
                        : "border-muted-blue-200/90 bg-white text-ink-900 hover:bg-muted-blue-50"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
              {errors.customerType && (
                <p className="mt-1.5 text-xs text-red-600">
                  {errors.customerType}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Step 2: Requirement & Model Info */}
        <div className="space-y-4 border-t border-muted-blue-100/80 pt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-blue-700">
            2. Engagement Model &amp; Requirement
          </p>

          <div>
            <span className="block text-sm font-medium text-ink-900">
              How would you like to work with us?
            </span>
            <div className="mt-1.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {[
                {
                  value: "Managed Project Delivery",
                  title: "Managed Project Delivery",
                  badge: "Recommended",
                },
                {
                  value: "Professional Network Access",
                  title: "Professional Network Access",
                  badge: undefined,
                },
                {
                  value: "Not sure yet",
                  title: "Recommend Best Fit",
                  badge: undefined,
                },
              ].map((opt) => {
                const selected = form.serviceModel === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => updateField("serviceModel", opt.value)}
                    className={`flex flex-col items-start rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                      selected
                        ? "border-navy-900 bg-navy-900 text-white shadow-xs"
                        : "border-muted-blue-200/90 bg-white text-ink-900 hover:bg-muted-blue-50"
                    }`}
                  >
                    <span className="text-xs font-semibold leading-snug">
                      {opt.title}
                    </span>
                    {opt.badge && (
                      <span
                        className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          selected
                            ? "bg-whatsapp-600 text-white"
                            : "bg-whatsapp-50 text-whatsapp-700"
                        }`}
                      >
                        {opt.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="enquiry-category"
                className="block text-sm font-medium text-ink-900"
              >
                {form.serviceModel === "Professional Network Access"
                  ? "Required Service Category"
                  : "Service Category"}{" "}
                <span className="text-red-600">*</span>
              </label>
              <select
                id="enquiry-category"
                required
                value={form.serviceCategory}
                onChange={(e) => {
                  updateField("serviceCategory", e.target.value);
                  updateField("specificService", "");
                }}
                className={inputBaseClass}
              >
                <option value="">Select a category</option>
                {serviceCategories.map((cat) => (
                  <option
                    key={cat.slug}
                    value={cat.title}
                    disabled={Boolean(cat.comingSoon)}
                  >
                    {cat.title}
                    {cat.comingSoon ? " (Opening Soon — Locked)" : ""}
                  </option>
                ))}
                <option value="Multiple / Custom Requirement">
                  Multiple / Custom Requirement
                </option>
              </select>
              {errors.serviceCategory && (
                <p className="mt-1.5 text-xs text-red-600">
                  {errors.serviceCategory}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="enquiry-budget"
                className="block text-sm font-medium text-ink-900"
              >
                Approximate Budget <span className="text-red-600">*</span>
              </label>
              <select
                id="enquiry-budget"
                required
                value={form.approximateBudget}
                onChange={(e) =>
                  updateField("approximateBudget", e.target.value)
                }
                className={inputBaseClass}
              >
                <option value="">Select budget range</option>
                {budgetRanges.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
              {errors.approximateBudget && (
                <p className="mt-1.5 text-xs text-red-600">
                  {errors.approximateBudget}
                </p>
              )}
            </div>
          </div>

          {/* Model-Specific Structured Fields */}
          {form.serviceModel === "Managed Project Delivery" && (
            <div className="grid grid-cols-1 gap-4 rounded-xl border border-muted-blue-200 bg-muted-blue-50/60 p-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="enquiry-timeline"
                  className="block text-sm font-medium text-ink-900"
                >
                  Target Timeline <span className="text-red-600">*</span>
                </label>
                <input
                  id="enquiry-timeline"
                  type="text"
                  required
                  value={form.projectTimeline || ""}
                  onChange={(e) => updateField("projectTimeline", e.target.value)}
                  placeholder="e.g. Complete within 4 weeks"
                  className={inputBaseClass}
                />
                {errors.projectTimeline && (
                  <p className="mt-1.5 text-xs text-red-600">
                    {errors.projectTimeline}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enquiry-deliverables"
                  className="block text-sm font-medium text-ink-900"
                >
                  Expected Deliverables <span className="text-red-600">*</span>
                </label>
                <input
                  id="enquiry-deliverables"
                  type="text"
                  required
                  value={form.expectedDeliverables || ""}
                  onChange={(e) =>
                    updateField("expectedDeliverables", e.target.value)
                  }
                  placeholder="e.g. Complete website, admin dashboard & training"
                  className={inputBaseClass}
                />
                {errors.expectedDeliverables && (
                  <p className="mt-1.5 text-xs text-red-600">
                    {errors.expectedDeliverables}
                  </p>
                )}
              </div>
            </div>
          )}

          {form.serviceModel === "Professional Network Access" && (
            <div className="rounded-xl border border-muted-blue-200 bg-muted-blue-50/60 p-4">
              <label
                htmlFor="enquiry-matching"
                className="block text-sm font-medium text-ink-900"
              >
                Matching Preferences <span className="text-red-600">*</span>
              </label>
              <input
                id="enquiry-matching"
                type="text"
                required
                value={form.matchingPreferences || ""}
                onChange={(e) =>
                  updateField("matchingPreferences", e.target.value)
                }
                placeholder="e.g. Freelancer or agency, 3+ years experience, remote across India or local to city"
                className={inputBaseClass}
              />
              {errors.matchingPreferences && (
                <p className="mt-1.5 text-xs text-red-600">
                  {errors.matchingPreferences}
                </p>
              )}
            </div>
          )}

          {/* Preferred Contact Method as friendly one-tap pills */}
          <div>
            <span className="block text-sm font-medium text-ink-900">
              How should we reach you? <span className="text-red-600">*</span>
            </span>
            <div className="mt-1.5 grid grid-cols-3 gap-2.5">
              {(["WhatsApp", "Phone Call", "Email"] as const).map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => updateField("preferredContactMethod", method)}
                  className={`rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-medium shadow-[0_2px_8px_-3px_rgba(0,35,165,0.06)] transition-all ${
                    form.preferredContactMethod === method
                      ? "border-muted-blue-700 bg-muted-blue-700 text-white"
                      : "border-muted-blue-200/90 bg-white text-ink-900 hover:bg-muted-blue-50"
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>
            {errors.preferredContactMethod && (
              <p className="mt-1.5 text-xs text-red-600">
                {errors.preferredContactMethod}
              </p>
            )}
          </div>

          {/* Requirement Description */}
          <div>
            <label
              htmlFor="enquiry-description"
              className="block text-sm font-medium text-ink-900"
            >
              Tell us about your requirement <span className="text-red-600">*</span>
            </label>
            <textarea
              id="enquiry-description"
              required
              rows={4}
              value={form.requirementDescription}
              onChange={(e) =>
                updateField("requirementDescription", e.target.value)
              }
              placeholder="Share your scope, timeline, city in Gujarat, or any specific expectations..."
              className={inputBaseClass}
            />
            {errors.requirementDescription && (
              <p className="mt-1.5 text-xs text-red-600">
                {errors.requirementDescription}
              </p>
            )}
          </div>

          {/* Optional extra details toggle to keep initial form ultra clean */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowMoreOptions((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-blue-700 transition-colors hover:text-muted-blue-600"
            >
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  showMoreOptions ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
              {showMoreOptions
                ? "Hide specific service option"
                : "Add specific service (optional)"}
            </button>

            {showMoreOptions && (
              <div className="mt-4 rounded-xl border border-muted-blue-100 bg-muted-blue-50/50 p-4">
                <div>
                  <label
                    htmlFor="enquiry-specific-service"
                    className="block text-sm font-medium text-ink-900"
                  >
                    Specific Service (Optional)
                  </label>
                  {activeCategoryObj ? (
                    <select
                      id="enquiry-specific-service"
                      value={form.specificService || ""}
                      onChange={(e) =>
                        updateField("specificService", e.target.value)
                      }
                      className={inputBaseClass}
                    >
                      <option value="">Any / Multiple in this category</option>
                      {activeCategoryObj.services.map((srv) => (
                        <option key={srv} value={srv}>
                          {srv}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id="enquiry-specific-service"
                      type="text"
                      value={form.specificService || ""}
                      onChange={(e) =>
                        updateField("specificService", e.target.value)
                      }
                      placeholder="e.g. Website Development, Packaging"
                      className={inputBaseClass}
                    />
                  )}
                </div>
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
              Submitting Requirement...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Send My Requirement
            </>
          )}
        </button>
      </form>
    </div>
  );
}
