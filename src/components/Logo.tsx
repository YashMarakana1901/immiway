import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export default function Logo({ variant = "dark", className = "" }: LogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className={`inline-flex items-center focus-visible:rounded-lg ${className}`}
      aria-label="Immi Way Migration Services — Home"
    >
      <span
        className={`inline-flex items-center overflow-hidden rounded-xl transition-transform duration-200 hover:scale-[1.02] ${
          isLight ? "bg-white px-3 py-1.5 shadow-xs" : ""
        }`}
      >
        <Image
          src="/images/immi-way-logo.jpg"
          alt="Immi Way Migration Services"
          width={260}
          height={96}
          priority
          className="h-12 w-auto object-contain sm:h-14 lg:h-16"
        />
      </span>
    </Link>
  );
}
