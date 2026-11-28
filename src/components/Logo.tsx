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
          isLight ? "bg-white px-2.5 py-1 shadow-xs" : ""
        }`}
      >
        <Image
          src="/images/immi-way-logo.jpg"
          alt="Immi Way Migration Services"
          width={180}
          height={64}
          priority
          className="h-11 w-auto object-contain sm:h-12"
        />
      </span>
    </Link>
  );
}
