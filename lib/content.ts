import { PAGE_DESCRIPTIONS, SITE_URL } from "@/lib/constants";
import { slugify } from "@/lib/utils";

export type IconName =
  | "badgeDollar"
  | "briefcase"
  | "building"
  | "calculator"
  | "calendar"
  | "check"
  | "clipboard"
  | "clock"
  | "compass"
  | "construction"
  | "droplets"
  | "factory"
  | "fileSpreadsheet"
  | "fileText"
  | "gauge"
  | "hammer"
  | "hardHat"
  | "headphones"
  | "home"
  | "layers"
  | "lock"
  | "mail"
  | "mapPin"
  | "message"
  | "paintbrush"
  | "phone"
  | "ruler"
  | "searchCheck"
  | "send"
  | "shield"
  | "star"
  | "upload"
  | "users"
  | "wind"
  | "wrench"
  | "zap";

export type NavItem = {
  label: string;
  href: string;
};

export type Service = {
  title: string;
  slug: string;
  description: string;
  icon: IconName;
  image?: string;
  alt?: string;
};

export type PricingPlan = {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
};

export type ImageCard = {
  title: string;
  category: string;
  description: string;
  image: string;
  alt: string;
  href: string;
};

export const businessInfo = {
  name: "Devigital Systems LLC",
  domain: SITE_URL,
  phone: "+1 (708) 689-9481",
  email: "devigitalsystemsllc@gmail.com",
  address: "5900 BALCONES DR STE 100, AUSTIN TX 78731",
  streetAddress: "5900 BALCONES DR STE 100",
  city: "AUSTIN",
  region: "TX",
  postalCode: "78731",
  country: "US",
  serviceNote: "Construction Estimating & Cost Takeoff Services",
  trustLine: "US-focused estimating support for contractors and project teams",
  shortDescription:
    "Construction estimating, material takeoff, quantity takeoff, bid preparation, and outsourced estimating support.",
  description: PAGE_DESCRIPTIONS.home,
  logo: "/images/logo/devigital-logo.png",
  hours: ["Monday - Friday: 8:00 AM - 6:00 PM CST", "Saturday: By appointment", "Sunday: Closed"],
  image: "/og/default-og.jpg",
  areaServed: ["United States"]
} as const;

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Samples", href: "/samples" },
  { label: "Pricing", href: "/pricing" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Industries", href: "/industries" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" }
];

export const heroContent = {
  eyebrow: "Accurate Construction Estimating & Cost Takeoff Services",
  headline: "Win More Bids With Precise Construction Estimates",
  subheadline:
    "Devigital Systems LLC helps contractors, builders, subcontractors, and developers stay competitive with detailed material takeoffs, quantity takeoffs, bid preparation, and construction cost estimates for residential, commercial, and industrial projects.",
  primaryCta: { label: "Get Free Estimate", href: "/get-estimate" },
  secondaryCta: { label: "Upload Plans", href: "/get-estimate" },
  tertiaryCta: { label: "View Sample Estimates", href: "/samples" },
  badges: [
    "Fast Turnaround",
    "Detailed Takeoffs",
    "Trade-Specific Estimates",
    "US-Focused Support",
    "Clear Communication"
  ],
  image: {
    src: "/images/hero/blueprints-calculator-tools.png",
    alt: "Construction blueprints with calculator and measuring tools for project estimating"
  }
} as const;

export const trustBadges = [
  {
    label: "Fast Turnaround",
    value: "Responsive",
    description: "Scope review, quote alignment, and delivery windows built around bid deadlines.",
    icon: "clock" as IconName
  },
  {
    label: "Detailed Takeoffs",
    value: "Line Item",
    description: "Quantity-based reports that help teams review scope, materials, labor, and costs clearly.",
    icon: "ruler" as IconName
  },
  {
    label: "Trade-Specific",
    value: "Multi-Trade",
    description: "Estimating support across concrete, drywall, roofing, MEP, finishes, and more.",
    icon: "construction" as IconName
  },
  {
    label: "US-Focused Support",
    value: "Clear",
    description: "Communication and deliverables shaped for contractors, builders, and developers in the USA.",
    icon: "headphones" as IconName
  }
];

