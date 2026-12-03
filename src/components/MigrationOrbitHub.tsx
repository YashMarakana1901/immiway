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
    position: "top-3 left-3",
    delay: 0,
  },
  {
    label: "Employer Sponsored",
    sub: "482 · 186 · 494",
    href: "/services#employer-sponsored",
    icon: Building2,
    position: "top-3 right-3",
    delay: 0.4,
  },
  {
    label: "Student & Graduate",
    sub: "500 · 485",
    href: "/services#student-graduate",
    icon: GraduationCap,
    position: "bottom-3 left-3",
    delay: 0.8,
  },
  {
    label: "Skills Assessment",
    sub: "Occupation Review",
    href: "/skills-assessment",
    icon: ClipboardCheck,
    position: "bottom-3 right-3",
    delay: 1.2,
  },
];

export default function MigrationOrbitHub() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="glass-dark relative mx-auto flex w-full max-w-[480px] flex-col items-center justify-center overflow-hidden rounded-3xl p-4 sm:p-6">
      {/* Ambient dual-tone glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, rgba(19, 128, 122, 0.55) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(242, 169, 59, 0.25) 0%, transparent 45%)",
        }}
      />

      {/* Mobile Layout (< 640px): Clean stacked medallion + 2x2 grid (zero overlap) */}
      <div className="relative z-10 flex w-full flex-col items-center gap-4 py-2 sm:hidden">
        <div className="relative flex h-32 w-32 items-center justify-center">
          <motion.svg
            viewBox="0 0 160 160"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 36, repeat: Infinity, ease: "linear" }
            }
          >
            <circle
              cx="80"
              cy="80"
              r="72"
              fill="none"
              stroke="rgba(242, 169, 59, 0.5)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <circle cx="80" cy="8" r="3.5" fill="#F2A93B" />
          </motion.svg>

          <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full border border-white/35 bg-gradient-to-br from-teal via-navy to-navy-light p-2 text-center shadow-lg ring-2 ring-gold/30">
            <svg
              width="26"
              height="26"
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
            <span className="mt-0.5 font-heading text-[11px] font-bold text-white">
              Immi Way
            </span>
            <span className="text-[9px] font-semibold text-gold">
              MARN 2619660
            </span>
          </div>
        </div>

        <div className="grid w-full grid-cols-2 gap-2.5">
          {orbitNodes.map((node) => {
            const Icon = node.icon;
            return (
              <Link
                key={node.label}
                href={node.href}
                className="flex items-center gap-2 rounded-2xl border border-white/35 bg-white/95 p-2.5 shadow-md"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-navy text-gold">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 leading-tight">
                  <span className="block truncate font-heading text-[11px] font-bold text-navy">
                    {node.label}
                  </span>
                  <span className="block truncate text-[10px] font-semibold text-teal">
                    {node.sub}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Tablet & Desktop Orbital Canvas (640px+) */}
      <div className="relative hidden h-[380px] w-full items-center justify-center sm:flex">
        {/* Static diagonal connector beams */}
        <svg
          viewBox="0 0 400 320"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          aria-hidden="true"
        >
          <line
            x1="80"
            y1="55"
            x2="320"
            y2="265"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1"
            strokeDasharray="4 5"
          />
          <line
            x1="320"
            y1="55"
            x2="80"
            y2="265"
            stroke="rgba(242,169,59,0.55)"
            strokeWidth="1"
            strokeDasharray="4 5"
          />
        </svg>

        {/* Outer rotating dashed ring with orbiting gold dot */}
        <motion.svg
          viewBox="0 0 280 280"
          className="pointer-events-none absolute h-68 w-68"
          aria-hidden="true"
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 36, repeat: Infinity, ease: "linear" }
          }
        >
          <circle
            cx="140"
            cy="140"
            r="128"
            fill="none"
            stroke="rgba(242, 169, 59, 0.48)"
            strokeWidth="1.5"
            strokeDasharray="7 7"
          />
          <circle cx="140" cy="12" r="4.5" fill="#F2A93B" />
          <circle cx="140" cy="268" r="3.5" fill="#13807A" />
        </motion.svg>

        {/* Inner counter-rotating ring */}
        <motion.svg
          viewBox="0 0 220 220"
          className="pointer-events-none absolute h-52 w-52"
          aria-hidden="true"
          animate={prefersReducedMotion ? undefined : { rotate: -360 }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 28, repeat: Infinity, ease: "linear" }
          }
        >
          <circle
            cx="110"
            cy="110"
            r="98"
            fill="none"
            stroke="rgba(255, 255, 255, 0.25)"
            strokeWidth="1.25"
            strokeDasharray="4 6"
          />
          <circle cx="208" cy="110" r="3.5" fill="#FFFFFF" />
        </motion.svg>

        {/* Central Immi Way Medallion */}
        <motion.div
          animate={
            prefersReducedMotion ? undefined : { scale: [1, 1.04, 1] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
          }
          className="relative z-10 flex h-34 w-34 flex-col items-center justify-center rounded-full border border-white/35 bg-gradient-to-br from-teal via-navy to-navy-light p-3 text-center shadow-[0_14px_40px_rgba(11,37,69,0.6)] ring-4 ring-gold/25"
        >
          <svg
            width="36"
            height="36"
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
          <span className="mt-1 font-heading text-sm font-bold tracking-wide text-white">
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
                prefersReducedMotion ? undefined : { y: [0, -5, 0] }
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
                className="group flex items-center gap-2.5 rounded-2xl border border-white/40 bg-white/95 px-3.5 py-2.5 shadow-[0_10px_24px_rgba(11,37,69,0.22)] backdrop-blur-md transition-all hover:scale-105 hover:border-gold hover:shadow-[0_12px_28px_rgba(242,169,59,0.28)]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy text-gold transition-colors group-hover:bg-teal group-hover:text-white">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 leading-tight">
                  <span className="block font-heading text-xs font-bold text-navy">
                    {node.label}
                  </span>
                  <span className="block text-[10px] font-semibold text-teal">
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
