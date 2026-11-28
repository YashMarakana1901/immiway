import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Skills Assessment",
  description:
    "General information on Australian Skills Assessments for skilled and employer-sponsored visas, and how Immi Way Migration Services can assist.",
  alternates: {
    canonical: "/skills-assessment",
  },
};

const assessingBodies = [
  {
    name: "VETASSESS",
    scope: "General professional, managerial, and trade occupations (via designated streams).",
  },
  {
    name: "ACS (Australian Computer Society)",
    scope: "Information and Communications Technology (ICT) occupations.",
  },
  {
    name: "Engineers Australia",
    scope: "Engineering professionals, technologists, and engineering associates.",
  },
  {
    name: "TRA (Trades Recognition Australia)",
    scope: "Trade occupations under Job Ready Program, OSAP, and Migration Skills Assessment.",
  },
  {
    name: "CPA Australia / CA ANZ / IPA",
    scope: "Accounting, auditing, and finance-related occupations.",
  },
  {
    name: "AHPRA / ANMAC / Medical Boards",
    scope: "Registered nurses, medical practitioners, and allied health professions.",
  },
];

export default function SkillsAssessmentPage() {
  return (
    <>
      <section className="bg-navy py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
            Pre-Visa Preparation
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Australian Skills Assessments
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Many skilled and employer-sponsored visa pathways require a positive
            skills assessment from the relevant Australian assessing authority
            before you can be invited or lodge a visa application.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <h2 className="font-heading text-2xl font-bold text-navy">
                  What Is a Skills Assessment?
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                  A skills assessment is an independent evaluation by an
                  approved Australian assessing authority to confirm that your
                  qualifications and work experience meet the standards required
                  for your nominated occupation in Australia.
                </p>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                  Each assessing authority sets its own documentary standards,
                  employment reference format, and validity periods. Preparing
                  an accurate, complete submission helps avoid unnecessary delays
                  or negative outcomes.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <h2 className="font-heading text-2xl font-bold text-navy">
                  How We Assist
                </h2>
                <ul className="mt-4 space-y-3">
                  {[
                    "Identifying the appropriate ANZSCO occupation and assessing authority for your background.",
                    "Reviewing your academic transcripts, employment duties, and reference letters against authority guidelines.",
                    "Preparing a clear, well-organised document checklist before submission.",
                    "Coordinating your skills assessment timeline with your broader visa strategy.",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-600"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-teal"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <h2 className="font-heading text-xl font-bold text-navy">
                  Common Documents Required
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-slate-600">
                  {[
                    "Valid passport and identity documents",
                    "Degree, diploma, or trade certificates and full academic transcripts",
                    "Detailed employer reference letters on company letterhead",
                    "Payslips, tax records, or bank statements showing paid employment",
                    "Updated CV / resume and English test results (where required)",
                  ].map((doc) => (
                    <li key={doc} className="flex items-start gap-2.5">
                      <FileText
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                        aria-hidden="true"
                      />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-teal/20 bg-teal/5 p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>MARN {siteConfig.agent.marn}</span>
                </div>
                <h3 className="mt-2 font-heading text-lg font-bold text-navy">
                  Need Help With Your Skills Assessment?
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Book a consultation with {siteConfig.agent.name} to review
                  your occupation and assessing authority requirements.
                </p>
                <Link
                  href="/contact#enquiry"
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gold px-5 py-3 text-sm font-bold text-navy shadow-xs hover:bg-gold-hover transition-colors"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Assessing Bodies */}
          <div>
            <h2 className="font-heading text-2xl font-bold text-navy">
              Examples of Australian Assessing Authorities
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              The relevant authority depends on your nominated occupation. Exact
              authority rules should be confirmed at the time of application.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {assessingBodies.map((body) => (
                <div
                  key={body.name}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <h3 className="font-heading text-base font-bold text-navy">
                    {body.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">{body.scope}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

