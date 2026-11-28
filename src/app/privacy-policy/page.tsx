import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy (Draft)",
  description: `Draft Privacy Policy for ${siteConfig.name}.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-gold/50 bg-gold/10 p-4 flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-navy" aria-hidden="true" />
          <p className="text-sm font-medium text-navy">
            <strong>Draft for Review:</strong> This Privacy Policy is a draft
            template prepared for review and confirmation by{" "}
            {siteConfig.name} before final publication.
          </p>
        </div>

        <div>
          <h1 className="font-heading text-3xl font-bold text-navy sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Last updated: November 2026 (Draft)
          </p>
        </div>

        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 text-sm sm:text-base leading-relaxed text-slate-600 shadow-xs sm:p-8">
          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-navy">
              1. Overview
            </h2>
            <p>
              {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;our&rdquo;,
              &ldquo;us&rdquo;) respects your privacy and handles personal
              information in accordance with the Australian Privacy Principles
              (APPs) under the <em>Privacy Act 1988</em> (Cth), where
              applicable.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-navy">
              2. Information We Collect
            </h2>
            <p>
              When you submit an enquiry or engage our migration services, we
              may collect personal information such as your name, email address,
              phone number, current visa status, visa expiry date, and details
              relevant to your migration enquiry.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-navy">
              3. How We Use Your Information
            </h2>
            <p>
              We use your personal information to respond to your enquiry,
              assess your migration options, provide migration advice and
              representation (where engaged), and meet our statutory obligations
              as a Registered Migration Agent.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-navy">
              4. Storage, Security &amp; Disclosure
            </h2>
            <p>
              We take reasonable steps to protect personal information from
              misuse, loss, and unauthorised access. We do not sell your
              personal information. Information may be disclosed to the
              Department of Home Affairs, skills assessing authorities, or
              relevant tribunals only where necessary to deliver agreed services
              or as required by law.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-navy">
              5. Access &amp; Contact
            </h2>
            <p>
              To request access to or correction of your personal information,
              or to make a privacy enquiry, please contact{" "}
              {siteConfig.agent.name} at{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-semibold text-teal underline"
              >
                {siteConfig.contact.email}
              </a>{" "}
              or {siteConfig.contact.phone}.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}

