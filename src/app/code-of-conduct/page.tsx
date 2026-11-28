import type { Metadata } from "next";
import { AlertTriangle, ExternalLink, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "OMARA Code of Conduct (Draft)",
  description: `Information on the OMARA Code of Conduct for Registered Migration Agent ${siteConfig.agent.name} (MARN ${siteConfig.agent.marn}).`,
  alternates: { canonical: "/code-of-conduct" },
};

export default function CodeOfConductPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-gold/50 bg-gold/10 p-4 flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-navy" aria-hidden="true" />
          <p className="text-sm font-medium text-navy">
            <strong>Draft for Review:</strong> This page is a draft summary
            prepared for review by {siteConfig.name}.
          </p>
        </div>

        <div>
          <h1 className="font-heading text-3xl font-bold text-navy sm:text-4xl">
            OMARA Code of Conduct
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {siteConfig.agent.name} &middot; {siteConfig.agent.role} &middot;
            MARN {siteConfig.agent.marn}
          </p>
        </div>

        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 text-sm sm:text-base leading-relaxed text-slate-600 shadow-xs sm:p-8">
          <div className="flex items-start gap-3 rounded-xl bg-teal/5 border border-teal/20 p-4">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
            <p className="text-sm text-navy">
              In Australia, Registered Migration Agents are regulated by the{" "}
              <strong>
                Office of the Migration Agents Registration Authority (OMARA)
              </strong>{" "}
              and must comply with the statutory{" "}
              <em>Migration Agents Code of Conduct</em>.
            </p>
          </div>

          <p>
            The Code of Conduct sets out the professional, ethical, and
            financial obligations that Registered Migration Agents owe to their
            clients, including acting honestly and in the client&apos;s best
            interests, providing clear written agreements before starting work,
            maintaining client confidentiality, and keeping clients informed of
            the progress of their matter.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href={siteConfig.agent.omaraCodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-light transition-colors"
            >
              <span>Read the Official OMARA Code of Conduct</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.agent.omaraRegisterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy hover:bg-slate-50 transition-colors"
            >
              <span>Search the OMARA Register</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

