"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Compass,
  Building2,
  GraduationCap,
  HeartHandshake,
  Plane,
  Scale,
} from "lucide-react";
import { BentoGrid, BentoCard } from "@/components/ui/bento-grid";

interface ShowcaseVisa {
  slug: string;
  title: string;
  subclass: string;
  description: string;
  span?: string;
}

interface ShowcaseTab {
  id: string;
  label: string;
  visas: ShowcaseVisa[];
}

const tabs: ShowcaseTab[] = [
  {
    id: "skilled",
    label: "Skilled Migration",
    visas: [
      {
        slug: "skilled-independent-189",
        title: "Skilled Independent Visa",
        subclass: "Subclass 189",
        description:
          "Points-tested permanent visa for invited skilled workers without state or employer sponsorship.",
        span: "lg:col-span-2",
      },
      {
        slug: "skilled-nominated-190",
        title: "Skilled Nominated Visa",
        subclass: "Subclass 190",
        description:
          "Permanent points-tested visa for skilled workers nominated by a state or territory government.",
      },
      {
        slug: "skilled-work-regional-491",
        title: "Skilled Work Regional",
        subclass: "Subclass 491",
        description:
          "Provisional visa for skilled workers living and working in designated regional Australia.",
      },
      {
        slug: "skilled-regional-191",
        title: "Permanent Residence (Regional)",
        subclass: "Subclass 191",
        description:
          "Permanent pathway for eligible Subclass 491 and 494 provisional visa holders.",
        span: "lg:col-span-2",
      },
    ],
  },
  {
    id: "employer",
    label: "Employer Sponsored",
    visas: [
      {
        slug: "skills-in-demand-482",
        title: "Skills in Demand Visa",
        subclass: "Subclass 482",
        description:
          "Temporary employer-sponsored visa enabling Australian businesses to sponsor skilled workers.",
        span: "lg:col-span-2",
      },
      {
        slug: "employer-nomination-186",
        title: "Employer Nomination Scheme",
        subclass: "Subclass 186",
        description:
          "Permanent employer-sponsored visa across TRT, Direct Entry, and Labour Agreement streams.",
      },
      {
        slug: "employer-sponsored-regional-494",
        title: "Employer Sponsored Regional",
        subclass: "Subclass 494",
        description:
          "Provisional regional employer-sponsored pathway for designated regional areas.",
      },
      {
        slug: "training-visa-407",
        title: "Training Visa",
        subclass: "Subclass 407",
        description:
          "Structured workplace-based occupational training and professional development in Australia.",
        span: "lg:col-span-2",
      },
    ],
  },
  {
    id: "study",
    label: "Student & Graduate",
    visas: [
      {
        slug: "student-visa-500",
        title: "Student Visa",
        subclass: "Subclass 500",
        description:
          "Full-time study at a registered Australian education provider with Genuine Student support.",
        span: "lg:col-span-2",
      },
      {
        slug: "temporary-graduate-485",
        title: "Temporary Graduate Visa",
        subclass: "Subclass 485",
        description:
          "Post-study temporary work pathway for eligible recent Australian graduates.",
      },
    ],
  },
  {
    id: "family-reviews",
    label: "Family, Visitor & Reviews",
    visas: [
      {
        slug: "partner-visa-820-801",
        title: "Partner Visa (Onshore)",
        subclass: "820 / 801",
        description:
          "Two-stage onshore partner pathway for spouses and de facto partners of eligible sponsors.",
      },
      {
        slug: "partner-visa-309-100",
        title: "Partner Visa (Offshore)",
        subclass: "309 / 100",
        description:
          "Two-stage offshore partner pathway for applicants joining their partner in Australia.",
      },
      {
        slug: "parent-visas",
        title: "Parent Visas",
        subclass: "Parent Streams",
        description:
          "Permanent and temporary parent visa options for parents of settled Australians.",
      },
      {
        slug: "child-visas",
        title: "Child Visas",
        subclass: "Onshore / Offshore",
        description:
          "Pathways for dependent children of Australian citizens or permanent residents.",
      },
      {
        slug: "visitor-visa-600",
        title: "Visitor Visa",
        subclass: "Subclass 600",
        description:
          "Tourist, family-sponsored, and business visitor streams for short stays.",
      },
      {
        slug: "art-appeals",
        title: "ART Appeals & NOICC",
        subclass: "ART / NOICC",
        description:
          "Merits review applications and urgent responses to Notices of Intention to Consider Cancellation.",
      },
    ],
  },
];

function getTabIcon(id: string) {
  switch (id) {
    case "skilled":
      return Compass;
    case "employer":
      return Building2;
    case "study":
      return GraduationCap;
    default:
      return HeartHandshake;
  }
}

export default function InteractiveVisaShowcase() {
  const [activeTabId, setActiveTabId] = useState<string>("skilled");
  const prefersReducedMotion = useReducedMotion();
  const activeTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];

  return (
    <div className="mt-10">
      {/* Pill Tab Selector */}
      <div
        role="tablist"
        aria-label="Visa service categories"
        className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-2 sm:gap-3"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTabId;
          const TabIcon = getTabIcon(tab.id);
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setActiveTabId(tab.id)}
              className={`relative inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-3.5 py-2 sm:px-5 sm:py-3 text-xs sm:text-sm font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${
                isActive
                  ? "text-white shadow-md"
                  : "border border-slate-200 bg-white text-navy shadow-xs hover:border-teal/40 hover:text-teal"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={prefersReducedMotion ? undefined : "activeVisaPill"}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-navy to-teal"
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <TabIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Magic UI-inspired Bento Grid */}
      <motion.div
        key={activeTab.id}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="mt-10"
      >
        <BentoGrid>
          {activeTab.visas.map((visa) => {
            const CardIcon =
              visa.slug === "visitor-visa-600"
                ? Plane
                : visa.slug === "art-appeals"
                  ? Scale
                  : getTabIcon(activeTab.id);

            return (
              <BentoCard
                key={visa.slug}
                title={visa.title}
                subclass={visa.subclass}
                description={visa.description}
                href={`/services/${visa.slug}`}
                icon={CardIcon}
                className={visa.span}
              />
            );
          })}
        </BentoGrid>
      </motion.div>
    </div>
  );
}
