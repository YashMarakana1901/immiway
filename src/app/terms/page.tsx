import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Use (Draft)",
  description: `Draft Terms of Use for ${siteConfig.name}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-gold/50 bg-gold/10 p-4 flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-navy" aria-hidden="true" />
          <p className="text-sm font-medium text-navy">
            <strong>Draft for Review:</strong> These Terms of Use are a draft
            template prepared for review and confirmation by{" "}
            {siteConfig.name} before final publication.
          </p>
        </div>

        <div>
          <h1 className="font-heading text-3xl font-bold text-navy sm:text-4xl">
            Terms of Use
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Last updated: November 2026 (Draft)
          </p>
        </div>

        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 text-sm sm:text-base leading-relaxed text-slate-600 shadow-xs sm:p-8">
          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-navy">
              1. General Information Only
            </h2>
            <p>
              All content on {siteConfig.domain} is provided for general
              information purposes only and does not constitute migration or
              legal advice. Submitting an enquiry form does not create a
              client-agent relationship until a formal client agreement is
              entered into.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-navy">
              2. No Guarantee of Outcome
            </h2>
            <p>
              Australian visa and review decisions are made solely by the
              Department of Home Affairs or the Administrative Review Tribunal
              under applicable legislation. {siteConfig.name} does not guarantee
              any visa grant, invitation, or processing timeframe.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-navy">
              3. Accuracy &amp; External Links
            </h2>
            <p>
              Migration laws, occupation lists, and government fees change
              regularly. While we aim to keep information current, you should
              confirm requirements directly with the Department of Home Affairs
              or during a consultation. External links are provided for
              convenience only.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-navy">
              4. Governing Law
            </h2>
            <p>
              These terms are governed by the laws of Queensland, Australia.
              Questions regarding these terms can be directed to{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-semibold text-teal underline"
              >
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}

