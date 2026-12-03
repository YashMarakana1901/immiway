export interface TradeCourseCategory {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  image: string;
  imageAlt: string;
  qualifications: string[];
  typicalFocus: string[];
  visaConsiderations: string;
}

export const tradeCourseCategories: TradeCourseCategory[] = [
  {
    id: "electrical-electrotechnology",
    title: "Electrical & Electrotechnology",
    subtitle: "Residential, commercial & industrial electrical pathways",
    summary:
      "Structured vocational training covering electrical wiring, switchboards, fault diagnosis, and workplace safety standards across residential and commercial environments.",
    image: "/images/trade-electrical.jpg",
    imageAlt:
      "Licensed electrician testing an electrical distribution panel in a commercial building",
    qualifications: [
      "Certificate III in Electrotechnology Electrician",
      "Certificate III in Instrumentation and Control",
      "Certificate III in Telecommunications Technology",
    ],
    typicalFocus: [
      "Wiring regulations, circuit testing, and electrical safety compliance",
      "Installation and maintenance of commercial and residential systems",
      "Licensing and supervised workplace hours (requirements vary by state)",
    ],
    visaConsiderations:
      "Often paired with a Student visa (Subclass 500) during study, followed by post-study options or employer/skilled pathways subject to licensing and skills assessment rules.",
  },
  {
    id: "plumbing-hvac",
    title: "Plumbing, Air-Conditioning & Refrigeration",
    subtitle: "Hydraulic systems, gas fitting & climate control",
    summary:
      "Hands-on training in water supply, drainage, gas fitting, and commercial or residential heating, ventilation, air-conditioning, and refrigeration (HVAC-R) systems.",
    image: "/images/trade-plumbing.jpg",
    imageAlt:
      "Plumber tightening a brass fitting on copper and PEX heating and cooling manifold pipes",
    qualifications: [
      "Certificate III in Plumbing",
      "Certificate III in Air-conditioning and Refrigeration",
      "Certificate IV in Plumbing and Services",
    ],
    typicalFocus: [
      "Sanitary plumbing, water supply, and drainage installation",
      "Refrigeration cycle diagnostics and HVAC system servicing",
      "Australian plumbing and refrigerant handling standards",
    ],
    visaConsiderations:
      "Graduates may explore Temporary Graduate (Subclass 485) or skills assessment pathways where eligible, depending on occupation lists and visa settings at the time of application.",
  },
  {
    id: "carpentry-construction",
    title: "Carpentry & Building Construction",
    subtitle: "Timber framing, joinery & residential/commercial building",
    summary:
      "Practical training in structural framing, formwork, roofing, interior fit-outs, and reading architectural plans for Australia's residential and commercial building sectors.",
    image: "/images/trade-carpentry.jpg",
    imageAlt:
      "Carpenter measuring timber framing with a steel square in a modern workshop",
    qualifications: [
      "Certificate III in Carpentry",
      "Certificate III in Cabinet Making and Timber Technology",
      "Certificate III in Wall and Floor Tiling",
      "Certificate III in Painting and Decorating",
      "Certificate III in Bricklaying and Blocklaying",
    ],
    typicalFocus: [
      "Setting out, timber framing, and structural construction methods",
      "Joinery, finishing work, and site safety compliance",
      "Reading building plans and Australian construction codes",
    ],
    visaConsiderations:
      "Construction occupations frequently interact with state nomination, regional, and employer-sponsored streams; eligibility depends on current occupation lists and work experience.",
  },
  {
    id: "automotive-mechanical",
    title: "Automotive & Mechanical Trades",
    subtitle: "Light vehicle, heavy diesel & diagnostic servicing",
    summary:
      "Technical vocational courses focused on mechanical diagnostics, engine and transmission servicing, electronic fault-finding, and heavy vehicle maintenance.",
    image: "/images/trade-automotive.jpg",
    imageAlt:
      "Automotive technician inspecting a modern car engine bay with a diagnostic tablet",
    qualifications: [
      "Certificate III in Light Vehicle Mechanical Technology",
      "Certificate III in Heavy Commercial Vehicle Mechanical Technology",
      "Certificate III in Automotive Body Repair Technology",
    ],
    typicalFocus: [
      "Electronic engine management and diagnostic tooling",
      "Braking, suspension, drivetrain, and hydraulic maintenance",
      "Workshop safety and manufacturer service procedures",
    ],
    visaConsiderations:
      "Students typically plan around Student visa (Subclass 500) Genuine Student criteria and post-study skills assessment timelines.",
  },
  {
    id: "engineering-fabrication",
    title: "Engineering & Metal Fabrication",
    subtitle: "Welding, sheet-metal & structural steelwork",
    summary:
      "Workshop-based training in MIG/TIG welding, metal fabrication, sheet-metal forming, and reading engineering drawings for manufacturing and infrastructure projects.",
    image: "/images/trade-fabrication.jpg",
    imageAlt:
      "Metal fabrication technician welding a brushed stainless steel tubular frame in a workshop",
    qualifications: [
      "Certificate III in Engineering - Fabrication Trade",
      "Certificate III in Engineering - Mechanical Trade",
      "Certificate IV in Engineering",
    ],
    typicalFocus: [
      "Precision welding techniques (MIG, TIG, stick) and metal joining",
      "Fabricating structural steel, sheet metal, and custom assemblies",
      "Interpreting engineering tolerances and workshop safety",
    ],
    visaConsiderations:
      "Relevant to both employer-sponsored (Subclass 482 / 494) and general skilled pathways when the occupation and skills assessment criteria are met.",
  },
  {
    id: "hospitality-cookery",
    title: "Hospitality & Commercial Cookery",
    subtitle: "Commercial kitchens, patisserie & hospitality leadership",
    summary:
      "Practical culinary and kitchen management training covering food safety, menu planning, commercial food preparation, and supervisory skills for hospitality venues.",
    image: "/images/trade-cookery.jpg",
    imageAlt:
      "Chef plating a dish carefully in a bright modern commercial kitchen",
    qualifications: [
      "Certificate III in Commercial Cookery",
      "Certificate IV in Kitchen Management",
      "Diploma of Hospitality Management",
    ],
    typicalFocus: [
      "Commercial food preparation, knife skills, and kitchen workflows",
      "Food safety compliance, stock control, and roster planning",
      "Practical placement hours in working commercial kitchens",
    ],
    visaConsiderations:
      "Course selection should align carefully with Genuine Student requirements and current migration rules for hospitality occupations.",
  },
];

export const commonTradeQualifications: string[] = [
  "Certificate III in Electrotechnology Electrician",
  "Certificate III in Plumbing",
  "Certificate III in Air-conditioning and Refrigeration",
  "Certificate III in Carpentry",
  "Certificate III in Wall and Floor Tiling",
  "Certificate III in Bricklaying and Blocklaying",
  "Certificate III in Painting and Decorating",
  "Certificate III in Light Vehicle Mechanical Technology",
  "Certificate III in Heavy Commercial Vehicle Mechanical Technology",
  "Certificate III in Engineering - Fabrication Trade",
  "Certificate III in Engineering - Mechanical Trade",
  "Certificate III in Commercial Cookery",
  "Certificate IV in Kitchen Management",
  "Certificate III in Landscape Construction",
];

