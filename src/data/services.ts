export type ServiceIconKey =
  | "laptop"
  | "palette"
  | "briefcase"
  | "package"
  | "users"
  | "building";

export interface ServiceCategory {
  slug: string;
  title: string;
  shortTitle: string;
  comingSoon?: boolean;
  description: string;
  extendedDescription: string;
  icon: ServiceIconKey;
  image: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  services: string[];
  whoItIsFor: string[];
  brokerageExample: string;
  managedExample: string;
}

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "technology-solutions",
    title: "Technology Solutions",
    shortTitle: "Technology",
    description:
      "Technology solutions that help businesses build, improve and grow digitally.",
    extendedDescription:
      "Through our network of independent software engineers, web studios, and IT specialists across India, we help individuals and businesses scope, source, and deliver reliable digital products and automation systems.",
    icon: "laptop",
    image: "/images/services/technology.jpg",
    imageAlt: "Minimal modern software engineering workstation with laptop in natural light",
    seoTitle: "Website Development & Technology Solutions India",
    seoDescription:
      "Access website development, e-commerce, mobile apps, custom software, AI automation, and IT consulting through vetted Indian execution partners.",
    keywords: [
      "Website Development Services",
      "Custom Software Development India",
      "AI Automation Solutions",
      "IT Consulting India",
    ],
    services: [
      "Website Development",
      "E-commerce Development",
      "Mobile Application Development",
      "Custom Software Development",
      "AI Automation",
      "Business Automation",
      "IT Consulting",
      "Technical Support",
    ],
    whoItIsFor: [
      "Businesses launching a new corporate website or e-commerce storefront",
      "Companies automating repetitive workflows or integrating software tools",
      "Individuals and founders validating a web or mobile application",
    ],
    brokerageExample:
      "We introduce you to vetted web agencies, mobile developers, or IT consultants aligned with your budget and technical stack.",
    managedExample:
      "We translate your business requirement into a technical brief, coordinate the development team, track milestones, and oversee handover.",
  },
  {
    slug: "creative-digital-marketing",
    title: "Creative & Digital Marketing",
    shortTitle: "Creative & Marketing",
    description:
      "Creative and marketing services that help brands reach more customers.",
    extendedDescription:
      "We connect brands and individuals with specialized designers, performance marketers, video editors, and content professionals—giving you a single point of coordination instead of juggling multiple agencies.",
    icon: "palette",
    image: "/images/services/creative.jpg",
    imageAlt: "Brand design desk with neutral paper swatches, stylus, and clean layout sheets",
    seoTitle: "Creative Design & Digital Marketing Services India",
    seoDescription:
      "Find trusted creative partners for branding, graphic design, SEO, social media management, digital advertising, and video editing across India.",
    keywords: [
      "Digital Marketing Services",
      "Logo and Branding India",
      "SEO Services India",
      "Creative Agency Sourcing",
    ],
    services: [
      "Graphic Design",
      "Logo & Branding",
      "Social Media Management",
      "SEO",
      "Digital Advertising",
      "Content Creation",
      "Video Editing",
      "Website Design",
    ],
    whoItIsFor: [
      "New brands needing a cohesive visual identity and launch assets",
      "Growing businesses seeking consistent SEO, content, and paid campaign execution",
      "Professionals and creators requiring reliable video editing and design output",
    ],
    brokerageExample:
      "We match your brand with experienced graphic designers, SEO specialists, or digital marketing studios suited to your industry.",
    managedExample:
      "We coordinate branding, content production, and campaign specialists under one consolidated timeline and review process.",
  },
  {
    slug: "business-professional-solutions",
    title: "Business & Professional Solutions",
    shortTitle: "Business Support",
    comingSoon: true,
    description:
      "Practical business support that makes everyday operations easier.",
    extendedDescription:
      "From back-office outsourcing and documentation assistance to research and administrative support, we arrange dependable operational partners so your core team can focus on growth.",
    icon: "briefcase",
    image: "/images/services/business.jpg",
    imageAlt: "Corporate advisors reviewing structured operational binders in natural daylight",
    seoTitle: "Business Process Outsourcing & Professional Support India",
    seoDescription:
      "Streamline operations with business consulting, BPO, documentation assistance, virtual assistance, research services, and administrative support in India.",
    keywords: [
      "Business Outsourcing Services",
      "Business Solutions Company India",
      "Virtual Assistance India",
      "Business Operations Support",
    ],
    services: [
      "Business Consulting",
      "Business Process Outsourcing",
      "Documentation Assistance",
      "Data Entry",
      "Virtual Assistance",
      "Administrative Support",
      "Research Services",
      "Business Operations Support",
    ],
    whoItIsFor: [
      "SMEs outsourcing routine data entry, documentation, or administrative tasks",
      "Founders and executives needing structured market research or virtual assistance",
      "Organizations seeking external business consulting or process structuring",
    ],
    brokerageExample:
      "We connect you directly with qualified operations consultants, BPO providers, or research specialists.",
    managedExample:
      "We structure the operational scope, onboard the execution partner, and monitor output accuracy and turnaround.",
  },
  {
    slug: "supply-procurement",
    title: "Supply & Procurement",
    shortTitle: "Supply & Procurement",
    comingSoon: true,
    description:
      "Helping customers and businesses find suitable suppliers and sourcing partners.",
    extendedDescription:
      "Navigating Indian manufacturers, wholesalers, packaging vendors, and print suppliers takes time and due diligence. We source quotes, compare options, and coordinate procurement to match your specifications.",
    icon: "package",
    image: "/images/services/supply.jpg",
    imageAlt: "Clean B2B procurement and packaging inspection studio with neutral product boxes",
    seoTitle: "Supplier Sourcing, Manufacturing & Procurement Services India",
    seoDescription:
      "Discover verified-fit Indian manufacturers, wholesale suppliers, raw material sourcing, custom product manufacturing, and packaging partners.",
    keywords: [
      "Supplier Sourcing India",
      "Manufacturing Sourcing",
      "Business Procurement Services",
      "Product Packaging India",
    ],
    services: [
      "Product Sourcing",
      "Manufacturer Discovery",
      "Wholesale Procurement",
      "Raw Material Sourcing",
      "Product Packaging",
      "Printing Services",
      "Office Equipment",
      "Custom Product Manufacturing",
    ],
    whoItIsFor: [
      "Retailers and D2C brands looking for reliable manufacturers or packaging suppliers",
      "Businesses procuring wholesale goods, raw materials, or office equipment",
      "Individuals or enterprises needing custom printed materials or bulk orders",
    ],
    brokerageExample:
      "We identify suitable Indian manufacturers, wholesale suppliers, or printing partners and arrange introductions and quotations.",
    managedExample:
      "We manage sample coordination, supplier communication, specification alignment, and delivery tracking end-to-end.",
  },
  {
    slug: "workforce-recruitment",
    title: "Workforce & Recruitment",
    shortTitle: "Workforce",
    comingSoon: true,
    description:
      "Connecting businesses with suitable talent and professional resources.",
    extendedDescription:
      "Whether you are hiring full-time staff, assembling a project-based team, or sourcing skilled technicians and temporary personnel, we work with recruitment partners and talent networks across India.",
    icon: "users",
    image: "/images/services/workforce.jpg",
    imageAlt: "Executive talent consultation inside a calm contemporary office space",
    seoTitle: "Recruitment Solutions & Workforce Sourcing India",
    seoDescription:
      "Find recruitment assistance, skilled workforce sourcing, temporary staffing, freelance professionals, and project-based teams across India.",
    keywords: [
      "Recruitment Solutions",
      "Skilled Workforce Sourcing India",
      "Temporary Staffing India",
      "Business Hiring Support",
    ],
    services: [
      "Recruitment Assistance",
      "Freelance Professionals",
      "Skilled Workforce Sourcing",
      "Temporary Staffing",
      "Business Hiring Support",
      "Project-Based Teams",
    ],
    whoItIsFor: [
      "Growing companies expanding sales, operations, or technical teams",
      "Businesses requiring short-term staffing or specialized project-based teams",
      "Individuals and teams looking for vetted freelance specialists",
    ],
    brokerageExample:
      "We connect your hiring managers with specialized recruitment agencies or independent professionals suited to the role.",
    managedExample:
      "We coordinate role requirements, screen partner-sourced shortlists, and streamline onboarding schedules.",
  },
  {
    slug: "infrastructure-maintenance",
    title: "Infrastructure & Maintenance",
    shortTitle: "Infrastructure",
    comingSoon: true,
    description:
      "Connecting customers with suitable contractors and service professionals.",
    extendedDescription:
      "From commercial office setup and interior execution to electrical, plumbing, and ongoing property maintenance, we connect homeowners and businesses with dependable contractors and technical trades.",
    icon: "building",
    image: "/images/services/infrastructure.jpg",
    imageAlt: "Commercial interior fit-out review with architectural plans and material samples",
    seoTitle: "Office Setup, Contractors & Property Maintenance India",
    seoDescription:
      "Connect with reliable construction contractors, interior work teams, electrical, plumbing, office setup, and property maintenance professionals in India.",
    keywords: [
      "Office Setup Services India",
      "Commercial Interior Contractors",
      "Property Maintenance Services",
      "Multi-Service Company India",
    ],
    services: [
      "Construction Contractors",
      "Interior Work",
      "Electrical Services",
      "Plumbing",
      "Property Maintenance",
      "Office Setup",
      "Repair & Maintenance",
    ],
    whoItIsFor: [
      "Businesses setting up or renovating new office spaces and commercial premises",
      "Property owners needing reliable electrical, plumbing, or ongoing maintenance",
      "Individuals seeking vetted contractors for interior work or repairs",
    ],
    brokerageExample:
      "We connect you with suitable local contractors, interior teams, or trade specialists for site visits and estimates.",
    managedExample:
      "We coordinate multiple trade contractors—interior, electrical, plumbing, and setup—under one clear project schedule.",
  },
];

export function getServiceCategoryBySlug(slug: string): ServiceCategory | undefined {
  return serviceCategories.find((category) => category.slug === slug);
}

export function isCategoryLocked(title?: string): boolean {
  if (!title) return false;
  const trimmed = title.trim();
  return serviceCategories.some(
    (category) => Boolean(category.comingSoon) && category.title === trimmed
  );
}

export const partnerCategories = [
  "Freelancer",
  "Agency",
  "Manufacturer",
  "Wholesale Supplier",
  "Contractor",
  "Recruitment Partner",
  "Professional Service Provider",
  "Other",
] as const;

export const budgetRanges = [
  "Under ₹25,000",
  "₹25,000 – ₹1,00,000",
  "₹1,00,000 – ₹5,00,000",
  "₹5,00,000 – ₹15,00,000",
  "Above ₹15,00,000",
  "To be discussed after consultation",
] as const;
