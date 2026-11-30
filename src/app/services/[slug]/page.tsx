import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileText,
  Calendar,
  ShieldCheck,
  AlertTriangle,
  ChevronRight,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { visaServices, getVisaBySlug } from "@/data/visas";
import FaqAccordion from "@/components/FaqAccordion";

export function generateStaticParams() {
  return visaServices.map((visa) => ({
    slug: visa.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const visa = getVisaBySlug(slug);

  if (!visa) {
    return {
      title: "Visa Service Not Found",
    };
  }

  return {
    title: `${visa.title} (${visa.subclass})`,
    description: visa.shortDescription,
    alternates: {
      canonical: `/services/${visa.slug}`,
    },
    openGraph: {
      title: `${visa.title} (${visa.subclass}) | ${siteConfig.name}`,
      description: visa.shortDescription,
    },
  };
}

export default async function VisaServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const visa = getVisaBySlug(slug);

  if (!visa) {
    notFound();
  }

  return (
    <>
      {/* Hero Header */}
      <section className="bg-navy py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300"
          >
            <Link href="/" className="hover:text-gold">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link href="/services" className="hover:text-gold">
              Visa Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-white font-medium">{visa.subclass}</span>
          </nav>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="rounded-lg bg-gold px-3 py-1 text-xs font-bold text-navy">
              {visa.subclass}
            </span>
            <span className="rounded-lg border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-slate-100">
              {visa.categoryLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
              <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>Last reviewed: {visa.lastReviewed}</span>
            </span>
          </div>

          <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {visa.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {visa.shortDescription}
          </p>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Content */}
          <div className="min-w-0 space-y-10 lg:col-span-8">
            {/* Overview */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-navy">
                Overview
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {visa.overview}
              </p>
            </div>

            {/* Who it may suit */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-navy">
                Who It May Suit
              </h2>
              <ul className="mt-4 space-y-3">
                {visa.whoItMaySuit.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-600">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <span className="text-sm sm:text-base leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* General Requirements */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-navy">
                General Requirements
              </h2>
              <ul className="mt-4 space-y-3">
                {visa.generalRequirements.map((req) => (
                  <li key={req} className="flex items-start gap-3 text-slate-600">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <span className="text-sm sm:text-base leading-relaxed">
                      {req}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Process */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-navy">
                Typical Process
              </h2>
              <ol className="mt-5 space-y-4">
                {visa.process.map((step, index) => (
                  <li key={step} className="flex items-start gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy font-heading text-xs font-bold text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="pt-1 text-sm sm:text-base leading-relaxed text-slate-600">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Documents to Prepare */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-navy">
                Documents to Prepare
              </h2>
              <ul className="mt-4 space-y-3">
                {visa.documentsToPrepare.map((doc) => (
                  <li key={doc} className="flex items-start gap-3 text-slate-600">
                    <FileText
                      className="mt-0.5 h-5 w-5 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <span className="text-sm sm:text-base leading-relaxed">
                      {doc}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* TO BE CONFIRMED callout if applicable */}
            {visa.toBeConfirmed && visa.toBeConfirmed.length > 0 && (
              <div className="rounded-2xl border border-gold/50 bg-gold/10 p-6">
                <div className="flex items-start gap-3">
                  <AlertTriangle
                    className="mt-0.5 h-5 w-5 shrink-0 text-navy"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-heading text-base font-bold text-navy">
                      Items to Confirm at Consultation (TO BE CONFIRMED)
                    </h3>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-ink">
                      {visa.toBeConfirmed.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* FAQ */}
            {visa.faqs.length > 0 && (
              <div>
                <h2 className="font-heading text-2xl font-bold text-navy mb-4">
                  Frequently Asked Questions
                </h2>
                <FaqAccordion items={visa.faqs} />
              </div>
            )}
          </div>

          {/* Sticky Sidebar */}
          <aside className="min-w-0 lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="inline-flex items-center gap-2 rounded-full bg-teal/10 px-3 py-1 text-xs font-semibold text-teal">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>MARN {siteConfig.agent.marn}</span>
                </div>
                <h2 className="mt-4 font-heading text-xl font-bold text-navy">
                  Discuss {visa.subclass} With Us
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Every applicant&apos;s visa history and eligibility is
                  different. Book a consultation with {siteConfig.agent.name} to
                  review your circumstances.
                </p>

                <div className="mt-6 space-y-3">
                  <Link
                    href="/contact#enquiry"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-5 py-3 text-sm font-bold text-navy shadow-xs hover:bg-gold-hover transition-colors"
                  >
                    <span>Enquire About This Visa</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={visa.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-surface px-4 py-3 text-xs sm:text-sm font-semibold text-navy hover:border-teal hover:text-teal transition-colors"
                  >
                    <span>{visa.officialLabel}</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-surface p-5 text-xs leading-relaxed text-slate-600">
                <p className="font-semibold text-navy">General Information Only</p>
                <p className="mt-1">
                  This page provides general information as at {visa.lastReviewed}{" "}
                  and does not constitute migration advice. Fees, processing
                  times, and legislative criteria are set by the Australian
                  Government and may change without notice.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

