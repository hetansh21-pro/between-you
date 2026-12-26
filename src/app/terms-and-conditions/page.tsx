import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions governing enquiries, Managed Project Delivery engagements, and Professional Network Access introductions with ${siteConfig.companyName}.`,
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#0D1117] py-16 text-white sm:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-whatsapp-400">
            Legal
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-sm text-muted-blue-200">
            General terms governing use of the {siteConfig.companyName} website
            and service enquiries.
          </p>
        </div>
      </section>

      <section className="bg-[#D6DDE6] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <div className="max-w-3xl space-y-6 text-sm leading-relaxed text-ink-900/85">
          <div>
            <h2 className="text-lg font-bold text-ink-900">
              1. Nature of Services
            </h2>
            <p className="mt-2">
              {siteConfig.companyName} operates as a multi-service business
              solutions platform serving individuals and businesses across
              India. Services listed on this website are executed through our
              network of independent service providers, agencies, suppliers,
              manufacturers, and contractors under either Managed Project
              Delivery or Professional Network Access.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-ink-900">
              2. Managed Project Delivery &amp; Professional Network Access
            </h2>
            <p className="mt-2">
              Under Managed Project Delivery, scope, deliverables, milestones,
              fees, and timelines are governed by a separate written proposal or
              work order agreed prior to commencement. Under Professional
              Network Access, we facilitate structured introductions and earn
              agreed referral fees or commissions; commercial contracts and
              execution warranties rest directly between the client and the
              selected provider unless otherwise agreed in writing.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-ink-900">
              3. Enquiries &amp; Partner Applications
            </h2>
            <p className="mt-2">
              Submitting a requirement or partner application through this
              website does not constitute a binding contract, guaranteed quote,
              or guaranteed project allocation. All engagements are subject to
              scope review and mutual written confirmation.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-ink-900">
              4. Governing Jurisdiction
            </h2>
            <p className="mt-2">
              These terms are governed by the applicable laws of India. For
              questions regarding these terms, please contact{" "}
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
