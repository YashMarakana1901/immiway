import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  ArrowRight,
  Briefcase,
  Building2,
  GraduationCap,
  HeartHandshake,
  Compass,
  ClipboardCheck,
  MessageSquareText,
  BellRing,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Plane,
  Scale,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import MotionSection from "@/components/MotionSection";
import FaqAccordion, { type FaqItem } from "@/components/FaqAccordion";
import EnquiryForm from "@/components/EnquiryForm";

const quickLinks = [
  {
    title: "Skilled Migration",
    description: "Points-tested and regional skilled visa pathways.",
    href: "/services#skilled",
    icon: Compass,
  },
  {
    title: "Employer Sponsored",
    description: "Work visas backed by an approved Australian business.",
    href: "/services#employer-sponsored",
    icon: Building2,
  },
  {
    title: "Student & Graduate",
    description: "Study in Australia and post-study work options.",
    href: "/services#student-graduate",
    icon: GraduationCap,
  },
  {
    title: "Family Visas",
    description: "Partner, Parent, and Child pathways to reunite in Australia.",
    href: "/services#family",
    icon: HeartHandshake,
  },
];

const featuredVisaCards = [
  {
    subclass: "Subclass 189 / 190 / 491",
    title: "General Skilled Migration",
    description:
      "Independent, state-nominated, and regional skilled pathways for qualified professionals and tradespeople.",
    href: "/services#skilled",
    icon: Compass,
  },
  {
    subclass: "Subclass 482 / 186 / 494",
    title: "Employer Sponsored Visas",
    description:
      "Skills in Demand (482), Employer Nomination Scheme (186), and regional employer pathways.",
    href: "/services#employer-sponsored",
    icon: Briefcase,
  },
  {
    subclass: "Subclass 500 & 485",
    title: "Student & Temporary Graduate",
    description:
      "Support for international students and recent Australian graduates planning their next steps.",
    href: "/services#student-graduate",
    icon: GraduationCap,
  },
  {
    subclass: "Subclass 820/801 & 309/100",
    title: "Partner, Parent & Child Visas",
    description:
      "Structured guidance for onshore and offshore family migration applications and evidence preparation.",
    href: "/services#family",
    icon: HeartHandshake,
  },
  {
    subclass: "Subclass 600",
    title: "Visitor Visa",
    description:
      "Tourist, family-sponsored, and business visitor streams for short stays in Australia.",
    href: "/services/visitor-visa-600",
    icon: Plane,
  },
  {
    subclass: "ART & NOICC",
    title: "Appeals & Notices",
    description:
      "Assistance with Administrative Review Tribunal (ART) matters and responses to cancellation notices.",
    href: "/services/art-appeals",
    icon: Scale,
  },
];

const whyChooseUs = [
  {
    title: "Personalised Advice",
    description:
      "Every migration pathway depends on your background, occupation, and visa history. We take time to understand your situation before suggesting options.",
    icon: MessageSquareText,
  },
  {
    title: "Clear Process",
    description:
      "Australian visa rules can feel complex. We break down requirements, document checklists, and next steps in plain English.",
    icon: ClipboardCheck,
  },
  {
    title: "Honest Guidance",
    description:
      "We give straightforward assessments of your eligibility and potential risks so you can make informed decisions without unrealistic promises.",
    icon: ShieldCheck,
  },
  {
    title: "Regular Updates",
    description:
      "From skills assessment to lodgement and Department correspondence, you stay informed at each stage of your matter.",
    icon: BellRing,
  },
];

const journeySteps = [
  {
    step: "01",
    title: "Talk to us",
    description:
      "Share your current visa status, qualifications, and goals in an initial consultation.",
  },
  {
    step: "02",
    title: "Understand your options",
    description:
      "We outline relevant visa pathways, general eligibility criteria, and practical considerations.",
  },
  {
    step: "03",
    title: "Prepare your application",
    description:
      "Gather, review, and organise supporting documents, skills assessments, and forms with care.",
  },
  {
    step: "04",
    title: "Lodge and follow up",
    description:
      "We lodge your application with the Department of Home Affairs and manage ongoing correspondence.",
  },
];

