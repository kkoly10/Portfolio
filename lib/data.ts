const email = "komlankouhiko@icloud.com";

export const profile = {
  name: "Komlan Kouhiko",
  firstName: "Komlan",
  lastName: "Kouhiko",
  title: "IT Systems & Application Support | Software Engineering & AI Automation",
  jobTitle: "IT Operations Administrator",
  intro:
    "I support construction technology and enterprise applications at B&S Site Development and build full-stack software, systems integrations, and AI-powered workflows. I turn operational problems into tested, maintainable applications — from requirements and data models to deployment and troubleshooting.",
  bio: "Komlan Kouhiko is an IT Operations Administrator at B&S Site Development and an independent full-stack software engineer and product developer at CrecyStudio. His work combines construction application support, Microsoft 365, Entra ID, Intune, Apple device operations, workflow automation, REST APIs, Next.js, TypeScript, PostgreSQL/Supabase, automated testing, and AI-assisted development. His regulated laboratory background strengthens analytical troubleshooting, traceability, documentation, and data quality.",
  github: "https://github.com/kkoly10",
  linkedin: "https://www.linkedin.com/in/researchkomlan/",
  email,
  mailto: `mailto:${email}`,
  resume: "/resume.pdf",
  photo: "/komlan.jpg",
};

export const socials = [
  { label: "GitHub", href: profile.github },
  ...(profile.linkedin ? [{ label: "LinkedIn", href: profile.linkedin }] : []),
];

export const knowsAbout = [
  "Full-Stack Software Engineering",
  "Product Engineering",
  "IT Operations",
  "Construction Technology",
  "Application Support",
  "Workflow Automation",
  "Microsoft 365",
  "Microsoft Entra ID",
  "Microsoft Intune",
  "SharePoint",
  "Apple Business Manager",
  "Raken",
  "Tenna",
  "Bluebeam",
  "Next.js",
  "React",
  "TypeScript",
  "Supabase",
  "PostgreSQL",
  "MongoDB",
  "REST APIs",
  "Authentication and Row-Level Security",
  "Stripe",
  "Playwright",
  "Vitest",
  "Sentry",
  "CI/CD",
  "Anthropic API",
  "OpenAI API",
  "Claude Code",
  "OpenAI Codex",
];

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const heroStack = [
  "Microsoft 365",
  "Entra ID / Intune",
  "Next.js",
  "TypeScript",
  "Supabase/PostgreSQL",
  "REST APIs",
  "Playwright",
  "Vitest",
  "Claude Code",
  "OpenAI Codex",
];

export type Project = {
  slug: string;
  name: string;
  live: string;
  github: string;
  title: string;
  description: string;
  longDescription: string;
  stack: string[];
  thumbnail: string;
};

