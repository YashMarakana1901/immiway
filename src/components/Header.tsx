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
import Logo from "./Logo";

const categoryIcons = [Compass, Building2, GraduationCap, HeartHandshake];

export default function Header() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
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

      {/* Main sticky navigation */}
      <nav
        aria-label="Primary navigation"
        className="bg-white/80 backdrop-blur-xl border-b border-white/70 shadow-[0_4px_24px_rgba(11,37,69,0.06)]"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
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

                    {/* Mega Menu Panel */}
                    {megaOpen && (
                      <div className="fixed left-1/2 top-[6.75rem] z-50 w-[min(94vw,68rem)] -translate-x-1/2 pt-2">
                        <div className="rounded-3xl border border-slate-200/90 bg-white/95 p-5 shadow-[0_24px_60px_rgba(11,37,69,0.18)] backdrop-blur-2xl">
                          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                            {siteConfig.visaMegaMenu.map((category, idx) => {
                              const CatIcon = categoryIcons[idx] ?? Compass;
                              return (
                                <div
                                  key={category.title}
                                  className="flex flex-col rounded-2xl border border-slate-200/80 bg-slate-50/85 p-4"
                                >
                                  <Link
                                    href={category.href}
                                    onClick={() => setMegaOpen(false)}
                                    className="group flex items-center gap-2.5"
                                  >
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy text-gold shadow-xs group-hover:bg-teal group-hover:text-white transition-colors">
                                      <CatIcon
                                        className="h-4 w-4"
                                        aria-hidden="true"
                                      />
                                    </span>
                                    <span className="font-heading text-sm font-bold text-navy group-hover:text-teal transition-colors">
                                      {category.title}
                                    </span>
                                  </Link>
                                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                                    {category.description}
                                  </p>
                                  <ul className="mt-3 space-y-1 border-t border-slate-200/70 pt-2.5">
                                    {category.items.map((item) => (
                                      <li key={item.href}>
                                        <Link
                                          href={item.href}
                                          onClick={() => setMegaOpen(false)}
                                          className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-ink hover:bg-white hover:text-teal hover:shadow-xs transition-all"
                                        >
                                          <span className="truncate">
                                            {item.label}
                                          </span>
                                          {item.subclass && (
                                            <span className="shrink-0 rounded-md bg-navy/10 px-1.5 py-0.5 text-[11px] font-bold text-navy">
                                              {item.subclass}
                                            </span>
                                          )}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              );
                            })}
                          </div>
                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-navy to-teal-dark px-5 py-3 text-white">
                            <div className="flex items-center gap-2 text-xs font-medium text-slate-100">
                              <ShieldCheck
                                className="h-4 w-4 text-gold shrink-0"
                                aria-hidden="true"
                              />
                              <span>
                                {siteConfig.agent.role}{" "}
                                <strong className="text-white">
                                  {siteConfig.agent.name}
                                </strong>{" "}
                                (MARN {siteConfig.agent.marn})
                              </span>
                            </div>
                            <Link
                              href="/services"
                              onClick={() => setMegaOpen(false)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-gold px-3.5 py-1.5 text-xs font-bold text-navy hover:bg-gold-hover transition-colors"
                            >
                              <span>View all visa services</span>
                              <ArrowRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </Link>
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
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-gold px-4 py-2.5 text-sm font-bold text-navy shadow-xs hover:bg-gold-hover transition-colors"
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
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-4 py-3 text-sm font-bold text-navy shadow-xs hover:bg-gold-hover"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
