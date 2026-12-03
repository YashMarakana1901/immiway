"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ChevronDown,
  CheckCircle2,
  ArrowRight,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import {
  tradeCourseCategories,
  commonTradeQualifications,
} from "@/data/tradeCourses";
import { buttonVariants } from "@/components/ui/button";

export default function TradeCoursesShowcase() {
  const [openId, setOpenId] = useState<string | null>(
    tradeCourseCategories[0].id
  );
  const prefersReducedMotion = useReducedMotion();

  function toggleCategory(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* Quick Jump Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {tradeCourseCategories.map((cat) => (
          <a
            key={cat.id}
            href={`#${cat.id}`}
            onClick={() => setOpenId(cat.id)}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-navy shadow-xs hover:border-teal hover:text-teal transition-colors"
          >
            {cat.title}
          </a>
        ))}
      </div>

      {/* Alternating Editorial Trade Blocks with Click-to-Show Details */}
      <div className="space-y-16 sm:space-y-24">
        {tradeCourseCategories.map((cat, idx) => {
          const isPhotoRight = idx % 2 === 0;
          const isOpen = openId === cat.id;
          const panelId = `trade-details-${cat.id}`;

          return (
            <div
              key={cat.id}
              id={cat.id}
              className="scroll-mt-28 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              {/* Text + Click-to-Show Details Column */}
              <div
                className={`space-y-4 lg:col-span-6 ${
                  isPhotoRight ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">
                  {cat.subtitle}
                </p>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl lg:text-4xl">
                  {cat.title}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                  {cat.summary}
                </p>

                {/* Click to Show Details Button */}
                <div className="pt-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleCategory(cat.id)}
                    className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${
                      isOpen
                        ? "bg-navy text-white shadow-sm"
                        : "border border-navy/20 bg-white text-navy shadow-xs hover:border-teal hover:text-teal"
                    }`}
                  >
                    <span>
                      {isOpen ? "Hide Course Details" : "Click to Show Details"}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-gold" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {/* Expandable Details Panel */}
                {isOpen && (
                  <motion.div
                    id={panelId}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 8 }
                    }
                    animate={
                      prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                    }
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="mt-4 space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-md sm:p-6"
                  >
                    <div>
                      <h3 className="flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wider text-navy">
                        <GraduationCap
                          className="h-4 w-4 text-teal"
                          aria-hidden="true"
                        />
                        <span>Example Qualifications</span>
                      </h3>
                      <ul className="mt-2.5 space-y-1.5">
                        {cat.qualifications.map((q) => (
                          <li
                            key={q}
                            className="flex items-start gap-2 text-sm text-ink"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                              aria-hidden="true"
                            />
                            <span>{q}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-slate-100 pt-3">
                      <h3 className="font-heading text-sm font-bold text-navy">
                        Typical Training Focus
                      </h3>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-xs sm:text-sm text-slate-600">
                        {cat.typicalFocus.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl bg-surface p-3.5 text-xs sm:text-sm leading-relaxed text-slate-600 border border-slate-200/70">
                      <span className="font-bold text-navy">
                        Visa &amp; Migration Context:{" "}
                      </span>
                      {cat.visaConsiderations}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <Link
                        href="/contact#enquiry"
                        className={buttonVariants({ variant: "default", size: "sm" })}
                      >
                        <span>Enquire About This Pathway</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <span className="text-[11px] font-medium text-slate-500">
                        Course availability: TO BE CONFIRMED
                      </span>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Photo Column with Offset Accent Frame */}
              <div
                className={`lg:col-span-6 ${
                  isPhotoRight ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleCategory(cat.id)}
                  aria-label={`${
                    isOpen ? "Hide" : "Show"
                  } details for ${cat.title}`}
                  className="group relative mx-auto block w-full max-w-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal rounded-3xl"
                >
                  <div
                    aria-hidden="true"
                    className={`absolute h-full w-full rounded-3xl transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 ${
                      isPhotoRight
                        ? "-bottom-3 -right-3 bg-teal/20 sm:-bottom-4 sm:-right-4"
                        : "-bottom-3 -left-3 bg-navy/15 sm:-bottom-4 sm:-left-4"
                    }`}
                  />
                  <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
                    <Image
                      src={cat.image}
                      alt={cat.imageAlt}
                      width={800}
                      height={540}
                      className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] sm:h-80"
                    />
                    <div className="flex items-center justify-between bg-white/95 px-4 py-2.5 text-xs font-semibold text-navy border-t border-slate-100">
                      <span>{cat.title}</span>
                      <span className="text-teal">
                        {isOpen ? "Showing details" : "Click to view details"}
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Common Qualifications Overview Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="flex flex-col gap-2 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">
              Qualification Reference
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold text-navy">
              Common Australian Trade Qualifications
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal/10 px-3 py-1 text-xs font-semibold text-teal">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>CRICOS &amp; Intake: TO BE CONFIRMED</span>
          </span>
        </div>

        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {commonTradeQualifications.map((qual) => (
            <li
              key={qual}
              className="flex items-start gap-2.5 rounded-xl bg-surface px-4 py-2.5 text-sm text-ink border border-slate-200/60"
            >
              <span
                className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-teal"
                aria-hidden="true"
              />
              <span>{qual}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-navy p-6 text-white sm:flex-row sm:items-center">
          <div>
            <h3 className="font-heading text-lg font-bold text-white">
              Need Advice on Study &amp; Migration Alignment?
            </h3>
            <p className="mt-1 text-sm text-slate-200">
              Discuss Student visa (Subclass 500), Graduate (Subclass 485), and
              skills assessment considerations with Sandip Patel (MARN 2619660).
            </p>
          </div>
          <Link
            href="/contact#enquiry"
            className={buttonVariants({
              variant: "default",
              className: "shrink-0",
            })}
          >
            <span>Book Consultation</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

