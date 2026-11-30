import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AuroraBackgroundProps {
  children: ReactNode;
  className?: string;
}

/**
 * Deep navy aurora background inspired by Aceternity UI (MIT).
 * Uses a single lightweight CSS-animated gradient layer that respects
 * prefers-reduced-motion and reduces blur intensity on mobile.
 */
export function AuroraBackground({
  children,
  className,
}: AuroraBackgroundProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-navy text-white",
        className
      )}
    >
      {/* Single Aurora Gradient Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-20 opacity-60 blur-2xl md:blur-3xl animate-aurora"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 55% 45% at 78% 22%, rgba(19, 128, 122, 0.65) 0%, transparent 70%), radial-gradient(ellipse 45% 40% at 18% 82%, rgba(242, 169, 59, 0.35) 0%, transparent 70%), radial-gradient(ellipse 50% 35% at 50% 10%, rgba(19, 54, 99, 0.85) 0%, transparent 75%)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </section>
  );
}

