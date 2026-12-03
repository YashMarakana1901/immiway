import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  ArrowRight,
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
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import MotionSection from "@/components/MotionSection";
import MigrationOrbitHub from "@/components/MigrationOrbitHub";
import InteractiveVisaShowcase from "@/components/InteractiveVisaShowcase";
import JourneyRoadmap from "@/components/JourneyRoadmap";
import FaqAccordion, { type FaqItem } from "@/components/FaqAccordion";
import EnquiryForm from "@/components/EnquiryForm";

const quickLinks = [
  {
    title: "Skilled Migration",
    subclasses: "189 · 190 · 491 · 191",
    description: "Points-tested and regional skilled visa pathways.",
    href: "/services#skilled",
    accent: "from-teal to-navy",
    icon: Compass,
  },
  {
    title: "Employer Sponsored",
    subclasses: "482 · 186 · 494 · 407",
    description: "Work visas backed by an approved Australian business.",
    href: "/services#employer-sponsored",
    accent: "from-navy to-teal-dark",
    icon: Building2,
  },
  {
    title: "Student & Graduate",
    subclasses: "500 · 485",
    description: "Study in Australia and post-study work options.",
    href: "/services#student-graduate",
    accent: "from-gold to-teal",
    icon: GraduationCap,
  },
  {
    title: "Family Visas",
    subclasses: "Partner · Parent · Child",
    description: "Partner, Parent, and Child pathways to reunite in Australia.",
    href: "/services#family",
    accent: "from-teal-dark to-gold",
    icon: HeartHandshake,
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
      {/* 1. Hero with Aurora Background */}
      <AuroraBackground className="pb-10 sm:pb-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-10 sm:gap-12 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <Badge
              variant="glass"
              className="rounded-3xl px-3.5 py-1.5 text-xs sm:px-4 sm:text-sm"
            >
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {siteConfig.agent.role}, MARN {siteConfig.agent.marn}
              </span>
            </Badge>

            <h1 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
              Your Way to Australia, Made Clear
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Practical, structured Australian migration guidance for skilled
              professionals, employers, students, and families — delivered in
              plain English by Registered Migration Agent Sandip Patel.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <Link
                href="/contact#enquiry"
                className={buttonVariants({
                  variant: "default",
                  size: "lg",
                  className: "w-full sm:w-auto",
                })}
              >
                <span>Book Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className={buttonVariants({
                  variant: "glass",
                  size: "lg",
                  className: "w-full sm:w-auto",
                })}
              >
                <span>Explore Visas</span>
              </Link>
            </div>
          </div>

          {/* Animated Orbital Pathway Hub */}
          <div className="lg:col-span-5 min-w-0">
            <MigrationOrbitHub />
          </div>
        </div>
      </AuroraBackground>

      {/* 2. Quick links */}
      <section className="relative z-10 -mt-6 sm:-mt-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_14px_34px_rgba(11,37,69,0.09)] transition-all duration-200 hover:-translate-y-1 hover:border-teal/40 hover:shadow-[0_20px_42px_rgba(19,128,122,0.16)]"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${item.accent}`}
                  aria-hidden="true"
                />
                <div>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="neu-tile flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-teal transition-colors group-hover:text-navy">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-navy/8 px-3 py-1 text-[11px] font-bold text-navy">
                      {item.subclasses}
                    </span>
                  </div>
                  <h2 className="mt-5 font-heading text-lg font-bold text-navy group-hover:text-teal transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs font-bold text-teal">
                  <span>Explore pathways</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. About preview, introducing Sandip Patel */}
      <section className="py-12 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="neu-card grid grid-cols-1 items-center gap-6 rounded-3xl p-5 sm:gap-10 sm:p-10 lg:grid-cols-12 lg:gap-12">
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

      {/* 4. Visa service cards with interactive category tabs */}
      <section className="relative overflow-hidden bg-white py-16 sm:py-24 border-y border-slate-200/80">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle at 10% 20%, rgba(19, 128, 122, 0.08) 0%, transparent 45%), radial-gradient(circle at 90% 80%, rgba(242, 169, 59, 0.1) 0%, transparent 45%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">
                What We Provide
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                Australian Visa Pathways We Assist With
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Select a migration category below to explore visa subclasses and
                general requirements.
              </p>
            </div>
          </MotionSection>

          <InteractiveVisaShowcase />

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-navy/20 bg-surface px-5 py-3 text-sm font-bold text-navy hover:border-teal hover:text-teal transition-colors"
            >
              <span>View all visa services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Why choose us (Circular Photo Hub + Alternating Editorial Showcases) */}
      <section className="relative overflow-hidden py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 28%, rgba(242, 169, 59, 0.14) 0%, transparent 45%), radial-gradient(circle at 15% 75%, rgba(19, 128, 122, 0.1) 0%, transparent 45%)",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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

          {/* 3-Column Hub with Central Circular Photo */}
          <div className="mt-10 grid grid-cols-1 items-center gap-6 sm:mt-14 sm:gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left 2 Pillars */}
            <div className="space-y-4 sm:space-y-8 lg:col-span-4">
              {whyChooseUs.slice(0, 2).map((item, idx) => {
                const Icon = item.icon;
                return (
                  <MotionSection key={item.title} delay={idx * 0.06}>
                    <div className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-xs">
                      <span className="neu-tile flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-teal">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-heading text-lg font-bold text-navy">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </MotionSection>
                );
              })}
            </div>

            {/* Central Circular Photo */}
            <div className="lg:col-span-4 flex justify-center">
              <MotionSection delay={0.1}>
                <div className="relative mx-auto h-56 w-56 sm:h-80 sm:w-80">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-3 rounded-full bg-gradient-to-br from-gold/30 via-teal/20 to-navy/20 blur-md"
                  />
                  <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-white shadow-[0_18px_42px_rgba(11,37,69,0.16)]">
                    <Image
                      src="/images/family-australia.jpg"
                      alt="Smiling couple planning their Australian migration journey"
                      fill
                      sizes="(max-width: 640px) 256px, 320px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </MotionSection>
            </div>

            {/* Right 2 Pillars */}
            <div className="space-y-4 sm:space-y-8 lg:col-span-4">
              {whyChooseUs.slice(2, 4).map((item, idx) => {
                const Icon = item.icon;
                return (
                  <MotionSection key={item.title} delay={idx * 0.06 + 0.12}>
                    <div className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-xs">
                      <span className="neu-tile flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-teal">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-heading text-lg font-bold text-navy">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </MotionSection>
                );
              })}
            </div>
          </div>

          {/* Alternating Editorial Photo Showcase Blocks */}
          <div className="mt-20 space-y-16 sm:mt-24 sm:space-y-20">
            {/* Block 1: Student & Graduate Pathways (Text Left, Photo Right) */}
            <MotionSection>
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="space-y-4 lg:col-span-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">
                    Study &amp; Post-Study Pathways
                  </p>
                  <h3 className="font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                    Student &amp; Graduate Visas
                  </h3>
                  <p className="text-base font-semibold text-slate-700">
                    Study and Grow in Australia
                  </p>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                    Whether you are preparing a Subclass 500 Student visa
                    application or planning your next steps under the Temporary
                    Graduate (Subclass 485) pathway, we explain current
                    requirements, Genuine Student criteria, and document
                    checklists in plain English.
                  </p>
                  <div className="pt-2">
                    <Link
                      href="/services#student-graduate"
                      className={buttonVariants({ variant: "navy" })}
                    >
                      <span>Explore Student &amp; Graduate Visas</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="relative mx-auto max-w-lg">
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-3 -right-3 h-full w-full rounded-3xl bg-teal/15 sm:-bottom-4 sm:-right-4"
                    />
                    <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
                      <Image
                        src="/images/student-study.jpg"
                        alt="International student studying with a laptop in an Australian university library"
                        width={800}
                        height={540}
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </MotionSection>

            {/* Block 2: Skilled, Employer & Family Migration (Photo Left, Text Right) */}
            <MotionSection>
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="order-2 lg:order-1 lg:col-span-6">
                  <div className="relative mx-auto max-w-lg">
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-3 -left-3 h-full w-full rounded-3xl bg-gold/25 sm:-bottom-4 sm:-left-4"
                    />
                    <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
                      <Image
                        src="/images/migration-consultation.jpg"
                        alt="Couple reviewing migration documents and passports during a consultation"
                        width={800}
                        height={540}
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div className="order-1 space-y-4 lg:order-2 lg:col-span-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">
                    Skilled, Employer &amp; Family
                  </p>
                  <h3 className="font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                    Migration Services
                  </h3>
                  <p className="text-base font-semibold text-slate-700">
                    Helping You Plan Your Pathway to Australia
                  </p>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                    From points-tested skilled visas (189, 190, 491) and
                    employer-sponsored pathways (482, 186, 494) to Partner and
                    Family visas, Registered Migration Agent Sandip Patel
                    (MARN 2619660) provides structured, honest guidance tailored
                    to your background.
                  </p>
                  <div className="pt-2">
                    <Link
                      href="/services"
                      className={buttonVariants({ variant: "default" })}
                    >
                      <span>View All Visa Pathways</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </MotionSection>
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
        <div className="relative">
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

          <JourneyRoadmap steps={journeySteps} />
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
          <div className="flex w-full md:w-auto flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 shrink-0">
            <Link
              href="/contact#enquiry"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-bold text-navy shadow-sm hover:bg-gold-hover transition-colors"
            >
              <span>Book Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={siteConfig.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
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
