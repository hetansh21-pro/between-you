import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.companyName} describing how enquiry and partner information is collected and handled.`,
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#0D1117] py-16 text-white sm:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-whatsapp-400">
            Legal
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-muted-blue-200">
            Applies to enquiries and partner applications submitted to{" "}
            {siteConfig.companyName} in India.
          </p>
        </div>
      </section>

      <section className="bg-[#D6DDE6] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <div className="max-w-3xl space-y-6 text-sm leading-relaxed text-ink-900/85">
          <div>
            <h2 className="text-lg font-bold text-ink-900">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit a service requirement or partner application, we
              collect the contact details and project information you
              voluntarily provide, such as your name, company name, email
              address, phone number, city, budget range, and requirement
              description.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-ink-900">
              2. How We Use Your Information
            </h2>
            <p className="mt-2">
              We use your information strictly to evaluate your requirement,
              communicate with you via your preferred channel (WhatsApp, phone,
              or email), identify suitable execution partners or suppliers, and
              coordinate requested services.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-ink-900">
              3. Sharing With Execution Partners
            </h2>
            <p className="mt-2">
              To prepare quotations or execute your request, relevant project
              specifications may be shared with shortlisted service providers,
              suppliers, manufacturers, or contractors strictly on a
              need-to-know basis. We do not sell your personal contact list to
              unrelated third-party marketers.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-ink-900">
              4. Data Security &amp; Retention
            </h2>
            <p className="mt-2">
              Form submissions transmitted through our website are processed
              using server-side environment controls and retained only as long
              as necessary for business correspondence, coordination, or legal
              compliance.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-ink-900">
              5. Contact Regarding Your Data
            </h2>
            <p className="mt-2">
              You may request access, correction, or deletion of your enquiry
              data at any time by contacting us at{" "}
              <a
                href={`mailto:${siteConfig.businessEmail}`}
                className="font-medium text-muted-blue-700 underline underline-offset-2"
              >
                {siteConfig.businessEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
