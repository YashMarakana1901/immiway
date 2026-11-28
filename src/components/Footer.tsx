import { Suspense } from "react";
import Link from "next/link";
import { MapPin, Mail, Phone, MessageCircle, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import Logo from "./Logo";
import CurrentYear from "./CurrentYear";

export default function Footer() {
  const { name, agent, contact, footerServices, quickLinks, legalLinks, disclaimer } =
    siteConfig;

  return (
    <footer className="bg-navy text-slate-200 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & MARN */}
          <div className="space-y-4">
            <Logo variant="light" />
            <p className="text-sm leading-relaxed text-slate-300">
              Clear, structured Australian migration guidance tailored to your
              circumstances. Based in Heathwood, Queensland, assisting clients
              across Australia and overseas.
            </p>
            <div className="inline-flex items-start gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs text-slate-100">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                aria-hidden="true"
              />
              <span>
                {agent.name}, {agent.role}, MARN {agent.marn}
              </span>
            </div>
          </div>

          {/* Visa Services */}
          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Visa Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerServices.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 hover:text-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 hover:text-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Contact Us
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{contact.address}</span>
              </li>
              <li>
                <a
                  href={contact.phoneLink}
                  className="inline-flex items-center gap-2.5 text-slate-300 hover:text-gold transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{contact.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2.5 text-slate-300 hover:text-gold transition-colors"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-300 hover:text-gold transition-colors"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>Message on WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Legal */}
        <div className="mt-12 border-t border-white/10 pt-8 space-y-4">
          <p className="text-xs leading-relaxed text-slate-300">{disclaimer}</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400">
            <p>
              &copy;{" "}
              <Suspense fallback={<span>2026</span>}>
                <CurrentYear />
              </Suspense>{" "}
              {name}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-slate-300 hover:text-gold transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