const homeFaqs: FaqItem[] = [
  {
    question: "How can I verify Sandip Patel's registration?",
    answer:
      "In Australia, migration agents must be registered with the Office of the Migration Agents Registration Authority (OMARA). You can verify Sandip Patel (MARN 2619660) directly on the official OMARA Register of Migration Agents.",
  },
  {
    question: "Do you work with clients outside Brisbane or overseas?",
    answer:
      "Yes. While Immi Way Migration Services is based in Heathwood, Queensland, we assist individuals and employers across Australia and overseas via phone, email, and video consultations.",
  },
  {
    question: "Can you guarantee that my visa will be approved?",
    answer:
      "No Registered Migration Agent can guarantee a visa approval, permanent residency, or a specific processing timeframe. Decisions are made solely by the Department of Home Affairs under Australian migration law.",
  },
  {
    question: "What should I prepare before my consultation?",
    answer:
      "It helps to have your current passport details, visa grant notice (if you hold an Australian visa), resume or CV, and academic or work reference details handy so we can discuss your background efficiently.",
  },
  {
    question: "Do you assist with Skills Assessments as well as visas?",
    answer:
      "Yes. Many skilled and employer-sponsored visas require a formal skills assessment from a relevant assessing authority before or alongside a visa application. We guide you through preparing the required documentation.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy via-[#0F355C] to-teal-dark text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle at 82% 18%, rgba(19, 128, 122, 0.75) 0%, transparent 48%), radial-gradient(circle at 12% 88%, rgba(242, 169, 59, 0.4) 0%, transparent 38%)",
          }}
        />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-semibold text-gold">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {siteConfig.agent.role}, MARN {siteConfig.agent.marn}
              </span>
            </div>

            <h1 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Your Way to Australia, Made Clear
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Practical, structured Australian migration guidance for skilled
              professionals, employers, students, and families — delivered in
              plain English by Registered Migration Agent Sandip Patel.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact#enquiry"
                className="inline-flex items-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-bold text-navy shadow-sm hover:bg-gold-hover transition-colors"
              >
                <span>Book Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
              >
                <span>Explore Visas</span>
              </Link>
            </div>
          </div>

          {/* Original pathway visual card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-xs sm:p-8 shadow-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                Migration Support
              </p>
              <h2 className="mt-2 font-heading text-xl font-bold text-white">
                Structured Guidance Across Key Visa Pathways
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-slate-200">
                <li className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-2.5 border border-white/10">
                  <span>Skilled Migration</span>
                  <span className="rounded-md bg-teal/30 px-2 py-0.5 text-xs font-semibold text-white">
                    189 · 190 · 491 · 191
                  </span>
                </li>
                <li className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-2.5 border border-white/10">
                  <span>Employer Sponsored</span>
                  <span className="rounded-md bg-teal/30 px-2 py-0.5 text-xs font-semibold text-white">
                    482 · 186 · 494 · 407
                  </span>
                </li>
                <li className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-2.5 border border-white/10">
                  <span>Student &amp; Graduate</span>
                  <span className="rounded-md bg-teal/30 px-2 py-0.5 text-xs font-semibold text-white">
                    500 · 485
                  </span>
                </li>
                <li className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-2.5 border border-white/10">
                  <span>Family &amp; Appeals</span>
                  <span className="rounded-md bg-teal/30 px-2 py-0.5 text-xs font-semibold text-white">
                    Partner · Parent · ART
                  </span>
                </li>
              </ul>
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-300">
                <span>Heathwood QLD · Australia-wide &amp; Offshore</span>
                <a
                  href={siteConfig.agent.omaraRegisterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-gold hover:underline"
                >
                  Verify MARN
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick links */}
      <section className="relative z-10 -mt-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-md hover:border-teal/40 hover:shadow-lg transition-all"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal group-hover:bg-teal group-hover:text-white transition-colors">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-heading text-base font-bold text-navy group-hover:text-teal transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. About preview, introducing Sandip Patel */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-md">
                  <Image
                    src="/images/sandip-patel.jpg"
                    alt="Sandip Patel, Registered Migration Agent (MARN 2619660)"
                    width={600}
                    height={450}
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal">
                  ABOUT IMMI WAY
                </p>
                <h2 className="font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                  {siteConfig.agent.name}
                </h2>
                <p className="text-sm font-semibold text-slate-600">
                  {siteConfig.agent.role} &middot; MARN {siteConfig.agent.marn}
                </p>
                <p className="text-base leading-relaxed text-slate-600">
                  Based in Heathwood, Queensland, Immi Way Migration Services
                  supports individuals, families, and employers across Australia
                  and overseas across skilled, employer-sponsored, student, and
                  family visa pathways. We help you understand relevant
                  requirements, prepare your documentation carefully, and plan
                  practical next steps for your circumstances.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-light transition-colors"
                  >
                    <span>More About Sandip Patel</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={siteConfig.agent.omaraCodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-teal hover:text-teal-dark hover:underline"
                  >
                    OMARA Code of Conduct
                  </a>
                </div>
              </div>
            </div>
          </MotionSection>
        </div>
      </section>

      {/* 4. Visa service cards with subclass labels */}
      <section className="bg-white py-16 sm:py-24 border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">
                  Visa Services
                </p>
                <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                  Australian Visa Pathways We Assist With
                </h2>
                <p className="mt-3 text-base text-slate-600">
                  Explore general information on key Australian visa subclasses
                  and review matters.
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:text-teal-dark"
              >
                <span>View all visa services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </MotionSection>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredVisaCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <MotionSection key={card.title} delay={idx * 0.05}>
                  <Link
                    href={card.href}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-surface p-6 shadow-xs hover:border-teal/40 hover:bg-white hover:shadow-md transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex rounded-lg bg-navy/5 px-2.5 py-1 text-xs font-bold text-navy">
                          {card.subclass}
                        </span>
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal/10 text-teal group-hover:bg-teal group-hover:text-white transition-colors">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                      </div>
                      <h3 className="mt-4 font-heading text-xl font-bold text-navy group-hover:text-teal transition-colors">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {card.description}
                      </p>
                    </div>
                    <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-teal">
                      <span>Learn more</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </MotionSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Why choose us */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">
                Why Choose Immi Way
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                A Calm, Transparent Approach to Migration
              </h2>
              <p className="mt-3 text-base text-slate-600">
                We focus on clear communication, thorough preparation, and
                practical guidance tailored to your circumstances.
              </p>
            </div>
          </MotionSection>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item, idx) => {
              const Icon = item.icon;
              return (
                <MotionSection key={item.title} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-heading text-lg font-bold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </MotionSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Journey in 4 steps */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy via-[#0E3156] to-[#0B2545] py-16 text-white sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 20%, rgba(19, 128, 122, 0.6) 0%, transparent 45%), radial-gradient(circle at 85% 80%, rgba(242, 169, 59, 0.25) 0%, transparent 40%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                How We Work
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Your Migration Journey in 4 Steps
              </h2>
              <p className="mt-3 text-base text-slate-300">
                From your first conversation to lodgement and follow-up, we keep
                each step structured and easy to follow.
              </p>
            </div>
          </MotionSection>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {journeySteps.map((item, idx) => (
              <MotionSection key={item.step} delay={idx * 0.06}>
                <div className="relative h-full rounded-2xl border border-white/15 bg-white/5 p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold font-heading text-sm font-bold text-navy">
                    {item.step}
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              </MotionSection>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ accordion */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">
                Common Questions
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>
          </MotionSection>

          <div className="mt-10">
            <FaqAccordion items={homeFaqs} />
          </div>
        </div>
      </section>

      {/* 8. Contact section with enquiry form */}
      <section
        id="enquiry"
        className="bg-white py-16 sm:py-24 border-t border-slate-200/80"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">
                  Get in Touch
                </p>
                <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                  Request a Consultation
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  Send us your details and a brief summary of your visa goals.
                  Sandip Patel will review your enquiry and reply with available
                  consultation options.
                </p>
              </div>

              <div className="space-y-4 rounded-2xl border border-slate-200 bg-surface p-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-navy">Office Address</p>
                    <p className="text-sm text-slate-600">
                      {siteConfig.contact.address}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-navy">Phone</p>
                    <a
                      href={siteConfig.contact.phoneLink}
                      className="text-sm text-slate-600 hover:text-teal"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-navy">Email</p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-sm text-slate-600 hover:text-teal"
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
                    <p className="text-sm font-bold text-navy">WhatsApp</p>
                    <a
                      href={siteConfig.contact.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-teal hover:underline"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* 9. Call-to-action banner */}
      <section className="bg-gradient-to-r from-navy via-teal-dark to-teal py-14 text-white sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Ready to Discuss Your Australian Visa Options?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-100">
              Speak directly with Registered Migration Agent Sandip Patel (MARN{" "}
              {siteConfig.agent.marn}) for clear, tailored migration guidance.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact#enquiry"
              className="inline-flex items-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-bold text-navy shadow-sm hover:bg-gold-hover transition-colors"
            >
              <span>Book Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={siteConfig.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