export const aboutPreview = {
  eyebrow: "Built For Busy Bid Teams",
  title: "Estimating support that helps contractors move faster without losing detail",
  description:
    "Devigital Systems LLC provides outsourced construction estimating and takeoff support for project teams that need clear numbers, organized scope, and dependable communication. Our workflow is designed to help you review drawings, price trades, and submit bids with more confidence.",
  bullets: ["Residential, commercial, and industrial scopes", "Material and quantity takeoffs", "Bid support for contractors and subcontractors"],
  image: {
    src: "/images/hero/professional-reviewing-plans.png",
    alt: "Construction professional reviewing plans and estimate notes"
  }
};

export const whyChooseUs = [
  {
    title: "Accurate quantity takeoffs",
    description: "Organized takeoffs help you understand quantities, units, assumptions, and scope coverage.",
    icon: "ruler" as IconName
  },
  {
    title: "Clean, contractor-friendly reports",
    description: "Deliverables are built for review, bid meetings, vendor coordination, and internal handoff.",
    icon: "fileSpreadsheet" as IconName
  },
  {
    title: "Fast turnaround",
    description: "Timelines are aligned to drawing quality, scope size, and your required bid due date.",
    icon: "clock" as IconName
  },
  {
    title: "Clear communication",
    description: "You receive practical questions, scope clarifications, and status updates before delivery.",
    icon: "message" as IconName
  },
  {
    title: "Multi-trade expertise",
    description: "Support is available for general estimates, trade scopes, takeoffs, and pricing preparation.",
    icon: "construction" as IconName
  },
  {
    title: "Flexible pricing",
    description: "Choose single-scope help, larger custom estimating support, or monthly estimating capacity.",
    icon: "badgeDollar" as IconName
  },
  {
    title: "Bid support",
    description: "We help translate drawings into bid-ready numbers so teams can respond with less friction.",
    icon: "clipboard" as IconName
  },
  {
    title: "Scalable outsourced estimating",
    description: "Add estimating support when your pipeline grows without immediately adding in-house overhead.",
    icon: "users" as IconName
  }
];