export const projects: Project[] = [
  {
    "slug": "fleiko",
    "name": "Fleiko",
    "live": "https://fleiko.com",
    "github": "https://github.com/kkoly10/Fleet-management-",
    "title": "Fleet Management & Dispatch Platform",
    "description": "Built a multi-tenant fleet and dispatch application with vehicle and driver records, maintenance, inspections, fuel and expenses, documents, mapping, and role-based customer access.",
    "longDescription": "Fleiko combines fleet administration and dispatch workflows in one full-stack application. I built vehicle and driver records, maintenance, inspections, fuel and expense tracking, document workflows, mapping integrations, and a customer portal. The architecture uses PostgreSQL/Supabase and role-scoped data access, with automated Playwright and Vitest checks. I am also evaluating self-hosted routing and route optimization in a separate development lab; that work is not represented as a production feature.",
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase/PostgreSQL",
      "Mapbox",
      "RLS",
      "Playwright",
      "Vitest"
    ],
    "thumbnail": "/projects/fleiko.jpg"
  },
  {
    "slug": "kocre-it",
    "name": "Kocre IT",
    "live": "https://kocreit.com",
    "github": "https://github.com/kkoly10/IT-Support-E-commerce",
    "title": "AI-Assisted IT Support & Remote Operations",
    "description": "Developing an IT support platform and remote automation foundation that connects ticket workflows with AI-assisted diagnosis, authorized device actions, verification, and escalation.",
    "longDescription": "Kocre IT is an independent IT support platform under active development. The engineering work explores how a support request can become a traceable diagnostic and remediation workflow. The related Personal Commands project provides owner-authorized Mac and Windows tooling for remote operations, with explicit device selection, permissions, command execution, auditability, and outcome verification. I am testing AI-assisted troubleshooting and controlled tool execution before commercial rollout; customer adoption and production resolution-time improvements have not yet been established.",
    "stack": [
      "Next.js",
      "TypeScript",
      "REST APIs",
      "LLM Tool Calling",
      "Remote Automation",
      "Testing",
      "Human Supervision"
    ],
    "thumbnail": "/projects/kocreit.jpg"
  },
  {
    slug: "korent",
    name: "Korent",
    live: "https://korent.app",
    github: "https://github.com/kkoly10/rental-software",
    title: "Multi-Tenant Event Rental SaaS",
    description:
      "Built and hardened a multi-tenant rental platform spanning storefront checkout, inventory and availability, deposits/payments, customer and order workflows, PDF documents, delivery routing, and role-based dashboards.",
    longDescription:
      "Korent is a multi-tenant event-rental operations platform. I built and hardened workflows across storefront checkout, inventory and real-time availability, deposits and payments, customer and order management, PDF documents, delivery routing, reminders, and role-based dashboards. During pre-beta hardening, I found and fixed a cross-tenant catalog isolation defect and a Stripe webhook race condition, then validated the affected workflows with automated and manual regression testing.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase/PostgreSQL",
      "Stripe",
      "Zod",
      "jsPDF",
      "Playwright",
      "Leaflet",
    ],
    thumbnail: "/projects/korent.jpg",
  },
  {
    slug: "couranr-market",
    name: "Couranr Market",
    live: "https://www.couranrmarket.com",
    github: "https://github.com/kkoly10/Couranr-market",
    title: "Ecommerce & Local Delivery Platform",
    description:
      "Built shopper, storefront, admin, delivery, and API surfaces for a direct-to-consumer commerce/local-delivery system, including checkout/payment flows, address and routing integrations, and automated test gates.",
    longDescription:
      "Couranr Market is a direct-to-consumer ecommerce and local-delivery platform. I built shopper, storefront, admin, delivery, and API surfaces, including checkout/payment flows, address and routing integrations, authentication and role-scoped data access, pricing controls, and automated test gates. AI-assisted shopping workflows are separated from authoritative money, inventory, tax, delivery-eligibility, and order-finalization logic, which remains deterministic on the server.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase/PostgreSQL",
      "Stripe",
      "Anthropic",
      "Resend",
      "Zod",
    ],
    thumbnail: "/projects/couranr-market.jpg",
  },
  {
    slug: "couranr-os",
    name: "Couranr OS",
    live: "https://www.couranr.com",
    github: "https://github.com/kkoly10/couranr-os",
    title: "Delivery Operations Platform",
    description:
      "Built multi-role delivery workflows covering request intake, immutable quote versions, payment obligations, service plans, dispatch, driver execution, tracking/proof, returns/refunds, and operations review.",
    longDescription:
      "Couranr OS is a delivery-operations platform for managing the workflow from request intake through fulfillment and review. I built multi-role flows for immutable quote versions, payment obligations, service plans, dispatch, driver execution, tracking and proof, returns/refunds, and operational review. The platform uses role-scoped data access, Supabase Row-Level Security, server-authoritative pricing, idempotency controls, migration safety, and release/test gates.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase/PostgreSQL",
      "Stripe",
      "Resend",
      "Anthropic",
      "Release/Test Gates",
    ],
    thumbnail: "/projects/couranr-os.jpg",
  },
  {
    slug: "crecy-os",
    name: "Crecy OS",
    live: "https://crecyos.com",
    github: "https://github.com/kkoly10/Property-management-",
    title: "Property Management Operating System",
    description:
      "Built a multi-role property-management platform for operators, residents, owners, and invited vendors, with portfolio/import workflows, leases, rent generation, payments, reconciliation, maintenance, and operational controls.",
    longDescription:
      "Crecy OS is a property-management operating system for operators, residents, owners, and invited vendors. I built the platform around secure multi-role access, portfolio/import workflows, document ingestion, lease activation, recurring rent generation, payment allocation, Stripe-connected payments and refunds, reconciliation, resident balances and payment history, maintenance intake, vendor workflows, audit/outbox traces, and scheduled operational workers. The system uses Supabase/PostgreSQL with strong tenant and property isolation, server-side payment controls, idempotent webhook handling, migration safety, and automated verification across application and database behavior.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase/PostgreSQL",
      "Stripe",
      "RLS",
      "Payments/Reconciliation",
      "Automated Testing",
    ],
    thumbnail: "/projects/crecyos.jpg",
  },
];

export type AdditionalProject = {
  name: string;
  live?: string;
  github: string;
  description: string;
};

