"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MapPin,
  Mail,
  Phone,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  Compass,
  Building2,
  GraduationCap,
  HeartHandshake,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { buttonVariants } from "@/components/ui/button";
import Logo from "./Logo";

const categoryIcons = [Compass, Building2, GraduationCap, HeartHandshake];

export default function Header() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [openMobileCategory, setOpenMobileCategory] = useState<string | null>(
    null
  );
  const megaMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (
        megaMenuRef.current &&
        !megaMenuRef.current.contains(e.target as Node)
      ) {
        setMegaOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top contact bar */}
      <div className="bg-navy text-slate-100 text-xs sm:text-sm border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-2 sm:px-6 lg:px-8">
          <div className="hidden md:flex items-center gap-2 text-slate-200">
            <MapPin className="h-3.5 w-3.5 text-gold shrink-0" aria-hidden="true" />
            <span>{siteConfig.contact.address}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 ml-auto w-full md:w-auto justify-between md:justify-end">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-gold transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-gold shrink-0" aria-hidden="true" />
              <span>{siteConfig.contact.email}</span>
            </a>
            <a
              href={siteConfig.contact.phoneLink}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-gold transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-gold shrink-0" aria-hidden="true" />
              <span>{siteConfig.contact.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Floating glass navigation */}
      <div className="px-3 pt-2.5 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className="glass-nav mx-auto max-w-7xl rounded-2xl"
        >
          <div className="flex items-center justify-between px-4 py-2 sm:px-5">
          <Logo variant="dark" />

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {siteConfig.navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              if ("hasMegaMenu" in link && link.hasMegaMenu) {
                return (
                  <div
                    key={link.href}
                    ref={megaMenuRef}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                    onMouseLeave={() => setMegaOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={megaOpen}
                      aria-haspopup="true"
                      onClick={() => setMegaOpen((prev) => !prev)}
                      className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                        isActive
                          ? "text-teal bg-teal/5"
                          : "text-ink hover:text-teal hover:bg-slate-50"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          megaOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Unique Split-Panel Dropdown anchored directly below Visa Services */}
                    {megaOpen && (
                      <div className="absolute left-1/2 top-full z-50 w-[min(92vw,46rem)] -translate-x-1/2 pt-2">
                        <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_24px_60px_rgba(11,37,69,0.2)]">
                          <div className="grid grid-cols-12">
                            {/* Left Category Rail */}
                            <div className="col-span-5 bg-gradient-to-b from-navy via-[#0F355C] to-teal-dark p-4 text-white">
                              <p className="px-2.5 pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-gold">
                                Visa Pathways
                              </p>
                              <ul className="space-y-1">
                                {siteConfig.visaMegaMenu.map((category, idx) => {
                                  const CatIcon = categoryIcons[idx] ?? Compass;
                                  const isSelected = activeCategoryIdx === idx;
                                  return (
                                    <li key={category.title}>
                                      <button
                                        type="button"
                                        onMouseEnter={() => setActiveCategoryIdx(idx)}
                                        onFocus={() => setActiveCategoryIdx(idx)}
                                        onClick={() => setActiveCategoryIdx(idx)}
                                        className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition-all ${
                                          isSelected
                                            ? "bg-white/15 text-white shadow-xs ring-1 ring-white/25"
                                            : "text-slate-200 hover:bg-white/10 hover:text-white"
                                        }`}
                                      >
                                        <span className="flex items-center gap-2.5 min-w-0">
                                          <span
                                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                                              isSelected
                                                ? "bg-gold text-navy"
                                                : "bg-white/10 text-gold"
                                            }`}
                                          >
                                            <CatIcon
                                              className="h-3.5 w-3.5"
                                              aria-hidden="true"
                                            />
                                          </span>
                                          <span className="truncate">
                                            {category.title}
                                          </span>
                                        </span>
                                        <ArrowRight
                                          className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                                            isSelected
                                              ? "translate-x-0.5 text-gold"
                                              : "opacity-40"
                                          }`}
                                          aria-hidden="true"
                                        />
                                      </button>
                                    </li>
                                  );
                                })}
                              </ul>

                              <div className="mt-4 border-t border-white/15 pt-3 px-2">
                                <div className="flex items-center gap-1.5 text-[11px] text-slate-200">
                                  <ShieldCheck
                                    className="h-3.5 w-3.5 shrink-0 text-gold"
                                    aria-hidden="true"
                                  />
                                  <span>MARN {siteConfig.agent.marn}</span>
                                </div>
                              </div>
                            </div>

                            {/* Right Visa Links Panel */}
                            <div className="col-span-7 flex flex-col justify-between bg-slate-50/70 p-5">
                              {(() => {
                                const activeCat =
                                  siteConfig.visaMegaMenu[activeCategoryIdx] ??
                                  siteConfig.visaMegaMenu[0];
                                return (
                                  <div>
                                    <div className="flex items-start justify-between gap-3 border-b border-slate-200/80 pb-3">
                                      <div>
                                        <Link
                                          href={activeCat.href}
                                          onClick={() => setMegaOpen(false)}
                                          className="font-heading text-base font-bold text-navy hover:text-teal transition-colors"
                                        >
                                          {activeCat.title}
                                        </Link>
                                        <p className="mt-0.5 text-xs text-slate-600">
                                          {activeCat.description}
                                        </p>
                                      </div>
                                    </div>

                                    <ul className="mt-3 grid grid-cols-1 gap-1.5">
                                      {activeCat.items.map((item) => (
                                        <li key={item.href}>
                                          <Link
                                            href={item.href}
                                            onClick={() => setMegaOpen(false)}
                                            className="group flex items-center justify-between gap-2 rounded-xl border border-transparent bg-white px-3 py-2 text-xs font-semibold text-ink shadow-[0_1px_2px_rgba(11,37,69,0.04)] hover:border-teal/30 hover:text-teal hover:shadow-xs transition-all"
                                          >
                                            <span className="truncate">
                                              {item.label}
                                            </span>
                                            {item.subclass ? (
                                              <span className="shrink-0 rounded-md bg-navy/8 px-2 py-0.5 text-[11px] font-bold text-navy group-hover:bg-teal/10 group-hover:text-teal">
                                                {item.subclass}
                                              </span>
                                            ) : (
                                              <ArrowRight
                                                className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-teal"
                                                aria-hidden="true"
                                              />
                                            )}
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                );
                              })()}

                              <div className="mt-4 flex items-center justify-between border-t border-slate-200/80 pt-3">
                                <Link
                                  href="/services"
                                  onClick={() => setMegaOpen(false)}
                                  className="inline-flex items-center gap-1.5 text-xs font-bold text-teal hover:text-teal-dark"
                                >
                                  <span>Explore all visa services</span>
                                  <ArrowRight
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                </Link>
                                <Link
                                  href="/contact#enquiry"
                                  onClick={() => setMegaOpen(false)}
                                  className="rounded-lg bg-gold px-3 py-1.5 text-[11px] font-bold text-navy hover:bg-gold-hover transition-colors"
                                >
                                  Book Consultation
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-teal bg-teal/5"
                      : "text-ink hover:text-teal hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA & Mobile menu toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact#enquiry"
              className={`hidden sm:inline-flex ${buttonVariants({ variant: "default" })}`}
            >
              <span>Book Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-navy hover:bg-slate-50 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div
            id="mobile-navigation"
            className="border-t border-slate-200 bg-white lg:hidden max-h-[calc(100vh-7rem)] overflow-y-auto"
          >
            <div className="space-y-1 px-4 py-4">
              {siteConfig.navLinks.map((link) => {
                if ("hasMegaMenu" in link && link.hasMegaMenu) {
                  return (
                    <div key={link.href} className="rounded-xl border border-slate-100">
                      <button
                        type="button"
                        aria-expanded={mobileServicesOpen}
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        className="flex w-full items-center justify-between px-3.5 py-3 text-left text-base font-semibold text-navy"
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          className={`h-5 w-5 text-slate-500 transition-transform ${
                            mobileServicesOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {mobileServicesOpen && (
                        <div className="space-y-2 border-t border-slate-100 bg-slate-50/70 px-3 py-3">
                          <Link
                            href="/services"
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg px-2.5 py-1.5 text-sm font-semibold text-teal"
                          >
                            All Visa Services
                          </Link>
                          {siteConfig.visaMegaMenu.map((category) => {
                            const isCatOpen = openMobileCategory === category.title;
                            return (
                              <div
                                key={category.title}
                                className="rounded-lg bg-white border border-slate-200/80"
                              >
                                <button
                                  type="button"
                                  aria-expanded={isCatOpen}
                                  onClick={() =>
                                    setOpenMobileCategory(
                                      isCatOpen ? null : category.title
                                    )
                                  }
                                  className="flex w-full items-center justify-between px-3 py-2.5 text-left text-sm font-semibold text-navy"
                                >
                                  <span>{category.title}</span>
                                  <ChevronDown
                                    className={`h-4 w-4 text-slate-500 transition-transform ${
                                      isCatOpen ? "rotate-180" : ""
                                    }`}
                                    aria-hidden="true"
                                  />
                                </button>
                                {isCatOpen && (
                                  <ul className="space-y-1 border-t border-slate-100 px-2 py-2">
                                    {category.items.map((item) => (
                                      <li key={item.href}>
                                        <Link
                                          href={item.href}
                                          onClick={() => setMobileOpen(false)}
                                          className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-sm text-ink hover:bg-slate-50 hover:text-teal"
                                        >
                                          <span>{item.label}</span>
                                          {item.subclass && (
                                            <span className="rounded bg-navy/5 px-1.5 py-0.5 text-xs font-semibold text-navy">
                                              {item.subclass}
                                            </span>
                                          )}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-3.5 py-3 text-base font-semibold text-navy hover:bg-slate-50"
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="pt-3">
                <Link
                  href="/contact#enquiry"
                  onClick={() => setMobileOpen(false)}
                  className={`w-full ${buttonVariants({ variant: "default", size: "lg" })}`}
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        )}
        </nav>
      </div>
    </header>
  );
}