const serviceItems = [
  {
    title: "Construction Estimating Services",
    description:
      "Detailed construction cost estimates for contractors, builders, developers, and project teams. Reports can include scope notes, quantities, labor, material costs, and bid support details.",
    icon: "calculator"
  },
  {
    title: "Material Takeoff Services",
    description:
      "Clear material takeoffs that identify quantities, units, and scope assumptions from your drawings. Use them for supplier quotes, procurement planning, and bid preparation.",
    icon: "ruler"
  },
  {
    title: "Quantity Takeoff Services",
    description:
      "Quantity takeoffs structured for easy review by estimators, project managers, and trade partners. Each takeoff is built to help reduce missed scope and improve bid confidence.",
    icon: "fileSpreadsheet"
  },
  {
    title: "Residential Estimating",
    description:
      "Estimating support for custom homes, remodels, multifamily, additions, and residential developments. Receive organized quantities and cost breakdowns aligned to the project scope.",
    icon: "home",
    image: "/images/portfolio/residential-project-rendering.png",
    alt: "Residential project rendering used for construction estimating"
  },
  {
    title: "Commercial Estimating",
    description:
      "Commercial estimating support for offices, retail, restaurants, tenant improvements, and public-facing facilities. Deliverables are designed to help teams price scopes and respond to bid opportunities.",
    icon: "building",
    image: "/images/portfolio/commercial-project-rendering.png",
    alt: "Commercial estimating project rendering for office construction"
  },
  {
    title: "Industrial Estimating",
    description:
      "Industrial estimating for warehouses, manufacturing spaces, utility areas, and heavy-use facilities. Scope review focuses on clarity, quantities, and coordination across divisions.",
    icon: "factory"
  },
  {
    title: "Concrete Estimating",
    description:
      "Concrete takeoffs for slabs, footings, walls, columns, flatwork, reinforcement, and related scope. Reports help teams review volume, area, forming, and reinforcing assumptions.",
    icon: "layers",
    image: "/images/icons/trade-concrete.png",
    alt: "Concrete trade estimating visual with slab and reinforcement notes"
  },
  {
    title: "Drywall Estimating",
    description:
      "Drywall takeoffs for board, framing, insulation, finishes, ceilings, and related wall assemblies. Outputs are formatted for review by subcontractors and general contractors.",
    icon: "fileText",
    image: "/images/icons/trade-drywall.png",
    alt: "Drywall takeoff visual showing wall assembly and sheet quantities"
  },
  {
    title: "Roofing Estimating",
    description:
      "Roofing estimates for roof areas, slopes, materials, accessories, edges, and related assemblies. Use the takeoff to support supplier quotes and subcontractor pricing.",
    icon: "home",
    image: "/images/icons/trade-roofing.png",
    alt: "Roofing trade estimating visual with roof plane measurements"
  },
  {
    title: "Plumbing Estimating",
    description:
      "Plumbing estimates for fixtures, piping, equipment, connections, and installation scope. Reports can help plumbing contractors build faster and clearer bid packages.",
    icon: "droplets",
    image: "/images/icons/trade-plumbing.png",
    alt: "Plumbing estimating visual with pipe route and fixture schedule"
  },
  {
    title: "Electrical Estimating",
    description:
      "Electrical estimating for lighting, power, panels, devices, branch wiring, feeders, and related scope. Takeoffs are prepared to help organize material and labor pricing.",
    icon: "zap",
    image: "/images/icons/trade-electrical.png",
    alt: "Electrical estimating visual showing panel and circuit markup"
  },
  {
    title: "HVAC Estimating",
    description:
      "HVAC takeoffs for ductwork, equipment, diffusers, piping, controls, insulation, and mechanical scope. Deliverables support mechanical contractors and larger bid teams.",
    icon: "wind",
    image: "/images/icons/trade-hvac.png",
    alt: "HVAC trade estimating visual with duct layout and equipment notes"
  },
  {
    title: "Flooring Estimating",
    description:
      "Flooring takeoffs for tile, resilient flooring, carpet, wood, transitions, base, and related materials. Reports provide area and quantity detail for pricing and procurement.",
    icon: "layers"
  },
  {
    title: "Masonry Estimating",
    description:
      "Masonry estimates for CMU, brick, veneer, reinforcing, grout, accessories, and openings. Scope notes help teams verify assumptions before final pricing.",
    icon: "building"
  },
  {
    title: "Painting Estimating",
    description:
      "Painting estimates for walls, ceilings, trim, coatings, finishes, and surface areas. Takeoffs help align labor and material needs with project specifications.",
    icon: "paintbrush"
  },
  {
    title: "Lumber Takeoff",
    description:
      "Lumber takeoffs for framing, sheathing, beams, blocking, decking, and related wood materials. Outputs help builders and suppliers coordinate quantities before ordering.",
    icon: "hammer"
  },
  {
    title: "Steel Estimating",
    description:
      "Steel estimating support for structural members, miscellaneous metals, connections, decking, and related scope. Reports can support bid review and coordination with fabricators.",
    icon: "construction"
  },
  {
    title: "MEP Estimating",
    description:
      "Coordinated estimating support for mechanical, electrical, and plumbing scopes. This service helps teams organize multi-trade quantities and pricing requirements.",
    icon: "wrench"
  },
  {
    title: "Bid Preparation",
    description:
      "Bid preparation support that turns project documents into organized scope, cost, and clarification notes. Useful for teams that need a cleaner path from plans to proposal.",
    icon: "clipboard"
  },
  {
    title: "Outsource Estimating Services",
    description:
      "Flexible outsourced estimating support for companies that need extra capacity without adding permanent headcount. Choose project-by-project help or recurring monthly support.",
    icon: "briefcase"
  }
] satisfies Array<Omit<Service, "slug">>;

