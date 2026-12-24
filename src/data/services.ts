import { Bot, Building2, Code2, Database, Smartphone, Workflow } from "lucide-react";
import type { Service } from "@/types";

/**
 * Services shown on the home page and the /services page.
 * Add a new service by appending an entry here; no component changes are needed.
 */
export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web development",
    shortTitle: "Web apps",
    summary:
      "Web applications and company platforms built to stay fast and maintainable as they grow.",
    description:
      "We build web applications end to end: interface, API, database and deployment. Our default is server-rendered React with TypeScript throughout, which keeps pages fast for users and keeps the codebase readable for whoever maintains it next.",
    pageTitle: "Web Application Development Services",
    pageDescription:
      "Custom web applications built end to end by PeepalX: interface, API, database and deployment, in React, Next.js and TypeScript.",
    audience:
      "Companies that need a customer-facing site, an internal dashboard or a platform that has outgrown a template or a spreadsheet.",
    relatedProjects: [],
    capabilities: [
      "Web applications and dashboards",
      "REST APIs and backend services",
      "Database design and integration",
      "Authentication and access control",
      "Cloud deployment and CI",
      "Performance and Core Web Vitals work",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    icon: Code2,
  },
  {
    slug: "mobile-development",
    title: "Mobile development",
    shortTitle: "Mobile apps",
    summary:
      "Native Android and iOS applications, with the backend and integrations they depend on.",
    description:
      "We build mobile applications on the platforms your users are on: native Kotlin for Android, Swift and SwiftUI for iOS, and the API layer behind them. That includes the parts teams usually underestimate: authentication, payments, notifications and store submission.",
    pageTitle: "Native Android and iOS App Development",
    pageDescription:
      "Native Android (Kotlin) and iOS (Swift) apps from PeepalX, with the API, payments, notifications and store submission handled.",
    audience:
      "Businesses that need an app on Android, iOS or both, and a backend to support it.",
    relatedProjects: [],
    capabilities: [
      "Native Android applications (Kotlin)",
      "Native iOS applications (Swift, SwiftUI)",
      "API and backend integration",
      "Authentication and secure storage",
      "Push notifications and payments",
      "App Store and Play Store deployment",
    ],
    technologies: ["Kotlin", "Swift", "SwiftUI", "Firebase", "REST APIs"],
    icon: Smartphone,
  },
  {
    slug: "ai-systems",
    title: "AI systems",
    shortTitle: "AI systems",
    summary:
      "AI agents, retrieval systems and assistants wired into the software a business already runs.",
    description:
      "Most useful AI work is integration work. We build agents, retrieval pipelines and assistants that read your real documents and act on your real systems, with the retrieval quality, evaluation and guardrails that decide whether the result can be trusted.",
    pageTitle: "AI Agents and RAG Systems Development",
    pageDescription:
      "PeepalX builds AI agents, retrieval (RAG) systems and assistants that work with your documents and systems, with evaluation and guardrails.",
    audience:
      "Teams whose documents, tickets or knowledge are scattered across systems and who want an assistant or agent that handles them reliably.",
    relatedProjects: ["codebeamer-docs-ai-dataset"],
    capabilities: [
      "AI agents and multi-step workflows",
      "RAG and document retrieval systems",
      "LLM API integration",
      "Intelligent document processing",
      "AI features inside existing products",
      "Internal AI tools for operations teams",
    ],
    technologies: ["Python", "LLM APIs", "RAG", "Vector databases", "Node.js"],
    icon: Bot,
  },
  {
    slug: "automation-integrations",
    title: "Automation & integrations",
    shortTitle: "Automation",
    summary:
      "Connecting the systems a business runs on so work stops moving between them by hand.",
    description:
      "We connect the tools you already pay for. Orders, leads, invoices and support tickets move between systems on their own, with retries and alerting so a failed sync is something you are told about rather than something you discover a week later.",
    pageTitle: "Business Automation and System Integration",
    pageDescription:
      "Connect your CRM, billing and support tools so orders, leads and invoices move on their own, with retries and alerts when a sync fails.",
    audience:
      "Teams whose staff copy data between tools by hand, or whose existing integrations break without anyone noticing.",
    relatedProjects: [
      "real-estate-lead-management-crm",
      "zoho-travel-booking-crm",
      "zoho-spinning-mill-order-to-dispatch",
    ],
    capabilities: [
      "Third-party and CRM integrations",
      "Webhook and event pipelines",
      "Scheduled and triggered automation",
      "Data synchronisation between systems",
      "Notification and alerting workflows",
      "Internal tooling for operations",
    ],
    technologies: ["Node.js", "Python", "Webhooks", "REST APIs", "Queues"],
    icon: Workflow,
  },
  {
    slug: "data-scripting",
    title: "Data & scripting",
    shortTitle: "Data tooling",
    summary:
      "Python tooling that turns manual, repeated data work into something that runs on a schedule.",
    description:
      "Reporting that costs a person two days a month is usually a script. We build data collection, transformation and reporting tooling in Python, including public-source data collection carried out within the terms of the source.",
    pageTitle: "Python Data Scripting and Reporting Automation",
    pageDescription:
      "Python tooling that replaces manual data work: extraction, transformation and scheduled reporting, built by PeepalX within each source's terms.",
    audience:
      "Teams where someone spends days each month collecting, cleaning or reporting data by hand.",
    relatedProjects: ["codebeamer-docs-ai-dataset"],
    capabilities: [
      "Python scripting and data processing",
      "Data extraction and transformation",
      "Permitted, terms-compliant data collection",
      "Reporting and export automation",
      "Scheduled jobs and pipelines",
      "Internal tools and admin utilities",
    ],
    technologies: ["Python", "Pandas", "PostgreSQL", "Cron", "REST APIs"],
    icon: Database,
  },
  {
    slug: "zoho-solutions",
    title: "Zoho solutions",
    shortTitle: "Zoho systems",
    summary:
      "Custom Zoho builds and integrations for teams running their business on the platform.",
    description:
      "For teams already on Zoho, we handle the work the platform does not cover out of the box: CRM customisation, Creator applications, Flow automation, and integrations between Zoho and the rest of your stack.",
    pageTitle: "Zoho CRM, Creator and Flow Development",
    pageDescription:
      "Custom Zoho CRM, Creator and Flow builds and integrations from PeepalX, for teams that need more than the platform does out of the box.",
    audience:
      "Businesses already running on Zoho, or about to move onto it, whose process does not fit the standard setup.",
    relatedProjects: [
      "real-estate-lead-management-crm",
      "zoho-travel-booking-crm",
      "zoho-spinning-mill-order-to-dispatch",
      "zoho-portfolio-accounting-system",
    ],
    capabilities: [
      "Zoho CRM customisation",
      "Zoho Creator applications",
      "Zoho Flow automation",
      "Zoho Books integration",
      "Zoho to third-party integrations",
      "Migration and data cleanup",
    ],
    technologies: ["Zoho CRM", "Zoho Creator", "Zoho Flow", "Deluge", "REST APIs"],
    icon: Building2,
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
