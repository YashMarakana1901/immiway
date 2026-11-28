import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, ArrowRight, ExternalLink, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Sandip Patel (Registered Migration Agent, MARN 2619660) and learn how Immi Way Migration Services supports individuals, families, and employers.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
            About Immi Way
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Clear Guidance for Your Australian Migration Journey
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Immi Way Migration Services is based in Heathwood, Queensland,
            providing structured migration assistance across Australia and
            overseas.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-md">
                <Image
                  src="/images/sandip-patel.jpg"
                  alt="Sandip Patel, Registered Migration Agent (MARN 2619660)"
                  width={600}
                  height={450}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal">
                  Registered Migration Agent
                </p>
                <h2 className="mt-1 font-heading text-3xl font-bold text-navy sm:text-4xl">
                  {siteConfig.agent.name}
                </h2>
                <p className="mt-1 text-sm font-semibold text-slate-600">
                  MARN {siteConfig.agent.marn}
                </p>
              </div>

              <p className="text-base leading-relaxed text-slate-600">
                Navigating Australian migration rules can feel overwhelming,
                especially when legislation and policy settings change. At Immi
                Way Migration Services, {siteConfig.agent.name} works directly
                with individuals, families, and Australian employers to explain
                relevant visa options in plain English.
              </p>

              <p className="text-base leading-relaxed text-slate-600">
                Every matter is approached with careful attention to detail,
                transparent communication, and adherence to the Office of the
                Migration Agents Registration Authority (OMARA) Code of Conduct.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact#enquiry"
                  className="inline-flex items-center gap-2 rounded-xl bg-gold px-6 py-3 text-sm font-bold text-navy shadow-xs hover:bg-gold-hover transition-colors"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={siteConfig.agent.omaraRegisterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:underline"
                >
                  <span>Verify MARN {siteConfig.agent.marn} on OMARA</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* How we work */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                title: "Registered & Accountable",
                body: `Practising under OMARA registration (MARN ${siteConfig.agent.marn}) and bound by the statutory Code of Conduct.`,
              },
              {
                title: "Plain-English Advice",
                body: "We explain general eligibility criteria, document checklists, and potential risks clearly without unnecessary jargon.",
              },
              {
                title: "Realistic Expectations",
                body: "Visa decisions and processing timeframes rest solely with the Department of Home Affairs. We focus on thorough preparation.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center gap-2 text-teal">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-heading text-lg font-bold text-navy">
                    {card.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {card.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-teal" aria-hidden="true" />
              <div>
                <p className="font-heading text-base font-bold text-navy">
                  OMARA Code of Conduct
                </p>
                <p className="text-sm text-slate-600">
                  Read about our professional obligations and consumer guide on
                  our Code of Conduct page.
                </p>
              </div>
            </div>
            <Link
              href="/code-of-conduct"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-teal hover:underline"
            >
              <span>View Code of Conduct</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