export const services: Service[] = serviceItems.map((service) => ({
  ...service,
  icon: service.icon as IconName,
  slug: slugify(service.title)
}));

export const processSteps = [
  {
    title: "Upload Plans",
    description: "Send drawings, plans, markups, specifications, or related files through the estimate request form.",
    icon: "upload" as IconName
  },
  {
    title: "Scope Review",
    description: "We review the files, project type, trades, drawing status, and any bid deadline requirements.",
    icon: "searchCheck" as IconName
  },
  {
    title: "Quote & Timeline",
    description: "You receive a clear quote and expected delivery timeline based on project size and complexity.",
    icon: "calendar" as IconName
  },
  {
    title: "Estimate Preparation",
    description: "Quantities, materials, labor inputs, and scope notes are prepared in a clean estimating workflow.",
    icon: "calculator" as IconName
  },
  {
    title: "QA Review",
    description: "The estimate is checked for formatting, scope consistency, quantity reasonableness, and missing inputs.",
    icon: "shield" as IconName
  },
  {
    title: "Final Delivery",
    description: "You receive the final estimate package with notes that support review, bidding, and next steps.",
    icon: "send" as IconName
  }
];

export const sampleCards = [
  {
    title: "Residential Estimate Sample",
    category: "Residential",
    description: "A branded estimate preview for a residential scope with quantities, units, and cost columns.",
    image: "/images/samples/residential-estimate-sample.png",
    alt: "Residential estimate sample sheet with quantities unit costs and total costs",
    href: "/samples"
  },
  {
    title: "Commercial Estimate Sample",
    category: "Commercial",
    description: "A commercial project preview showing division-style line items and bid-ready cost organization.",
    image: "/images/samples/commercial-estimate-sample.png",
    alt: "Commercial estimate sample preview with trade cost table",
    href: "/samples"
  },
  {
    title: "Concrete Estimate Sample",
    category: "Concrete",
    description: "A concrete takeoff example with volume, area, reinforcement, and cost summary rows.",
    image: "/images/samples/concrete-estimate-sample.png",
    alt: "Concrete estimate sample with slab footing and reinforcement quantities",
    href: "/samples"
  },
  {
    title: "Drywall Takeoff Sample",
    category: "Drywall",
    description: "A drywall takeoff preview with board quantities, wall areas, assemblies, and finish notes.",
    image: "/images/samples/drywall-takeoff-sample.png",
    alt: "Drywall takeoff sample with wall board quantities and cost columns",
    href: "/samples"
  },
  {
    title: "Roofing Estimate Sample",
    category: "Roofing",
    description: "A roofing estimate preview with roof area, accessories, edge conditions, and cost columns.",
    image: "/images/samples/roofing-estimate-sample.png",
    alt: "Roofing estimate sample with roof areas and material quantities",
    href: "/samples"
  },
  {
    title: "MEP Estimate Sample",
    category: "MEP",
    description: "A multi-trade MEP estimate preview for mechanical, electrical, and plumbing quantities.",
    image: "/images/samples/mep-estimate-sample.png",
    alt: "MEP estimate sample showing mechanical electrical and plumbing line items",
    href: "/samples"
  }
] satisfies ImageCard[];

