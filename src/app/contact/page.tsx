import type { Metadata } from "next";
import { MapPin, Phone, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Immi Way Migration Services in Heathwood, QLD. Send an enquiry to Registered Migration Agent Sandip Patel (MARN 2619660).",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const mapQuery = encodeURIComponent(siteConfig.contact.address);

  return (
    <>
      <section className="bg-navy py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
            Contact Us
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Get in Touch With Immi Way
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Reach out by phone, email, WhatsApp, or the enquiry form below to
            arrange a consultation with {siteConfig.agent.name} (MARN{" "}
            {siteConfig.agent.marn}).
          </p>
        </div>
      </section>

      <section id="enquiry" className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Contact Info & Map */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-teal/10 px-3 py-1 text-xs font-semibold text-teal">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {siteConfig.agent.name} &middot; MARN{" "}
                    {siteConfig.agent.marn}
                  </span>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-navy">Address</p>
                      <p className="text-slate-600">
                        {siteConfig.contact.address}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-navy">Phone / Mobile</p>
                      <a
                        href={siteConfig.contact.phoneLink}
                        className="text-slate-600 hover:text-teal"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-navy">Email</p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-slate-600 hover:text-teal"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MessageCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-bold text-navy">WhatsApp</p>
                      <a
                        href={siteConfig.contact.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-teal hover:underline"
                      >
                        Message us on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
                <iframe
                  title="Immi Way Migration Services — 9 Empress Close, Heathwood QLD 4110"
                  src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  className="h-72 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7">
              <h2 className="font-heading text-2xl font-bold text-navy mb-4">
                Send an Enquiry
              </h2>
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
