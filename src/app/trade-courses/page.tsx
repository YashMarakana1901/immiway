import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { Badge } from "@/components/ui/badge";
import TradeCoursesShowcase from "@/components/TradeCoursesShowcase";

export const metadata: Metadata = {
  title: "Trade Courses & Vocational Pathways",
  description:
    "Explore Australian trade course areas including Electrical, Plumbing & HVAC, Carpentry, Automotive, Metal Fabrication, and Commercial Cookery, and how they align with visa pathways.",
  alternates: {
    canonical: "/trade-courses",
  },
};

export default function TradeCoursesPage() {
  return (
    <>
      <AuroraBackground>
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <Badge variant="glass" className="rounded-3xl px-4 py-1.5 text-xs">
              Study &amp; Vocational Pathways
            </Badge>
            <h1 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Australian Trade Courses
            </h1>
            <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
              Explore common Australian vocational trade fields and click any
              area below to view example qualifications, training focus, and
              general visa considerations with {siteConfig.agent.name} (MARN{" "}
              {siteConfig.agent.marn}).
            </p>
          </div>
        </div>
      </AuroraBackground>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <TradeCoursesShowcase />
        </div>
      </section>
    </>
  );
}