export const portfolioCards = [
  {
    title: "Residential Home Estimate",
    category: "Residential",
    location: "USA residential market",
    services: ["Material takeoff", "Cost estimate", "Scope notes"],
    summary: "Example project preview for a detailed home estimate with framing, finishes, and exterior scope.",
    image: "/images/portfolio/residential-home-estimate.png",
    alt: "Residential home estimate project rendering",
    href: "/get-estimate"
  },
  {
    title: "Commercial Office Estimate",
    category: "Commercial",
    location: "Office building example",
    services: ["Quantity takeoff", "Multi-trade estimate", "Bid support"],
    summary: "Commercial office estimating preview with architectural, finish, and MEP coordination assumptions.",
    image: "/images/portfolio/commercial-office-estimate.png",
    alt: "Commercial office estimating project example",
    href: "/get-estimate"
  },
  {
    title: "Retail Store Fit-Out Estimate",
    category: "Retail",
    location: "Tenant improvement example",
    services: ["Finish takeoff", "MEP estimate", "Bid preparation"],
    summary: "Retail fit-out preview focused on interior finishes, fixtures, lighting, and construction scope.",
    image: "/images/portfolio/retail-store-fit-out-estimate.png",
    alt: "Retail store fit-out estimate project example",
    href: "/get-estimate"
  },
  {
    title: "Industrial Warehouse Estimate",
    category: "Industrial",
    location: "Warehouse example",
    services: ["Concrete takeoff", "Steel review", "Full estimate"],
    summary: "Industrial warehouse estimating preview for slab, shell, structural, and related trade scope.",
    image: "/images/portfolio/industrial-warehouse-estimate.png",
    alt: "Industrial warehouse estimating project example",
    href: "/get-estimate"
  },
  {
    title: "Restaurant Build Estimate",
    category: "Restaurant",
    location: "Hospitality example",
    services: ["Interior estimate", "MEP scope", "Bid support"],
    summary: "Restaurant build estimate preview for kitchen, dining, finishes, mechanical, and plumbing scope.",
    image: "/images/portfolio/restaurant-build-estimate.png",
    alt: "Restaurant build estimating project example",
    href: "/get-estimate"
  },
  {
    title: "University Building Estimate",
    category: "Education",
    location: "Institutional example",
    services: ["Commercial takeoff", "Cost planning", "Trade review"],
    summary: "University building estimating preview for a larger commercial/institutional project scope.",
    image: "/images/portfolio/university-building-estimate.png",
    alt: "Commercial estimating project preview for university building",
    href: "/get-estimate"
  }
];

export const industries = [
  {
    title: "General Contractors",
    description: "Support for bid coverage, trade review, quantity takeoffs, and owner-facing estimate preparation.",
    icon: "hardHat" as IconName
  },
  {
    title: "Subcontractors",
    description: "Trade-specific estimating support for teams that need cleaner takeoffs and faster proposal inputs.",
    icon: "wrench" as IconName
  },
  {
    title: "Home Builders",
    description: "Residential estimating help for custom homes, remodels, additions, and development pipelines.",
    icon: "home" as IconName
  },
  {
    title: "Developers",
    description: "Cost and quantity support to evaluate budgets, compare scopes, and prepare for project execution.",
    icon: "building" as IconName
  },
  {
    title: "Architects",
    description: "Estimating support that helps design teams understand cost impacts and documentation gaps.",
    icon: "compass" as IconName
  },
  {
    title: "Engineers",
    description: "Quantity and scope support for technical teams coordinating MEP, structural, or civil inputs.",
    icon: "gauge" as IconName
  },
  {
    title: "Real Estate Investors",
    description: "Project cost support for acquisitions, renovations, development decisions, and early budget reviews.",
    icon: "badgeDollar" as IconName
  },
  {
    title: "Construction Managers",
    description: "Estimating support for scope review, bid leveling, vendor coordination, and preconstruction planning.",
    icon: "clipboard" as IconName
  }
];

export const pricingPlans: PricingPlan[] = [
  {
    name: "Single Trade Estimate",
    price: "Starting from $199",
    description: "Best for a focused trade scope or smaller bid package.",
    features: ["One trade scope", "Material takeoff", "Labor and cost breakdown", "Fast turnaround", "Revisions available"],
    cta: "Start Single Trade"
  },
  {
    name: "Multi-Trade Estimate",
    price: "Custom Quote",
    description: "Best for larger scopes that require multi-division estimating support.",
    features: [
      "Multi-division estimating",
      "Full project pricing support",
      "Suitable for larger scopes",
      "Turnaround based on drawings",
      "Consultation included"
    ],
    highlighted: true,
    cta: "Request Custom Quote"
  },
  {
    name: "Monthly Estimating Support",
    price: "Starting from $1499/month",
    description: "Best for recurring outsourced estimating capacity.",
    features: [
      "Ongoing outsourced estimating support",
      "Multiple projects per month",
      "Priority turnaround",
      "Dedicated communication",
      "Flexible business support"
    ],
    cta: "Discuss Monthly Support"
  }
];

