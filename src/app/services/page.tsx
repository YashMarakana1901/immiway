import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { visaCategories, getVisasByCategory } from "@/data/visas";

export const metadata: Metadata = {
  title: "Australian Visa Services",
  description:
    "Explore Australian visa pathways including Skilled (189, 190, 491, 191), Employer Sponsored (482, 186, 494, 407), Student (500), Graduate (485), Family, Visitor (600), and ART appeals.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      {/* Header Banner */}
      <section className="bg-navy py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
              Visa Services
            </p>
            <h1 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Australian Visa &amp; Migration Pathways
            </h1>
            <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
              Clear, general information across skilled, employer-sponsored,
              student, graduate, family, visitor, and review pathways. Book a
              consultation with {siteConfig.agent.name} (MARN{" "}
              {siteConfig.agent.marn}) for advice tailored to your situation.
            </p>
          </div>

          {/* Category quick jump pills */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {visaCategories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 transition-colors"
              >
                {cat.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Categories & Cards */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {visaCategories.map((category) => {
            const items = getVisasByCategory(category.id);
            return (
              <div key={category.id} id={category.id} className="scroll-mt-32">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
                    {category.title}
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-base text-slate-600">
                    {category.description}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((visa) => (
                    <Link
                      key={visa.slug}
                      href={`/services/${visa.slug}`}
                      className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:border-teal/40 hover:shadow-md transition-all"
                    >
                      <div>
                        <span className="inline-flex rounded-lg bg-navy/5 px-2.5 py-1 text-xs font-bold text-navy">
                          {visa.subclass}
                        </span>
                        <h3 className="mt-4 font-heading text-lg font-bold text-navy group-hover:text-teal transition-colors">
                          {visa.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {visa.shortDescription}
                        </p>
                      </div>
                      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-teal">
                        <span>View requirements &amp; process</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white border-t border-slate-200 py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>MARN {siteConfig.agent.marn}</span>
            </div>
            <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
              Not Sure Which Visa Pathway Fits Your Situation?
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Speak with Sandip Patel to review your current visa, skills, and
              migration options in plain English.
            </p>
          </div>
          <Link
            href="/contact#enquiry"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-bold text-navy shadow-xs hover:bg-gold-hover transition-colors"
          >
            <span>Book Consultation</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
