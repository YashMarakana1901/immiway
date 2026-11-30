import type { ReactNode } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface BentoGridProps {
  children: ReactNode;
  className?: string;
}

/**
 * Bento Grid layout inspired by Magic UI (MIT).
 */
export function BentoGrid({ children, className }: BentoGridProps) {
  return (
    <div
      className={cn(
        "grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3",
        className
      )}
    >
      {children}
    </div>
  );
}

interface BentoCardProps {
  title: string;
  subclass: string;
  description: string;
  href: string;
  cta?: string;
  icon: LucideIcon;
  className?: string;
}

export function BentoCard({
  title,
  subclass,
  description,
  href,
  cta = "View pathway details",
  icon: Icon,
  className,
}: BentoCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-[0_18px_40px_rgba(19,128,122,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:p-7",
        className
      )}
    >
      {/* Subtle Hover Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-teal/0 blur-2xl transition-all duration-300 group-hover:bg-teal/15"
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex rounded-full bg-navy/8 px-3 py-1 text-xs font-bold text-navy">
            {subclass}
          </span>
          {/* Small decorative neumorphic icon tile on light background */}
          <span className="neu-tile flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-teal transition-colors group-hover:text-navy">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>

        <h3 className="mt-5 font-heading text-xl font-bold text-navy group-hover:text-teal transition-colors">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {description}
        </p>
      </div>

      <div className="relative z-10 mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-teal">
        <span>{cta}</span>
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}

