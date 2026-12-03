"use client";

import { motion, useReducedMotion } from "framer-motion";

export interface JourneyStep {
  step: string;
  title: string;
  description: string;
}

interface JourneyRoadmapProps {
  steps: JourneyStep[];
}

export default function JourneyRoadmap({ steps }: JourneyRoadmapProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Desktop Winding Flight-Path Timeline */}
      <div className="relative mt-14 hidden lg:block">
        {/* Winding Road SVG */}
        <svg
          viewBox="0 0 1200 220"
          fill="none"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-56"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Outer soft road */}
          <path
            d="M 0 110 C 150 25, 250 195, 420 110 C 590 25, 720 195, 900 110 C 1020 50, 1110 150, 1200 110"
            stroke="rgba(255, 255, 255, 0.14)"
            strokeWidth="26"
            strokeLinecap="round"
          />
          {/* Dashed centre line */}
          <path
            d="M 0 110 C 150 25, 250 195, 420 110 C 590 25, 720 195, 900 110 C 1020 50, 1110 150, 1200 110"
            stroke="rgba(242, 169, 59, 0.7)"
            strokeWidth="2.5"
            strokeDasharray="10 10"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative z-20 grid grid-cols-4 gap-6 px-4 sm:px-6 lg:px-10">
          {steps.map((item, idx) => {
            const isTop = idx % 2 === 0;
            return (
              <div
                key={item.step}
                className={`flex flex-col items-center ${
                  isTop ? "pb-36" : "pt-36"
                }`}
              >
                {!isTop && (
                  <div className="mb-3 flex flex-col items-center" aria-hidden="true">
                    <span className="h-3.5 w-3.5 rounded-full bg-gold ring-4 ring-gold/25" />
                    <span className="h-8 w-0.5 bg-gold/60" />
                  </div>
                )}

                <motion.div
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: isTop ? -14 : 14 }
                  }
                  whileInView={
                    prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                  }
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="glass-dark w-full rounded-2xl p-6 text-center hover:border-gold/50 transition-colors"
                >
                  <span className="inline-flex rounded-full bg-gold px-3.5 py-1 font-heading text-xs font-bold uppercase tracking-wider text-navy">
                    Step {item.step}
                  </span>
                  <h3 className="mt-3.5 font-heading text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    {item.description}
                  </p>
                </motion.div>

                {isTop && (
                  <div className="mt-3 flex flex-col items-center" aria-hidden="true">
                    <span className="h-8 w-0.5 bg-gold/60" />
                    <span className="h-3.5 w-3.5 rounded-full bg-gold ring-4 ring-gold/25" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile & Tablet Vertical Connected Timeline */}
      <div className="relative mt-8 space-y-4 pl-7 lg:hidden">
        <div
          className="absolute top-4 bottom-4 left-2.5 w-0.5 bg-gradient-to-b from-gold via-teal to-gold/40"
          aria-hidden="true"
        />
        {steps.map((item) => (
          <div key={item.step} className="relative">
            <span
              className="absolute -left-[1.45rem] top-5 h-3.5 w-3.5 rounded-full bg-gold ring-4 ring-navy"
              aria-hidden="true"
            />
            <div className="glass-dark rounded-2xl p-5">
              <span className="inline-flex rounded-full bg-gold px-3 py-0.5 font-heading text-xs font-bold uppercase tracking-wider text-navy">
                Step {item.step}
              </span>
              <h3 className="mt-3 font-heading text-lg font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