export const additionalProjects: AdditionalProject[] = [
  {
    name: "Proveo",
    live: "https://proveohq.com",
    github: "https://github.com/kkoly10/proveo",
    description: "AI-integrated service-business SaaS with booking and customer workflows.",
  },
  {
    name: "TankSight",
    github: "https://github.com/kkoly10/tanksight-prototype",
    description: "Inspection reporting and client portal prototype with interactive heatmaps, historical trends, filterable APIs, MongoDB aggregation, PDF exports, and domain tests.",
  },
  {
    name: "Personal Commands",
    github: "https://github.com/kkoly10/personal-commands",
    description: "Owner-operated Mac and Windows remote automation platform under development, with device-scoped execution, permissions, audit records, and verification.",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const whatIBuild = [
  {
    title: "Business Systems & Automation",
    description: "Application support, requirements discovery, API integrations, workflow prototypes, documentation, and operational improvements.",
  },
  {
    title: "SaaS & Operations Platforms",
    description:
      "Multi-role products with auth, permissions, billing, dashboards, and operational workflows.",
  },
  {
    title: "Ecommerce & Checkout",
    description:
      "Storefront, pricing, inventory, payments, order finalization, and customer-facing flows.",
  },
  {
    title: "Delivery Operations",
    description:
      "Request intake, quoting, dispatch, driver execution, proof, tracking, and review workflows.",
  },
  {
    title: "Data & Reporting Portals",
    description:
      "Role-scoped dashboards that turn structured data into trends, visualizations, APIs, and PDFs.",
  },
  {
    title: "AI-Assisted Workflows",
    description:
      "Anthropic/OpenAI integrations with guardrails, human review, and deterministic business logic where correctness matters.",
  },
  {
    title: "Quality & Production Hardening",
    description:
      "Regression testing, test gates, monitoring, root-cause analysis, security review, and production debugging.",
  },
];

export const techStack = [
  {
    group: "IT Systems & Application Support",
    items: ["Microsoft 365", "Entra ID", "Intune", "SharePoint", "Apple Business Manager", "Raken", "Tenna", "Bluebeam", "SSO", "MDM"],
  },
  {
    group: "Frontend & Application",
    items: ["Next.js", "React", "TypeScript", "JavaScript", "Responsive UI"],
  },
  {
    group: "Backend, Data & Auth",
    items: ["Supabase", "PostgreSQL", "MongoDB", "REST/JSON APIs", "RLS", "Auth/Roles"],
  },
  {
    group: "Quality & Delivery",
    items: ["Playwright", "Vitest", "Zod", "Sentry", "GitHub", "Vercel CI/CD"],
  },
  {
    group: "Payments & Integrations",
    items: ["Stripe", "Resend", "Google APIs", "Mapbox APIs"],
  },
  {
    group: "AI & Developer Tooling",
    items: ["Anthropic/OpenAI APIs", "Claude Code", "OpenAI Codex", "Prompt Guardrails"],
  },
];

export const experience = [
  {
    title: "IT Operations Administrator",
    company: "B&S Site Development",
    location: "Manassas, VA",
    period: "Nov 2026 – Present",
    description: "Support technology for construction office and field teams, combining application administration, end-user support, device operations, and workflow improvement.",
    highlights: [
      "Support Microsoft 365, Entra ID, Intune, employee onboarding/offboarding, SSO, and Raken, Tenna and Bluebeam account and licensing workflows.",
      "Troubleshoot laptops and mobile devices, coordinate support escalations, and manage device lifecycle activities, including Apple enrollment and recovery.",
      "Build SharePoint resources and support procedures; prototype payroll reconciliation and assess integration across field timekeeping, job costing, and payroll systems."
    ],
  },
  {
    title: "Independent Full-Stack Software Engineer / Product Developer",
    company: "CrecyStudio",
    location: "Virginia · Remote",
    period: "2024 – Present",
    description: "Translate operational problems into full-stack applications, from requirements discovery and data modeling through development, security review, testing, and deployment.",
    highlights: [
      "Design role-scoped workflows, data models, REST APIs, payment integrations, and business controls.",
      "Build with Next.js, TypeScript, PostgreSQL/Supabase, and AI integrations; use Claude Code and OpenAI Codex alongside regression testing and release review."
    ],
  },
];

export const earlierExperience = [
  { title: "Laboratory Technician – HPLC / UV-Vis Specialist", company: "Elutia", period: "Nov 2025 – May 2026", description: "Regulated medical-device R&D, controlled documentation, analytical troubleshooting, and data integrity." },
  { title: "QC Analytical Lab Technician II", company: "Vandstrom", period: "Jul 2022 – Nov 2025", description: "Analytical testing, trending, reporting, and quality-focused troubleshooting." },
  { title: "Laboratory Technician I", company: "Thermo Fisher Scientific", period: "Feb 2020 – Jul 2022", description: "Specimen tracking, inventory, controlled storage, and SOP-driven documentation." },
];

export const education = [
  "Bachelor of Science, Biology — University of Maryland",
  "Associate's Degree, General Studies — Baltimore City Community College",
  "CompTIA A+ Training — Completed",
  "Languages: English and French",
];
