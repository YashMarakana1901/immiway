import type { FaqItem } from "@/components/FaqAccordion";

export type VisaCategoryId =
  | "skilled"
  | "employer-sponsored"
  | "student-graduate"
  | "family"
  | "visitor"
  | "appeals-notices";

export interface VisaCategoryMeta {
  id: VisaCategoryId;
  title: string;
  description: string;
}

export interface VisaService {
  slug: string;
  title: string;
  subclass: string;
  category: VisaCategoryId;
  categoryLabel: string;
  shortDescription: string;
  overview: string;
  whoItMaySuit: string[];
  generalRequirements: string[];
  process: string[];
  documentsToPrepare: string[];
  faqs: FaqItem[];
  officialUrl: string;
  officialLabel: string;
  lastReviewed: string;
  toBeConfirmed?: string[];
}

export const visaCategories: VisaCategoryMeta[] = [
  {
    id: "skilled",
    title: "Skilled Migration",
    description:
      "Points-tested and regional skilled pathways for qualified professionals and tradespeople.",
  },
  {
    id: "employer-sponsored",
    title: "Employer Sponsored",
    description:
      "Temporary, provisional, permanent, and training pathways backed by an approved Australian employer.",
  },
  {
    id: "student-graduate",
    title: "Student & Graduate",
    description:
      "Study in Australia and post-study work pathways for international students and recent graduates.",
  },
  {
    id: "family",
    title: "Family Migration",
    description:
      "Partner, Parent, and Child visa pathways to reunite with eligible family members in Australia.",
  },
  {
    id: "visitor",
    title: "Visitor Visa",
    description:
      "Short-stay pathways for tourism, family visits, and approved business visitor activities.",
  },
  {
    id: "appeals-notices",
    title: "Appeals & Notices",
    description:
      "Merits review applications with the Administrative Review Tribunal (ART) and responses to cancellation notices.",
  },
];