export const pricingNote =
  "All prices are starting points and may vary by project size, complexity, and turnaround requirements.";

// Replace-before-launch: these testimonials are placeholder seed content for layout and UX only.
export const testimonials = [
  {
    name: "Michael Turner",
    role: "Estimator",
    company: "Turner Ridge Builders",
    quote:
      "The sample workflow shows exactly the type of clear, organized estimate support our bid team would want to review."
  },
  {
    name: "Sarah Mitchell",
    role: "Project Manager",
    company: "Mitchell Commercial Group",
    quote:
      "The estimate format is easy to scan and keeps quantities, notes, and cost assumptions in one place."
  },
  {
    name: "David Ramirez",
    role: "Owner",
    company: "Ramirez Trade Services",
    quote: "The reporting style is built for trade review, bid meetings, and fast internal handoff."
  },
  {
    name: "Amanda Collins",
    role: "Preconstruction Lead",
    company: "Collins Development Partners",
    quote:
      "The page structure communicates speed, clarity, and a professional estimating process without feeling crowded."
  }
];

export const faqItems = [
  {
    question: "How long does an estimate usually take?",
    answer:
      "Turnaround depends on drawing quality, project size, number of trades, and deadline requirements. Smaller trade scopes may be faster, while full multi-trade estimates require a custom timeline after review."
  },
  {
    question: "What files can I send for review?",
    answer:
      "You can upload plans, blueprints, markups, PDFs, specifications, spreadsheets, images, and related project documents. Clear drawings and scope notes help speed up review."
  },
  {
    question: "Do you work on residential, commercial, and industrial projects?",
    answer:
      "Yes. Devigital Systems LLC supports residential, commercial, and industrial estimating needs for contractors, builders, developers, subcontractors, and project teams."
  },
  {
    question: "Can you help with trade-specific takeoffs?",
    answer:
      "Yes. Trade-specific takeoff support is available for concrete, drywall, roofing, plumbing, electrical, HVAC, flooring, masonry, painting, lumber, steel, and MEP scopes."
  },
  {
    question: "Do you provide revisions?",
    answer:
      "Revisions are available when project scope changes or additional clarification is needed. Revision details are discussed with the quote so expectations are clear before work begins."
  },
  {
    question: "How is pricing determined?",
    answer:
      "Pricing is based on project size, drawing detail, scope complexity, number of trades, turnaround requirements, and deliverable needs. Starting points are listed on the pricing page."
  },
  {
    question: "Do you support recurring monthly estimating needs?",
    answer:
      "Yes. Monthly estimating support is available for teams that need ongoing outsourced estimating capacity across multiple projects or bid cycles."
  },
  {
    question: "Is my project information kept confidential?",
    answer:
      "Project information is handled with professionalism and confidentiality. Files and estimate details are used only to review, prepare, and communicate about your requested estimating work."
  },
  {
    question: "Can you work from incomplete drawings?",
    answer:
      "Incomplete drawings can be reviewed, but assumptions and exclusions may be needed. The scope review step identifies missing information before the estimate is prepared."
  },
  {
    question: "How do I get started?",
    answer:
      "Submit the estimate request form, upload available plans or documents, and share your project type, service needs, location, and bid due date. You will receive follow-up with quote and timeline details."
  }
];

export const contactDetails = {
  phone: businessInfo.phone,
  email: businessInfo.email,
  address: businessInfo.address,
  serviceNote: businessInfo.serviceNote,
  hours: businessInfo.hours,
  responseExpectation:
    "After your request is submitted, the next step is a scope review followed by quote and timeline confirmation."
};

export const footerLinks = {
  quickLinks: navItems,
  services: services.slice(0, 10).map((service) => ({
    label: service.title,
    href: `/services#${service.slug}`
  })),
  resources: [
    { label: "Sample Estimates", href: "/samples" },
    { label: "Pricing", href: "/pricing" },
    { label: "Get Free Estimate", href: "/get-estimate" }
  ]
};

