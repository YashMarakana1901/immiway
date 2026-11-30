"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Compass,
  Building2,
  GraduationCap,
  ClipboardCheck,
} from "lucide-react";

const orbitNodes = [
  {
    label: "Skilled Visas",
    sub: "189 · 190 · 491",
    href: "/services#skilled",
    icon: Compass,
    position: "top-2 left-2 sm:top-4 sm:left-4",
    delay: 0,
  },
  {
    label: "Employer Sponsored",
    sub: "482 · 186 · 494",
    href: "/services#employer-sponsored",
    icon: Building2,
    position: "top-2 right-2 sm:top-4 sm:right-4",
    delay: 0.4,
  },
  {
    label: "Student & Graduate",
    sub: "500 · 485",
    href: "/services#student-graduate",
    icon: GraduationCap,
    position: "bottom-3 left-2 sm:bottom-4 sm:left-4",
    delay: 0.8,
  },
  {
    label: "Skills Assessment",
    sub: "Occupation Review",
    href: "/skills-assessment",
    icon: ClipboardCheck,
    position: "bottom-3 right-2 sm:bottom-4 sm:right-4",
    delay: 1.2,
  },
];

export default function MigrationOrbitHub() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="glass-dark relative mx-auto flex w-full max-w-[460px] flex-col items-center justify-between overflow-hidden rounded-3xl p-4 sm:p-6">
      {/* Ambient soft glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 42%, rgba(19, 128, 122, 0.55) 0%, transparent 62%)",
        }}
      />

      {/* Orbital Canvas */}
      <div className="relative flex h-[310px] w-full items-center justify-center sm:h-[340px]">
        {/* Outer rotating dashed ring */}
        <motion.svg
          viewBox="0 0 260 260"
          className="pointer-events-none absolute h-52 w-52 sm:h-60 sm:w-60"
          aria-hidden="true"
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 40, repeat: Infinity, ease: "linear" }
          }
        >
          <circle
            cx="130"
            cy="130"
            r="118"
            fill="none"
            stroke="rgba(242, 169, 59, 0.45)"
            strokeWidth="1.75"
            strokeDasharray="7 7"
          />
          <circle
            cx="130"
            cy="130"
            r="92"
            fill="none"
            stroke="rgba(255, 255, 255, 0.22)"
            strokeWidth="1.25"
            strokeDasharray="4 6"
          />
        </motion.svg>

        {/* Central Immi Way Medallion */}
        <motion.div
          animate={
            prefersReducedMotion ? undefined : { scale: [1, 1.03, 1] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
          }
          className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full border border-white/30 bg-gradient-to-br from-teal/90 via-navy to-navy-light p-3 text-center shadow-[0_12px_36px_rgba(11,37,69,0.55)] sm:h-32 sm:w-32"
        >
          <svg
            width="34"
            height="34"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 17C7.5 17 8.5 9 13 9H19"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M15.5 5.5L19.5 9L15.5 12.5"
              stroke="#F2A93B"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="4" cy="17" r="1.75" fill="#F2A93B" />
          </svg>
          <span className="mt-1 font-heading text-xs font-bold tracking-wide text-white sm:text-sm">
            Immi Way
          </span>
          <span className="text-[10px] font-semibold text-gold">
            MARN 2619660
          </span>
        </motion.div>

        {/* 4 Floating Pathway Nodes */}
        {orbitNodes.map((node) => {
          const Icon = node.icon;
          return (
            <motion.div
              key={node.label}
              className={`absolute z-20 ${node.position}`}
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, -5, 0] }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                      duration: 3.6,
                      delay: node.delay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
            >
              <Link
                href={node.href}
                className="group flex items-center gap-2 rounded-2xl border border-white/25 bg-white/95 px-2.5 py-2 shadow-lg backdrop-blur-md hover:scale-105 hover:border-gold transition-transform sm:gap-2.5 sm:px-3.5 sm:py-2.5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-navy text-gold group-hover:bg-teal group-hover:text-white transition-colors sm:h-9 sm:w-9">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 leading-tight">
                  <span className="block font-heading text-[11px] font-bold text-navy sm:text-xs">
                    {node.label}
                  </span>
                  <span className="block text-[10px] font-medium text-teal">
                    {node.sub}
                  </span>
                </span>
              </Link>
            </motion.div>
          );
        })}

      </div>
    </div>
  );
}