export const visaServices: VisaService[] = [
  {
    slug: "skilled-independent-189",
    title: "Skilled Independent Visa",
    subclass: "Subclass 189",
    category: "skilled",
    categoryLabel: "Skilled Migration",
    shortDescription:
      "A permanent points-tested visa for invited workers with skills Australia needs, without requiring state or employer sponsorship.",
    overview:
      "The Skilled Independent visa (Subclass 189, Points-tested stream) is a permanent residence visa for skilled workers who are not sponsored by an employer, a state or territory government, or an eligible family member. Applicants must submit an Expression of Interest (EOI) through SkillSelect and receive an invitation before lodging a visa application.",
    whoItMaySuit: [
      "Skilled professionals and tradespeople whose occupation is on the relevant skilled occupation list.",
      "Applicants who can meet the points-tested threshold and English language requirements without state or employer sponsorship.",
      "Eligible New Zealand stream or Hong Kong / BNO stream applicants where applicable under current legislation (stream availability TO BE CONFIRMED).",
    ],
    generalRequirements: [
      "Receive an invitation to apply following a SkillSelect Expression of Interest (EOI).",
      "Nominate an eligible skilled occupation and hold a suitable skills assessment at the time of invitation.",
      "Be under the maximum age limit at the time of invitation.",
      "Meet the required English language proficiency, health, and character criteria.",
    ],
    process: [
      "Confirm occupation eligibility and arrange a formal skills assessment with the relevant assessing authority.",
      "Prepare and submit an Expression of Interest (EOI) in SkillSelect.",
      "Await an invitation to apply from the Department of Home Affairs.",
      "Lodge the Subclass 189 visa application with supporting evidence within the invitation window.",
    ],
    documentsToPrepare: [
      "Valid passport and identity documents",
      "Positive skills assessment from the relevant assessing authority",
      "English language test results (where required)",
      "Academic transcripts, qualifications, and employment reference letters",
      "Police clearance certificates and health examination records (when requested)",
    ],
    faqs: [
      {
        question: "Do I need a job offer for a Subclass 189 visa?",
        answer:
          "No. The Skilled Independent (Subclass 189) visa does not require employer sponsorship or a state or territory nomination.",
      },
      {
        question: "Does submitting an EOI guarantee an invitation?",
        answer:
          "No. Invitations are issued through SkillSelect rounds by the Department of Home Affairs based on occupation ceilings and ranking.",
      },
    ],
    officialUrl:
      "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189",
    officialLabel: "Department of Home Affairs — Subclass 189",
    lastReviewed: "November 2026",
    toBeConfirmed: [
      "Current SkillSelect invitation round cut-offs and active occupation list settings at the time of your consultation.",
    ],
  },
  {
    slug: "skilled-nominated-190",
    title: "Skilled Nominated Visa",
    subclass: "Subclass 190",
    category: "skilled",
    categoryLabel: "Skilled Migration",
    shortDescription:
      "A permanent points-tested visa for skilled workers nominated by an Australian state or territory government agency.",
    overview:
      "The Skilled Nominated visa (Subclass 190) is a permanent visa for skilled workers who are nominated by an Australian state or territory government. Each state and territory sets its own occupation lists, work experience, and residency criteria in addition to Department of Home Affairs requirements.",
    whoItMaySuit: [
      "Skilled workers whose occupation is eligible for nomination by a specific Australian state or territory.",
      "Applicants who meet both the Department of Home Affairs general skilled criteria and the nominating state or territory's guidelines.",
    ],
    generalRequirements: [
      "Obtain nomination from an Australian state or territory government agency and receive an invitation via SkillSelect.",
      "Hold a valid, positive skills assessment for your nominated occupation.",
      "Be under the maximum age limit at the time of invitation.",
      "Meet English language, points test, health, and character requirements.",
    ],
    process: [
      "Assess eligibility against both Home Affairs criteria and target state or territory nomination rules.",
      "Obtain a skills assessment and submit an EOI in SkillSelect (plus any state Registration of Interest if required).",
      "Apply for state or territory nomination when eligible.",
      "Once nominated and invited, lodge the Subclass 190 visa application.",
    ],
    documentsToPrepare: [
      "Passport and identity records",
      "Positive skills assessment and English test results",
      "Evidence of employment, qualifications, and state ties (such as residency or job offers where applicable)",
      "Police clearances and health checks",
    ],
    faqs: [
      {
        question: "Are state nomination criteria the same across Australia?",
        answer:
          "No. Each state and territory publishes its own nomination criteria, occupation lists, and application windows, which can change during the migration program year.",
      },
    ],
    officialUrl:
      "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-nominated-190",
    officialLabel: "Department of Home Affairs — Subclass 190",
    lastReviewed: "November 2026",
    toBeConfirmed: [
      "Current state or territory nomination opening dates, occupation lists, and local criteria.",
    ],
  },
  {
    slug: "skilled-work-regional-491",
    title: "Skilled Work Regional (Provisional) Visa",
    subclass: "Subclass 491",
    category: "skilled",
    categoryLabel: "Skilled Migration",
    shortDescription:
      "A provisional visa for skilled workers nominated by a state or territory government or sponsored by an eligible family member to live and work in regional Australia.",
    overview:
      "The Skilled Work Regional (Provisional) visa (Subclass 491) allows skilled workers and their families to live, work, and study in designated regional areas of Australia. It can provide a pathway toward permanent residence through the Subclass 191 visa if relevant conditions are met.",
    whoItMaySuit: [
      "Skilled workers willing to live and work in a designated regional area of Australia.",
      "Applicants nominated by a state or territory government, or sponsored by an eligible relative living in a designated regional area.",
    ],
    generalRequirements: [
      "Be nominated by a state or territory government or sponsored by an eligible relative in a designated regional area.",
      "Hold a positive skills assessment and receive an invitation via SkillSelect.",
      "Meet age, English language, points test, health, and character requirements.",
    ],
    process: [
      "Check state regional criteria or eligible family sponsorship rules.",
      "Obtain a skills assessment and submit an EOI in SkillSelect.",
      "Obtain nomination or sponsorship approval and receive an invitation.",
      "Lodge the Subclass 491 application and comply with regional living and working conditions if granted.",
    ],
    documentsToPrepare: [
      "Identity documents and passport",
      "Skills assessment and English language test results",
      "State nomination or family sponsorship evidence (including proof of sponsor's regional residence)",
      "Employment and qualification records",
    ],
    faqs: [
      {
        question: "What counts as regional Australia for Subclass 491?",
        answer:
          "Designated regional postcodes are defined by the Department of Home Affairs and include most areas outside Sydney, Melbourne, and Brisbane.",
      },
    ],
    officialUrl:
      "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-work-regional-provisional-491",
    officialLabel: "Department of Home Affairs — Subclass 491",
    lastReviewed: "November 2026",
    toBeConfirmed: [
      "Current designated regional postcode list and state regional nomination streams.",
    ],
  },
  {
    slug: "skilled-regional-191",
    title: "Permanent Residence (Skilled Regional) Visa",
    subclass: "Subclass 191",
    category: "skilled",
    categoryLabel: "Skilled Migration",
    shortDescription:
      "A permanent residence pathway for eligible holders of provisional regional visas such as Subclass 491 or Subclass 494.",
    overview:
      "The Permanent Residence (Skilled Regional) visa (Subclass 191, Regional Provisional stream) is designed for people who have lived, worked, and studied in a designated regional area of Australia on an eligible provisional regional visa (such as Subclass 491 or Subclass 494) and complied with their visa conditions.",
    whoItMaySuit: [
      "Existing Subclass 491 or Subclass 494 visa holders who have held their provisional visa for the required period and met regional compliance rules.",
    ],
    generalRequirements: [
      "Hold an eligible provisional regional visa for the required minimum period.",
      "Demonstrate compliance with regional residence, work, and study conditions.",
      "Provide Australian Taxation Office (ATO) Notices of Assessment for the relevant income years.",
      "Meet health and character requirements.",
    ],
    process: [
      "Review your provisional visa grant date, regional residence history, and ATO Notices of Assessment.",
      "Compile evidence of ongoing regional living and compliance with visa conditions.",
      "Lodge the Subclass 191 application with supporting records.",
    ],
    documentsToPrepare: [
      "Current passport and provisional visa grant notice",
      "ATO Notices of Assessment for the relevant years",
      "Evidence of living and working in a designated regional area (leases, utility bills, payslips)",
      "Police clearances and health checks where required",
    ],
    faqs: [
      {
        question: "Do I need a new skills assessment for Subclass 191?",
        answer:
          "Under the Regional Provisional stream, the focus is on holding the eligible provisional visa, complying with its conditions, and providing ATO Notices of Assessment. Exact requirements are confirmed against current legislation at the time of application.",
      },
    ],
    officialUrl:
      "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/permanent-residence-skilled-regional-191",
    officialLabel: "Department of Home Affairs — Subclass 191",
    lastReviewed: "November 2026",
  },
  {
    slug: "skills-in-demand-482",
    title: "Skills in Demand Visa",
    subclass: "Subclass 482",
    category: "employer-sponsored",
    categoryLabel: "Employer Sponsored",
    shortDescription:
      "A temporary employer-sponsored work visa enabling Australian businesses to sponsor skilled workers when suitable local workers cannot be found.",
    overview:
      "The Skills in Demand visa (Subclass 482) replaced the former Temporary Skill Shortage (TSS) visa. It allows approved Australian employers to sponsor skilled overseas workers across designated streams (such as Specialist Skills, Core Skills, and Labour Agreement streams) to address genuine skill needs.",
    whoItMaySuit: [
      "Skilled workers who have a genuine job offer from an Australian employer willing to sponsor them.",
      "Australian businesses seeking to fill skilled roles after meeting sponsorship and labour market testing obligations.",
    ],
    generalRequirements: [
      "The employer must be an approved Standard Business Sponsor (or party to a Labour Agreement) and lodge a valid nomination.",
      "The applicant must have the required skills, qualifications, and relevant work experience for the nominated occupation.",
      "Meet English language, salary threshold, health insurance, health, and character requirements.",
    ],
    process: [
      "Employer applies for Standard Business Sponsorship (if not already approved) and conducts Labour Market Testing where required.",
      "Employer lodges the nomination for the specific position and stream.",
      "Applicant lodges the Subclass 482 visa application with skills, experience, and English evidence.",
    ],
    documentsToPrepare: [
      "Employer sponsorship and nomination records, employment contract, and position description",
      "Applicant's passport, CV, qualifications, and work reference letters",
      "English language test results and skills assessment (if applicable to the occupation)",
      "Evidence of adequate health insurance and police clearances",
    ],
    faqs: [
      {
        question: "Did the Skills in Demand (482) replace the TSS 482 visa?",
        answer:
          "Yes. The Skills in Demand visa (Subclass 482) replaced the former Temporary Skill Shortage (TSS) visa.",
      },
    ],
    officialUrl:
      "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-list/skills-in-demand-482",
    officialLabel: "Department of Home Affairs — Subclass 482",
    lastReviewed: "November 2026",
    toBeConfirmed: [
      "Current Core Skills Occupation List (CSOL) and indexed salary thresholds at the time of nomination.",
    ],
  },
  {
    slug: "employer-nomination-186",
    title: "Employer Nomination Scheme (ENS) Visa",
    subclass: "Subclass 186",
    category: "employer-sponsored",
    categoryLabel: "Employer Sponsored",
    shortDescription:
      "A permanent employer-sponsored visa for skilled workers nominated by an Australian employer under Direct Entry, Temporary Residence Transition, or Labour Agreement streams.",
    overview:
      "The Employer Nomination Scheme (Subclass 186) visa allows skilled workers who are nominated by an approved Australian employer to live and work in Australia permanently. It operates through three main streams: Temporary Residence Transition (TRT), Direct Entry, and Labour Agreement.",
    whoItMaySuit: [
      "Eligible Subclass 482 visa holders transitioning to permanent residence through their sponsoring employer (TRT stream).",
      "Skilled workers with a permanent job offer, relevant work experience, and a positive skills assessment (Direct Entry stream).",
    ],
    generalRequirements: [
      "Nomination by an eligible Australian employer for a genuine full-time position.",
      "Meet stream-specific age, skills assessment, work experience, and English language criteria.",
      "Meet health and character requirements.",
    ],
    process: [
      "Confirm the appropriate stream (TRT, Direct Entry, or Labour Agreement) and employer eligibility.",
      "Employer lodges the Subclass 186 nomination.",
      "Applicant lodges the Subclass 186 visa application with supporting documents.",
    ],
    documentsToPrepare: [
      "Employment contract, position details, and employer financial/training levy (SAF) documentation",
      "Skills assessment (for Direct Entry) or Subclass 482 employment history (for TRT)",
      "English language test results, qualifications, and identity documents",
      "Police clearances and medical examinations",
    ],
    faqs: [
      {
        question: "Do all Subclass 186 applicants need a skills assessment?",
        answer:
          "Direct Entry stream applicants generally require a skills assessment, whereas Temporary Residence Transition (TRT) stream applicants rely on eligible sponsored work experience. Exemptions may apply in limited circumstances.",
      },
    ],
    officialUrl:
      "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-list/employer-nomination-scheme-186",
    officialLabel: "Department of Home Affairs — Subclass 186",
    lastReviewed: "November 2026",
    toBeConfirmed: [
      "Stream-specific age exemptions and current occupation eligibility.",
    ],
  },
  {
    slug: "employer-sponsored-regional-494",
    title: "Skilled Employer Sponsored Regional (Provisional) Visa",
    subclass: "Subclass 494",
    category: "employer-sponsored",
    categoryLabel: "Employer Sponsored",
    shortDescription:
      "A provisional visa allowing regional Australian employers to sponsor skilled workers in designated regional areas.",
    overview:
      "The Skilled Employer Sponsored Regional (Provisional) visa (Subclass 494) helps employers in designated regional areas address skill shortages by sponsoring skilled workers. Holders must live, work, and study in a designated regional area and may later become eligible for the Subclass 191 permanent visa if requirements are met.",
    whoItMaySuit: [
      "Skilled workers with a full-time job offer from an employer located in a designated regional area of Australia.",
      "Regional businesses seeking to sponsor workers where local labour is unavailable.",
    ],
    generalRequirements: [
      "Nomination by an approved sponsor for a position located in a designated regional area, including Regional Certifying Body (RCB) advice where required.",
      "Hold a positive skills assessment and relevant skilled work experience (unless exempt).",
      "Meet age, English language, health, and character requirements.",
    ],
    process: [
      "Obtain Regional Certifying Body (RCB) advice and prepare employer sponsorship and nomination.",
      "Applicant completes skills assessment and English testing.",
      "Lodge nomination and Subclass 494 visa application.",
    ],
    documentsToPrepare: [
      "Employer sponsorship, nomination, RCB advice, and employment contract",
      "Positive skills assessment and work experience references",
      "English language test results and identity documents",
    ],
    faqs: [
      {
        question: "Can Subclass 494 lead to permanent residence?",
        answer:
          "Subclass 494 is a provisional visa that can provide a pathway to the Permanent Residence (Skilled Regional) Subclass 191 visa if all legislative criteria are satisfied.",
      },
    ],
    officialUrl:
      "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-list/skilled-employer-sponsored-regional-494",
    officialLabel: "Department of Home Affairs — Subclass 494",
    lastReviewed: "November 2026",
  },
  {
    slug: "training-visa-407",
    title: "Training Visa",
    subclass: "Subclass 407",
    category: "employer-sponsored",
    categoryLabel: "Employer Sponsored",
    shortDescription:
      "A temporary visa for people participating in structured workplace-based occupational training or professional development in Australia.",
    overview:
      "The Training visa (Subclass 407) allows eligible individuals to undertake structured workplace-based occupational training to enhance skills in their current occupation, area of tertiary study, or field of expertise, or to participate in a professional development training program in Australia.",
    whoItMaySuit: [
      "Individuals seeking structured workplace-based training in Australia (not primarily for filling an ongoing labour shortage).",
      "Approved Temporary Activities Sponsors offering structured training plans.",
    ],
    generalRequirements: [
      "Sponsorship and nomination by an approved Temporary Activities Sponsor (unless exempt).",
      "A structured training plan tailored to the applicant's background and training stream.",
      "Meet Functional English, genuine temporary entrant, health insurance, health, and character criteria.",
    ],
    process: [
      "Employer applies for Temporary Activities Sponsorship (if not already approved).",
      "Sponsor lodges the Subclass 407 nomination with a detailed training plan.",
      "Applicant lodges the Subclass 407 visa application.",
    ],
    documentsToPrepare: [
      "Structured training program details and sponsor nomination",
      "Qualifications, CV, and evidence of recent relevant experience or study",
      "Passport, English evidence, and health insurance details",
    ],
    faqs: [
      {
        question: "Is the Subclass 407 visa a general work visa?",
        answer:
          "No. It is specifically for structured occupational training or professional development, rather than general employment.",
      },
    ],
    officialUrl:
      "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-list/training-407",
    officialLabel: "Department of Home Affairs — Subclass 407",
    lastReviewed: "November 2026",
  },
  {
    slug: "student-visa-500",
    title: "Student Visa",
    subclass: "Subclass 500",
    category: "student-graduate",
    categoryLabel: "Student & Graduate",
    shortDescription:
      "A temporary visa allowing international students to study full-time at a registered Australian educational institution.",
    overview:
      "The Student visa (Subclass 500) enables eligible international students to come to or stay in Australia to study full-time in a registered course. Applicants must demonstrate they are a genuine student and meet financial capacity, English language, and Overseas Student Health Cover (OSHC) requirements.",
    whoItMaySuit: [
      "Prospective international students holding a Confirmation of Enrolment (CoE) from an Australian education provider.",
      "Existing student visa holders extending their studies or changing courses in Australia.",
    ],
    generalRequirements: [
      "Enrolment in a registered course (CRICOS) with a Confirmation of Enrolment (CoE).",
      "Satisfy the Genuine Student (GS) requirement.",
      "Meet English language, financial capacity, Overseas Student Health Cover (OSHC), health, and character criteria.",
    ],
    process: [
      "Receive an offer and Confirmation of Enrolment (CoE) from an Australian institution.",
      "Arrange Overseas Student Health Cover (OSHC) and prepare Genuine Student statements and financial evidence.",
      "Lodge the Subclass 500 visa application and complete biometrics/health checks if requested.",
    ],
    documentsToPrepare: [
      "Confirmation of Enrolment (CoE) and academic transcripts",
      "Genuine Student (GS) statement and supporting ties/career plan evidence",
      "Proof of financial capacity and English language test results",
      "OSHC policy certificate and passport",
    ],
    faqs: [
      {
        question: "What is the Genuine Student (GS) requirement?",
        answer:
          "The Genuine Student requirement assesses whether an applicant genuinely intends to stay in Australia as a student, considering their circumstances, academic history, and reasons for choosing the course.",
      },
    ],
    officialUrl:
      "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500",
    officialLabel: "Department of Home Affairs — Subclass 500",
    lastReviewed: "November 2026",
  },
  {
    slug: "temporary-graduate-485",
    title: "Temporary Graduate Visa",
    subclass: "Subclass 485",
    category: "student-graduate",
    categoryLabel: "Student & Graduate",
    shortDescription:
      "A temporary visa for international students who have recently graduated from an eligible Australian educational institution to live, study, and work in Australia.",
    overview:
      "The Temporary Graduate visa (Subclass 485) lets eligible international graduates remain in Australia temporarily after completing their studies to gain work experience or prepare for further migration pathways. Stream eligibility depends on the qualification level and current policy settings.",
    whoItMaySuit: [
      "Recent graduates who have completed an eligible qualification in Australia meeting the Australian Study Requirement.",
      "Graduates planning to gain skilled work experience or complete a skills assessment.",
    ],
    generalRequirements: [
      "Have recently held an eligible Student visa and met the Australian Study Requirement.",
      "Be within the eligible age limit at the time of application (age settings TO BE CONFIRMED for specific streams).",
      "Meet English language, health insurance, Australian Federal Police (AFP) check, health, and character requirements.",
    ],
    process: [
      "Confirm course completion date and stream eligibility (Post-Vocational Education Work or Post-Higher Education Work).",
      "Complete English testing and apply for an AFP National Police Check.",
      "Lodge the Subclass 485 application within the strict post-completion timeframe.",
    ],
    documentsToPrepare: [
      "Course completion letter and academic transcripts",
      "English language test results and AFP police check receipt/certificate",
      "Evidence of adequate health insurance and passport",
      "Skills assessment evidence (where required for the stream)",
    ],
    faqs: [
      {
        question: "How soon after finishing my course must I apply?",
        answer:
          "Strict deadlines apply after your course completion date and while holding an eligible visa. We recommend reviewing your timeline before your final semester ends.",
      },
    ],
    officialUrl:
      "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/temporary-graduate-485",
    officialLabel: "Department of Home Affairs — Subclass 485",
    lastReviewed: "November 2026",
    toBeConfirmed: [
      "Current age limits, stay periods, and stream-specific rules under recent Subclass 485 updates.",
    ],
  },
  {
    slug: "partner-visa-820-801",
    title: "Partner Visa (Onshore)",
    subclass: "Subclass 820 / 801",
    category: "family",
    categoryLabel: "Family Migration",
    shortDescription:
      "A two-stage onshore visa pathway for the spouse or de facto partner of an Australian citizen, Australian permanent resident, or eligible New Zealand citizen.",
    overview:
      "The onshore Partner visa pathway (Subclass 820 temporary and Subclass 801 permanent) allows the partner of an eligible Australian sponsor to live in Australia. Typically, a combined application is lodged onshore, with the temporary Subclass 820 assessed first and the permanent Subclass 801 assessed later.",
    whoItMaySuit: [
      "Married or de facto partners currently in Australia who are in a genuine and continuing relationship with an eligible Australian sponsor.",
    ],
    generalRequirements: [
      "Be in a genuine and continuing married or de facto relationship with an eligible sponsor.",
      "Meet de facto relationship duration or registration requirements where applicable.",
      "Applicant must be in Australia at the time of application and meet health and character criteria.",
    ],
    process: [
      "Review relationship history, current visa conditions, and sponsor eligibility.",
      "Compile relationship evidence across the four key aspects (financial, household, social, and commitment).",
      "Lodge the combined Subclass 820/801 application and sponsor form.",
      "Complete Stage 2 (Subclass 801) assessment when eligible.",
    ],
    documentsToPrepare: [
      "Passports, birth certificates, and sponsor citizenship/permanent residency proof",
      "Marriage certificate or de facto relationship evidence",
      "Joint financial, household, social, and relationship statements",
      "Police clearances and health examinations",
    ],
    faqs: [
      {
        question: "What are the four pillars of Partner visa evidence?",
        answer:
          "The Department of Home Affairs considers financial aspects, the nature of the household, social aspects of the relationship, and the nature of your mutual commitment.",
      },
    ],
    officialUrl:
      "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/partner-onshore",
    officialLabel: "Department of Home Affairs — Partner (820/801)",
    lastReviewed: "November 2026",
  },
  {
    slug: "partner-visa-309-100",
    title: "Partner Visa (Offshore)",
    subclass: "Subclass 309 / 100",
    category: "family",
    categoryLabel: "Family Migration",
    shortDescription:
      "A two-stage offshore visa pathway for the spouse or de facto partner of an eligible Australian citizen, permanent resident, or eligible New Zealand citizen.",
    overview:
      "The offshore Partner visa pathway (Subclass 309 provisional and Subclass 100 permanent) allows partners applying from outside Australia to join their eligible Australian sponsor. Like the onshore pathway, both stages are generally applied for together.",
    whoItMaySuit: [
      "Married or de facto partners residing outside Australia who wish to join their eligible partner in Australia.",
    ],
    generalRequirements: [
      "Be outside Australia when lodging the application (unless specific legislative exceptions apply).",
      "Demonstrate a genuine and continuing married or de facto relationship with an eligible sponsor.",
      "Meet health and character requirements for both applicant and sponsor (sponsor police check rules apply).",
    ],
    process: [
      "Confirm sponsor eligibility and gather relationship evidence across all four aspects.",
      "Lodge the combined Subclass 309/100 application and sponsorship.",
      "Respond to any Department requests and complete Stage 2 (Subclass 100) assessment in due course.",
    ],
    documentsToPrepare: [
      "Identity documents and sponsor eligibility proof",
      "Marriage certificate or de facto evidence and statutory declarations",
      "Evidence of communication, shared finances, travel, and social recognition",
      "Police clearances for applicant and sponsor",
    ],
    faqs: [
      {
        question: "Can we visit Australia while an offshore Partner visa is being processed?",
        answer:
          "Some applicants apply separately for a Visitor visa while awaiting a decision, subject to meeting all Visitor visa criteria. Advice depends on individual circumstances.",
      },
    ],
    officialUrl:
      "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/partner-offshore",
    officialLabel: "Department of Home Affairs — Partner (309/100)",
    lastReviewed: "November 2026",
  },
  {
    slug: "parent-visas",
    title: "Parent Visas",
    subclass: "Permanent & Temporary Streams",
    category: "family",
    categoryLabel: "Family Migration",
    shortDescription:
      "Pathways for parents of settled Australian citizens, permanent residents, or eligible New Zealand citizens to visit or migrate to Australia.",
    overview:
      "Australia offers several Parent visa options, including Contributory Parent, Non-Contributory Parent, Aged Parent, and Sponsored Parent (Temporary) Subclass 870 visas. Choosing the right pathway involves balancing onshore/offshore rules, balance-of-family tests, and Assurance of Support requirements.",
    whoItMaySuit: [
      "Parents of settled Australian citizens, permanent residents, or eligible New Zealand citizens.",
      "Families comparing permanent parent migration with temporary extended-stay options such as Subclass 870.",
    ],
    generalRequirements: [
      "Meet the Balance of Family test (for permanent parent visas; not required for Subclass 870).",
      "Have an eligible settled child or approved family sponsor.",
      "Meet health, character, and Assurance of Support (AoS) requirements where applicable.",
    ],
    process: [
      "Assess family composition against the Balance of Family test and age criteria.",
      "Compare permanent vs temporary parent visa streams and sponsorship steps.",
      "Prepare sponsorship, visa application, and supporting family records.",
    ],
    documentsToPrepare: [
      "Passports and birth certificates proving the parent-child relationship",
      "Evidence of the sponsoring child's settled status in Australia",
      "Details of all children for Balance of Family assessment",
      "Police clearances and health checks when requested",
    ],
    faqs: [
      {
        question: "What is the Balance of Family test?",
        answer:
          "Generally, at least half of your children must live permanently in Australia, or more of your children must live permanently in Australia than in any other single country.",
      },
    ],
    officialUrl:
      "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing",
    officialLabel: "Department of Home Affairs — Parent Visas",
    lastReviewed: "November 2026",
    toBeConfirmed: [
      "Specific Parent visa subclass queues, capping, and current Government fee schedules.",
    ],
  },
  {
    slug: "child-visas",
    title: "Child Visas",
    subclass: "Onshore & Offshore",
    category: "family",
    categoryLabel: "Family Migration",
    shortDescription:
      "Permanent and temporary pathways for dependent children of Australian citizens, permanent residents, or eligible New Zealand citizens.",
    overview:
      "Child visas (including offshore Subclass 101, onshore Subclass 802, and Dependent Child Subclass 445) allow eligible dependent children to live in Australia with their parents. Eligibility depends on the child's age, dependency status, and custody/consent requirements.",
    whoItMaySuit: [
      "Dependent children of Australian citizens, permanent residents, or eligible New Zealand citizens.",
      "Dependent children of temporary Partner visa holders (Subclass 445).",
    ],
    generalRequirements: [
      "The child must be sponsored by an eligible parent or their partner.",
      "Meet age and dependency criteria (and full-time study rules if 18 or over, where applicable).",
      "Satisfy parental responsibility / custody consent, health, and character requirements.",
    ],
    process: [
      "Confirm the appropriate subclass based on the child's location and parent's visa status.",
      "Gather birth, custody, and dependency evidence.",
      "Lodge the sponsorship and visa application.",
    ],
    documentsToPrepare: [
      "Child's passport and full birth certificate",
      "Sponsor's citizenship or permanent residency evidence",
      "Parental consent or court custody documents (where applicable)",
      "Evidence of financial dependency and study (if aged 18+)",
    ],
    faqs: [
      {
        question: "Can a child over 18 apply for a Child visa?",
        answer:
          "In certain circumstances, a child aged 18 to under 25 may be eligible if they are a full-time student and financially dependent on the sponsoring parent, subject to legislative rules.",
      },
    ],
    officialUrl:
      "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing",
    officialLabel: "Department of Home Affairs — Child Visas",
    lastReviewed: "November 2026",
  },
  {
    slug: "visitor-visa-600",
    title: "Visitor Visa",
    subclass: "Subclass 600",
    category: "visitor",
    categoryLabel: "Visitor Visa",
    shortDescription:
      "A temporary visa for tourism, visiting family or friends, or short-term business visitor activities in Australia.",
    overview:
      "The Visitor visa (Subclass 600) allows people to visit Australia for tourism, to see family and friends, or for approved business visitor purposes. Streams include Tourist, Sponsored Family, Business Visitor, and Frequent Traveller.",
    whoItMaySuit: [
      "Tourists and people visiting family or friends in Australia.",
      "Business visitors attending meetings, conferences, or negotiations (not working in Australia).",
    ],
    generalRequirements: [
      "Demonstrate a genuine intention to stay temporarily in Australia.",
      "Show sufficient funds to support your stay.",
      "Meet health and character requirements, and comply with any 'No Further Stay' or work restrictions.",
    ],
    process: [
      "Select the appropriate Subclass 600 stream (Tourist, Sponsored Family, or Business Visitor).",
      "Prepare financial, employment, and home-country ties evidence.",
      "Lodge the application online with supporting documents.",
    ],
    documentsToPrepare: [
      "Valid passport and national identity documents",
      "Bank statements and evidence of income or sponsor support",
      "Letter of invitation (if visiting family/friends) and itinerary",
      "Evidence of employment, study, or property ties in your home country",
    ],
    faqs: [
      {
        question: "Can I work in Australia on a Visitor visa?",
        answer:
          "No. Visitor visas do not permit work in Australia. Business Visitor stream holders may only undertake limited business visitor activities.",
      },
    ],
    officialUrl:
      "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600",
    officialLabel: "Department of Home Affairs — Subclass 600",
    lastReviewed: "November 2026",
  },
  {
    slug: "art-appeals",
    title: "Administrative Review Tribunal (ART) Appeals",
    subclass: "Merits Review",
    category: "appeals-notices",
    categoryLabel: "Appeals & Notices",
    shortDescription:
      "Assistance with merits review applications to the Administrative Review Tribunal (ART) following eligible visa refusals or cancellations.",
    overview:
      "The Administrative Review Tribunal (ART) is the independent merits review body that replaced the Administrative Appeals Tribunal (AAT). Where a Department of Home Affairs refusal or cancellation decision carries review rights, an eligible applicant or sponsor may apply to the ART within strict statutory deadlines.",
    whoItMaySuit: [
      "Visa applicants or sponsors who have received a Departmental refusal or cancellation notice stating they have ART review rights.",
    ],
    generalRequirements: [
      "The decision must be reviewable by the ART under Australian migration law.",
      "The review application must be lodged within the strict statutory deadline stated in the decision letter.",
      "The applicant must have standing to apply (such as the onshore applicant or eligible Australian sponsor).",
    ],
    process: [
      "Urgently review the Department's decision record and confirm the exact lodgement deadline.",
      "Lodge the ART review application before the deadline expires.",
      "Prepare written submissions, updated supporting evidence, and hearing preparation.",
      "Attend the ART hearing (if scheduled) and await the Tribunal's decision.",
    ],
    documentsToPrepare: [
      "Department of Home Affairs decision notification and decision record",
      "Original visa application documents and correspondence",
      "New or updated evidence addressing the refusal or cancellation grounds",
      "Detailed personal or sponsor statements",
    ],
    faqs: [
      {
        question: "Can the ART extend my deadline if I miss it?",
        answer:
          "Generally, statutory time limits for migration review applications are strict and cannot be extended. Contact a Registered Migration Agent as soon as you receive a refusal or cancellation notice.",
      },
    ],
    officialUrl: "https://www.art.gov.au",
    officialLabel: "Administrative Review Tribunal (ART)",
    lastReviewed: "November 2026",
  },
  {
    slug: "noicc-responses",
    title: "Responses to Notices of Intention to Consider Cancellation (NOICC)",
    subclass: "NOICC Response",
    category: "appeals-notices",
    categoryLabel: "Appeals & Notices",
    shortDescription:
      "Structured assistance preparing timely, well-documented responses to a Department of Home Affairs Notice of Intention to Consider Cancellation.",
    overview:
      "A Notice of Intention to Consider Cancellation (NOICC) means the Department of Home Affairs is considering cancelling your visa and has invited you to respond within a strict timeframe. A clear, factual, and well-evidenced response is critical before a cancellation decision is made.",
    whoItMaySuit: [
      "Visa holders who have received a NOICC from the Department of Home Affairs regarding potential non-compliance, incorrect information, or changed circumstances.",
    ],
    generalRequirements: [
      "Respond within the exact timeframe specified in the NOICC letter.",
      "Address each ground raised in the notice with factual explanations and supporting documentation.",
      "Outline compelling or compassionate circumstances where relevant under Departmental policy.",
    ],
    process: [
      "Urgently review the NOICC letter, cited legislative grounds, and response deadline.",
      "Identify all relevant facts, mitigating factors, and supporting evidence.",
      "Draft comprehensive written submissions and compile documentary proof.",
      "Submit the response to the Department of Home Affairs before the deadline.",
    ],
    documentsToPrepare: [
      "Full copy of the NOICC letter and any attached Departmental notices",
      "Passport and current visa grant notice",
      "Evidence addressing the specific grounds raised (e.g., enrolment, employment, medical, or personal records)",
      "Supporting statutory declarations or third-party letters",
    ],
    faqs: [
      {
        question: "How much time do I have to respond to a NOICC?",
        answer:
          "Response timeframes vary depending on the cancellation power used and can be very short (sometimes just a few working days). Check your notice immediately and seek advice without delay.",
      },
    ],
    officialUrl:
      "https://immi.homeaffairs.gov.au/visas/cancelling-a-visa",
    officialLabel: "Department of Home Affairs — Visa Cancellation",
    lastReviewed: "November 2026",
  },
];

export function getVisaBySlug(slug: string): VisaService | undefined {
  return visaServices.find((visa) => visa.slug === slug);
}

export function getVisasByCategory(category: VisaCategoryId): VisaService[] {
  return visaServices.filter((visa) => visa.category === category);
}