export const pageIntros = {
  about: {
    eyebrow: "About Devigital Systems LLC",
    title: "Estimating support built for contractors who need clarity before they bid",
    description:
      "Devigital Systems LLC helps construction teams turn drawings and scope notes into organized estimates, takeoffs, and bid support deliverables."
  },
  services: {
    eyebrow: "Services",
    title: "Construction estimating services for every major trade and project type",
    description:
      "From single trade takeoffs to multi-division estimates, our services are structured to help teams price scope, review quantities, and prepare cleaner bids."
  },
  samples: {
    eyebrow: "Samples",
    title: "Original sample estimate previews for common construction scopes",
    description:
      "These branded previews show how quantities, units, cost columns, and scope notes can be organized for fast review."
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Transparent starting points with project-specific quote review",
    description:
      "Choose a starting package and submit your plans for a scope-based quote that reflects project size, complexity, and timeline requirements."
  },
  portfolio: {
    eyebrow: "Portfolio",
    title: "Representative estimating project examples for common construction scopes",
    description:
      "Review example project categories for residential, commercial, retail, industrial, restaurant, and institutional estimating support."
  },
  industries: {
    eyebrow: "Industries",
    title: "Estimating support for the construction professionals behind every bid",
    description:
      "Devigital Systems LLC serves contractors, builders, developers, designers, engineers, investors, and construction managers across the USA."
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions about estimates, files, turnaround, pricing, and confidentiality",
    description:
      "Review the most common questions before sending plans or requesting a quote."
  },
  contact: {
    eyebrow: "Contact",
    title: "Talk with Devigital Systems LLC about your estimating needs",
    description:
      "Share your project details, service needs, or questions. A clear scope review is the first step toward a better estimate."
  },
  getEstimate: {
    eyebrow: "Get Free Estimate",
    title: "Upload your plans and request a construction estimate review",
    description:
      "Send drawings, blueprints, markups, PDFs, or project notes. We will review the scope and respond with quote and timeline details."
  }
} as const;

export const aboutPageContent = {
  mission:
    "Our mission is to help contractors, builders, subcontractors, and developers make faster bid decisions with organized estimating support, clear scope review, and practical communication.",
  whoWeServe:
    "We support general contractors, subcontractors, home builders, developers, architects, engineers, real estate investors, and construction managers working across residential, commercial, and industrial markets.",
  contractorHelp:
    "Busy contractors often lose valuable time reviewing drawings, counting quantities, checking trade scope, and organizing bid inputs. Devigital Systems LLC helps reduce that bottleneck by preparing clean takeoffs and estimate support that your team can review, adjust, and use for bid preparation.",
  values: [
    {
      title: "Accuracy",
      description: "Scope, quantities, assumptions, and cost inputs are organized to support a dependable estimate review.",
      icon: "searchCheck" as IconName
    },
    {
      title: "Responsiveness",
      description: "Communication is shaped around bid deadlines, quote timelines, and the questions that need answers first.",
      icon: "clock" as IconName
    },
    {
      title: "Confidentiality",
      description: "Project drawings, bid details, and scope information are handled professionally and responsibly.",
      icon: "lock" as IconName
    },
    {
      title: "Detail",
      description: "Reports are structured to make quantities, units, trade coverage, and assumptions easier to review.",
      icon: "fileSpreadsheet" as IconName
    },
    {
      title: "Professionalism",
      description: "Every interaction is intended to be clear, respectful, and useful for construction decision-making.",
      icon: "briefcase" as IconName
    }
  ]
};

export const estimatePageContent = {
  reassurance:
    "Your request starts with a scope review. Share the drawings and deadline you have today, even if the documents are not final, and we will confirm the information needed before estimate preparation begins.",
  expectations: [
    "A review of project type, drawings, trade scope, and bid deadline",
    "A quote and timeline based on the size and complexity of the files",
    "Clear follow-up questions when scope assumptions need confirmation"
  ]
};
