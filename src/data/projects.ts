import type { Project } from "@/types";

/**
 * Delivered client projects, in the order they are featured (usually newest
 * first). The first three appear on the home page; all of them appear on
 * /work, each with a page at /work/<slug>.
 *
 * Rules for adding a project:
 *  - Only real, delivered work. Name a client only with their permission;
 *    otherwise describe them (e.g. "Portfolio Management Services firm, India").
 *  - Never invent figures, outcomes or quotes. Planned work is marked
 *    `status: "next-phase"` and labelled as such on the page.
 *  - Screenshots go in `public/projects/<slug>/`, with their real pixel size in
 *    `width`/`height` (the content tests check they match the file). If a
 *    screenshot uses sample data, say so in its caption.
 */

const codebeamerImages = "/projects/codebeamer-docs-ai-dataset";
const realEstateImages = "/projects/real-estate-lead-management-crm";
const travelImages = "/projects/zoho-travel-booking-crm";
const paintImages = "/projects/paint-erp-warehouse-management-system";
const commissionImages = "/projects/zoho-commission-management-system";
const restaurantImages = "/projects/restaurant-inventory-pos-system";
const operationsImages = "/projects/zoho-creator-operations-compliance-platform";
const leadImages = "/projects/leadpilot-ai-lead-generation";
const pulseImages = "/projects/clientpulse-automated-client-updates";
const millImages = "/projects/zoho-spinning-mill-order-to-dispatch";
const pmsImages = "/projects/zoho-portfolio-accounting-system";

/** Appended to captions of screens that show demo figures, not a client's. */
const SAMPLE_DATA = "Shown with sample data.";

export const projects: Project[] = [
  {
    slug: "codebeamer-docs-ai-dataset",
    title: "Codebeamer Documentation Scraping for AI-Ready Data",
    category: "Data engineering / AI",
    description:
      "We turned PTC's Codebeamer Developer Guide into a clean, structured JSON dataset, chunked and ready for AI and LLM applications.",
    technologies: ["Python", "Selenium", "Playwright", "JSON"],
    // Our own diagram, not the source page: the documentation belongs to PTC,
    // so it appears only inside the case study, captioned as the source.
    image: `${codebeamerImages}/cover.svg`,
    imageAlt:
      "Diagram of a documentation web page passing through extract, clean and chunk steps into a JSON dataset of structured chunks",
    imageWidth: 1600,
    imageHeight: 840,
    // Share cards need a raster image, so the same diagram is also a PNG.
    socialImage: {
      src: `${codebeamerImages}/cover.png`,
      alt: "Diagram of a documentation web page passing through extract, clean and chunk steps into a JSON dataset of structured chunks",
      width: 1200,
      height: 630,
    },
    year: "2025",
    client: "Software company",
    role: "Data engineering",
    updatedAt: "2026-09-15",
    caseStudy: {
      context:
        "The client wanted the content of PTC's Codebeamer Developer Guide as structured data it could use in AI and LLM-based applications.",
      problem:
        "Documentation web pages mix content with navigation and layout, while AI tools need that content clean, structured and in its original hierarchy.",
      goal: "An automated process that turns the guide into clean, structured, AI-ready JSON.",
      solution:
        "We built a Python scraping workflow with Selenium and Playwright. It reads the Developer Guide's pages, extracts headings, paragraphs, lists, images and links while keeping the document's hierarchy, cleans and organises the content, splits it into chunks suited to AI processing, and writes the result as a structured JSON dataset.",

      stages: [
        {
          title: "Source documentation",
          summary:
            "The Codebeamer Developer Guide is read page by page through browser automation.",
          capabilities: [
            {
              title: "Automated page collection",
              description:
                "Python scripts use Selenium and Playwright to open the Developer Guide's pages in a browser and read their content.",
            },
          ],
          images: [
            {
              src: `${codebeamerImages}/codebeamer-developer-guide.jpg`,
              alt: "Codebeamer Developer Guide page in PTC's help center, with the guide's table of contents and a diagram of the Codebeamer application architecture",
              width: 1600,
              height: 738,
              caption:
                "The source documentation: the Codebeamer Developer Guide in PTC's help center.",
            },
          ],
        },
        {
          title: "Extraction",
          summary:
            "Everything useful on a page is pulled out, in the order and hierarchy it appears.",
          capabilities: [
            {
              title: "Content extraction",
              description:
                "Headings, paragraphs, lists, images, links and other relevant HTML content are extracted from each page.",
            },
            {
              title: "Structure preserved",
              description:
                "The document's structure and heading hierarchy are preserved during extraction.",
            },
          ],
        },
        {
          title: "Cleaning and chunking",
          summary:
            "The raw content is cleaned, organised and split into pieces an AI model can work with.",
          capabilities: [
            {
              title: "Cleaning and organising",
              description:
                "Scraped content is cleaned and organised into structured data.",
            },
            {
              title: "AI-ready chunks",
              description:
                "The documentation is split into meaningful chunks optimised for AI and LLM processing.",
            },
          ],
        },
        {
          title: "JSON dataset",
          summary:
            "The result is a structured JSON dataset, ready for further ingestion and analysis.",
          capabilities: [
            {
              title: "Structured JSON output",
              description:
                "A structured JSON dataset is generated from the cleaned, chunked content.",
            },
            {
              title: "Automated end to end",
              description:
                "The extraction and transformation process is automated using Python.",
            },
          ],
        },
      ],

      stack: [
        {
          name: "Python",
          purpose: "The extraction, cleaning, chunking and JSON generation scripts.",
        },
        {
          name: "Selenium",
          purpose: "Browser automation for loading and reading documentation pages.",
        },
        {
          name: "Playwright",
          purpose: "Browser automation for loading and reading documentation pages.",
        },
        { name: "JSON", purpose: "Format of the structured output dataset." },
      ],

      challenges: [
        "Keeping the documentation's heading hierarchy intact while extracting content",
        "Separating useful content from page navigation and layout",
        "Splitting long documentation into chunks that still make sense on their own",
      ],

      results: [
        "The Codebeamer Developer Guide available as a structured JSON dataset",
        "Content chunked and ready for AI and LLM-based applications",
        "Extraction and transformation automated in Python",
      ],
    },
  },
  {
    slug: "real-estate-lead-management-crm",
    title: "Zoho CRM Lead Management for a Real Estate Sales Company",
    category: "Real estate / Zoho",
    description:
      "We automated a real estate sales company's lead journey in Zoho CRM, from multi-channel capture and fair assignment to deals, commissions and reporting.",
    technologies: ["Zoho CRM", "WhatsApp", "Meta Ads", "Google Ads"],
    // Screens come from the client's live CRM. The browser bar (with the org
    // ID) is cropped off, and real people's and developers' names are covered
    // with solid blocks. The cover shows only test records.
    image: `${realEstateImages}/leads-view.jpg`,
    imageAlt:
      "Lead management screen in Zoho CRM with search and status filters, quick filters such as call back and meeting scheduled, and lead cards showing campaign, owner, status and sub-status",
    imageWidth: 1600,
    imageHeight: 736,
    imageCaption: `Lead management view with status filters and lead cards. ${SAMPLE_DATA}`,
    year: "2025",
    client: "Real estate sales company, UAE",
    role: "Zoho implementation",
    updatedAt: "2026-09-15",
    caseStudy: {
      context:
        "The company's leads came from ads, its website, property events, cold calls and channel partners, and each one had to reach the right sales agent quickly.",
      problem:
        "Handling leads by hand meant manual data entry and the risk of missed or unattended leads, and commissions and incentives were worked out manually, which invited errors.",
      goal: "Connect the complete business process in a single workflow, from lead generation through verification, assignment, follow-up, deals, finance and commissions to reporting.",
      solution:
        "We built the sales operation on Zoho CRM. Leads from every channel land in one CRM, linked to their campaign or source. They are assigned to agents automatically, must be accepted or acted on within a set time, and are reassigned when no one acts. Qualified leads become deals, and closed deals flow into finance, commission and incentive tracking, with WhatsApp notifications, role-based access and dashboards throughout.",

      stages: [
        {
          title: "Lead sources and campaigns",
          summary:
            "Leads from every channel land in one CRM, tied to the campaign, event, caller or partner that produced them.",
          capabilities: [
            {
              title: "Centralized lead management",
              description:
                "Every lead is captured in one CRM and tracked from the moment it enters the system until conversion.",
            },
            {
              title: "Multi-channel lead capture",
              description:
                "Leads from Meta, Instagram, Google Ads, website forms, events, cold calls and channel partners are collected automatically, so no lead is missed.",
            },
            {
              title: "Ad platform integration",
              description:
                "Meta and Google Ads leads come into the CRM automatically and are linked to the right campaign for performance tracking.",
            },
            {
              title: "Website integration",
              description:
                "Website enquiries become CRM leads automatically, with their campaign, project and customer details.",
            },
            {
              title: "Campaigns and sub-campaigns",
              description:
                "Marketing activity is organised into campaigns and sub-campaigns, with leads, agents, performance and conversions tracked separately for each.",
            },
            {
              title: "Event leads",
              description:
                "Leads from exhibitions, property events and other offline activity have their own rules for assignment, availability and follow-up.",
            },
            {
              title: "Cold calls",
              description:
                "Leads from outbound calling are managed separately from digital leads, with their own assignment, follow-up and progress tracking.",
            },
            {
              title: "Channel partners",
              description:
                "Partners are managed from registration and approval to lead submission, each with a profile, lead history, performance data and documents.",
            },
            {
              title: "Partner lead tracking",
              description:
                "Every lead records the partner that sent it, and its journey is followed through qualification, conversion and deal closure.",
            },
          ],
          images: [
            {
              src: `${realEstateImages}/event-management.jpg`,
              alt: "Event management screen in Zoho CRM listing events with status, start and end dates, location, developer and project, each with a view details button",
              width: 1600,
              height: 708,
              caption:
                "Events with their status, dates and locations. Includes test events; one event's name, dates and location are hidden.",
            },
          ],
        },
        {
          title: "Verification and assignment",
          summary:
            "New leads are verified and shared out among agents automatically, and no lead is left waiting.",
          capabilities: [
            {
              title: "Automated lead assignment",
              description:
                "New leads are distributed among sales agents by configurable round-robin and assignment rules, so they are shared fairly and quickly.",
            },
            {
              title: "Lead verification and SLAs",
              description:
                "Agents must accept or act on each new lead within a set time, and the system tracks response times.",
            },
            {
              title: "Automatic reassignment",
              description:
                "If an agent does not respond, rejects a lead or skips the required process, the lead can be reassigned to another available agent automatically.",
            },
            {
              title: "Telecaller verification",
              description:
                "Unverified, abandoned, spam or unreachable leads go to telecallers, who record the outcome and return valid leads to the sales process.",
            },
            {
              title: "Real-time notifications",
              description:
                "Users are notified of new assignments, missed SLAs, reassignments, new tasks, approval requests and deal updates.",
            },
            {
              title: "CRM-to-CRM sync",
              description:
                "Lead, assignment, status and activity information is kept consistent between Zoho CRM and external CRMs such as Prosper CRM.",
            },
          ],
          images: [
            {
              src: `${realEstateImages}/fresh-leads.jpg`,
              alt: "Fresh leads screen listing new leads with status, agent, campaign and the time until which each lead is valid, with lead names, email addresses and campaign names covered",
              width: 1600,
              height: 736,
              caption:
                "Fresh leads, each with the time it is valid until. Lead names, email addresses and campaign names are hidden.",
            },
            {
              src: `${realEstateImages}/agent-lead-assignment-report.jpg`,
              alt: "Agents lead assigned report counting, for each agent and campaign, leads accepted, assigned by automation and missed, with agent and campaign names covered",
              width: 1600,
              height: 736,
              caption:
                "Leads accepted, assigned by automation and missed, by agent and campaign. Agent and campaign names are hidden.",
            },
          ],
        },
        {
          title: "Follow-up and deals",
          summary:
            "Agents work their leads through calls, meetings and site visits, and qualified leads become deals.",
          capabilities: [
            {
              title: "Tasks and follow-ups",
              description:
                "Calls, meetings, callbacks, site visits and other follow-ups are created and managed in the CRM, with automated reminders.",
            },
            {
              title: "WhatsApp automation",
              description:
                "WhatsApp is connected to the CRM to send automated messages to customers, agents and others about assignments, follow-ups, reminders and updates.",
            },
            {
              title: "Sales and deal management",
              description:
                "Qualified leads become contacts and deals with their full interaction history, and teams track deal stages, follow-ups, documents and closure.",
            },
          ],
          images: [
            {
              src: `${realEstateImages}/leads-view.jpg`,
              alt: "Lead management screen in Zoho CRM with search and status filters, quick filters such as call back and meeting scheduled, and lead cards showing campaign, owner, status and sub-status",
              width: 1600,
              height: 736,
              caption: `Lead cards with status and sub-status, and quick filters for follow-up stages. ${SAMPLE_DATA}`,
            },
          ],
        },
        {
          title: "Finance and commissions",
          summary:
            "Closed deals carry their payments and commissions, and incentives are calculated by rule.",
          capabilities: [
            {
              title: "Finance and commission tracking",
              description:
                "Payments, commissions, approvals and pending amounts are tracked against each closed deal.",
            },
            {
              title: "Automated incentive calculation",
              description:
                "Commissions and incentives are calculated from configurable rules such as fixed percentages, slabs or performance tiers, reducing manual calculation and errors.",
            },
          ],
        },
        {
          title: "Reporting and control",
          summary:
            "Managers see performance and spend by campaign, channel and team, while access rules and an audit trail apply at every stage.",
          capabilities: [
            {
              title: "Performance analytics",
              description:
                "Dashboards and reports cover lead volume, conversion rates, agent and campaign performance, response times, revenue and overall sales.",
            },
            {
              title: "Cost per lead",
              description:
                "Advertising spend is tracked against leads generated to show cost per lead by campaign, channel, team and source.",
            },
            {
              title: "Role-based access",
              description:
                "Administrators, managers, sales agents, telecallers, receptionists and channel partners each get only the information and functions their role needs.",
            },
            {
              title: "Audit trail",
              description:
                "Important actions are recorded, so managers can see who changed a lead, when, and what they did.",
            },
          ],
        },
      ],

      stack: [
        {
          name: "Zoho CRM",
          purpose:
            "The central system: leads, campaigns, assignment and SLA rules, deals, finance, commissions, dashboards and audit history.",
        },
        {
          name: "WhatsApp",
          purpose:
            "Automated notifications and messages to customers, agents and other stakeholders.",
        },
        {
          name: "Meta and Google Ads",
          purpose:
            "Advertising leads brought into the CRM automatically and linked to their campaigns.",
        },
        {
          name: "Company website",
          purpose:
            "Enquiries turned into CRM leads with campaign, project and customer details.",
        },
        {
          name: "Prosper CRM",
          purpose:
            "External CRM kept in sync with Zoho CRM for leads, assignments, statuses and activity.",
        },
      ],

      challenges: [
        "Sharing leads fairly and quickly across agents, with separate rules for events",
        "Making sure no lead is left unattended, and reassigning it when an agent does not act in time",
        "Following each channel partner's leads all the way to deal closure",
        "Keeping Zoho CRM and Prosper CRM consistent for leads, assignments, statuses and activity",
        "Calculating commissions and incentives from percentages, slabs and performance tiers without manual errors",
      ],

      results: [
        "Every lead tracked from the moment it enters the system until conversion",
        "Leads shared out fairly and quickly, and reassigned automatically when agents do not respond",
        "Less manual data entry, with leads from every channel captured automatically",
        "Commissions and incentives calculated by rule instead of by hand",
        "Cost per lead and performance visible by campaign, channel, team and source",
        "One connected workflow from lead generation to deals, finance, commissions and reporting",
      ],
    },
  },
  {
    slug: "zoho-travel-booking-crm",
    title: "Zoho CRM Booking System for a Travel Company",
    category: "Travel / Zoho",
    description:
      "We built a travel company's booking system on Zoho CRM, from first inquiry to quotation, payment and final itinerary, with customer emails automated.",
    technologies: ["Zoho CRM", "Zoho Writer", "Zoho Books", "Zoho Analytics"],
    image: `${travelImages}/deals-pipeline.png`,
    imageAlt:
      "Deals board with columns for new inquiry, quotation sent, awaiting acceptance, confirmed, and paid with itinerary sent, each holding package cards tagged by service",
    imageWidth: 3200,
    imageHeight: 1800,
    imageCaption: `Illustration of the deal pipeline, from new inquiry to itinerary sent. ${SAMPLE_DATA}`,
    // The cover shows figures, so social cards use an image without them.
    socialImage: {
      src: `${travelImages}/customer-journey.png`,
      alt: "Customer journey in six steps, inquiry, lead, deal, quotation, confirm and pay, and support and repeat, with reporting across every stage",
      width: 3200,
      height: 1800,
    },
    year: "2025",
    client: "Travel and tourism booking business",
    role: "Zoho implementation",
    updatedAt: "2026-12-30",
    caseStudy: {
      context:
        "The business handled inquiries from several channels, and prepared quotations and followed up with customers by hand.",
      problem:
        "Quotations took hours to put together, follow-ups could be missed, and management had no real-time view of leads, sales or agent workload.",
      goal: "One platform that carries every customer from first inquiry to final trip confirmation.",
      solution:
        "We implemented Zoho CRM as the central system. Every lead channel feeds into it, the deal pipeline routes each part of a trip to the right agent, quotations are generated in one click through Zoho Writer and reviewed by an agent, and every customer email is sent automatically. Zoho Books, Desk, Analytics and other Zoho apps handle payments, support and reporting around it.",

      stages: [
        {
          title: "Inquiries and leads",
          summary:
            "Every inquiry, from any channel, becomes a CRM lead that records what the customer wants.",
          capabilities: [
            {
              title: "Every channel into CRM",
              description:
                "Website live chat through Zoho SalesIQ, WhatsApp, email and phone inquiries are captured in Zoho CRM automatically, without manual entry.",
            },
            {
              title: "WhatsApp and external channels",
              description:
                "Zoho Flow connects WhatsApp and other external channels to CRM, keeping every conversation and lead in sync.",
            },
            {
              title: "Website forms",
              description:
                "Zoho Forms inquiry and special-request forms on the website feed straight into CRM as new leads.",
            },
            {
              title: "What the customer wants",
              description:
                "At first contact, each lead records whether the customer wants a full package or individual services such as tickets, a hotel stay or sightseeing.",
            },
            {
              title: "Instant alerts",
              description:
                "Zoho Cliq notifies the sales team as soon as a high-value lead or urgent booking request comes in.",
            },
            {
              title: "Welcome email",
              description:
                "A welcome email goes out automatically when a customer signs up.",
            },
          ],
          images: [
            {
              src: `${travelImages}/customer-journey.png`,
              alt: "Customer journey in six steps, inquiry, lead, deal, quotation, confirm and pay, and support and repeat, with reporting across every stage",
              width: 3200,
              height: 1800,
              caption:
                "Illustration of the whole journey: which Zoho app does what at each stage.",
            },
          ],
        },
        {
          title: "Deals and agents",
          summary:
            "Each part of a customer's trip goes to the agent who handles that service, with the customer's history to hand.",
          capabilities: [
            {
              title: "Routing by service",
              description:
                "A structured deal pipeline automatically routes each requirement — hotel, flights, itinerary or sightseeing — to the right agent for that service.",
            },
            {
              title: "Customer history",
              description:
                "Customer and account records keep a full history of each traveller's past inquiries, bookings and preferences.",
            },
          ],
          images: [
            {
              src: `${travelImages}/deals-pipeline.png`,
              alt: "Deals board with columns for new inquiry, quotation sent, awaiting acceptance, confirmed, and paid with itinerary sent, each holding package cards tagged by service",
              width: 3200,
              height: 1800,
              caption: `Illustration of the deal pipeline, with the services each customer needs. ${SAMPLE_DATA}`,
            },
          ],
        },
        {
          title: "Quotations",
          summary:
            "Branded quotations are generated from the deal in one click and checked by an agent before they go out.",
          flow: ["Generate quotation", "Agent review", "Email with PDF"],
          capabilities: [
            {
              title: "One-click quotation",
              description:
                "A Generate Quotation action pulls hotel, flight and sightseeing details from the deal into a ready-to-send quotation PDF.",
            },
            {
              title: "Branded templates",
              description:
                "Zoho Writer merge templates connected to CRM produce professional, branded travel quotations.",
            },
            {
              title: "Agent review",
              description:
                "Agents finalise each quotation before it is sent, so quality control stays in place without anyone building documents by hand.",
            },
            {
              title: "Quotation email",
              description:
                "The quotation is emailed to the customer automatically with the PDF attached.",
            },
          ],
          images: [
            {
              src: `${travelImages}/deal-quotation.png`,
              alt: "Deal page for a family package with a stage bar, deal information, hotel, flight, itinerary and sightseeing status, a timeline, and an itemised quotation awaiting agent review",
              width: 3200,
              height: 1800,
              caption: `Illustration of a deal with its quotation ready for the agent to review. ${SAMPLE_DATA}`,
            },
          ],
        },
        {
          title: "Confirmation and payment",
          summary:
            "A confirmed package is accepted, booked and paid for, and the customer receives the final itinerary.",
          flow: ["Package confirmation", "Payment", "Final itinerary"],
          capabilities: [
            {
              title: "Digital acceptance",
              description:
                "Zoho Sign collects digital confirmation and acceptance on select high-value packages, reducing back-and-forth before final booking.",
            },
            {
              title: "Package confirmation email",
              description:
                "A confirmation email is sent automatically when the customer confirms a package.",
            },
            {
              title: "Operation status tracking",
              description:
                "Status tracking on every deal shows in real time whether the hotel is booked, tickets are confirmed and sightseeing is arranged.",
            },
            {
              title: "Invoicing and payments",
              description:
                "Zoho Books handles invoicing, payment tracking and account management once a customer confirms and pays for a package.",
            },
            {
              title: "Final itinerary email",
              description:
                "The final itinerary is emailed automatically after checkout and payment.",
            },
            {
              title: "Consistent, branded emails",
              description:
                "CRM email templates and workflow rules keep every automated message consistent and branded, with no manual follow-up.",
            },
          ],
        },
        {
          title: "Support and repeat business",
          summary:
            "After booking, customer support runs separately from sales, and past customers hear about new offers.",
          capabilities: [
            {
              title: "Post-booking support",
              description:
                "Zoho Desk tracks customer queries, changes and cancellations after booking, separately from the sales pipeline.",
            },
            {
              title: "Seasonal offers",
              description:
                "Zoho Campaigns sends seasonal offers and re-engagement emails to past customers based on their travel history in CRM.",
            },
          ],
        },
        {
          title: "Reporting",
          summary:
            "Management sees leads, sales and agent workload in real time, from team dashboards to business-wide reports.",
          capabilities: [
            {
              title: "CRM dashboards",
              description:
                "Custom dashboards and reports in Zoho CRM track lead sources, agent performance, deal conversion and revenue by package type.",
            },
            {
              title: "Business-wide reporting",
              description:
                "Zoho Analytics adds cross-module reporting that gives management a real-time view of overall business performance.",
            },
          ],
          images: [
            {
              src: `${travelImages}/sales-dashboard.png`,
              alt: "Sales dashboard with new leads, open deals, conversion and revenue totals, and charts of lead sources, deal conversion, agent workload and revenue by package type",
              width: 3200,
              height: 1800,
              caption: `Illustration of the sales dashboard: lead sources, conversion, agent workload and revenue by package. ${SAMPLE_DATA}`,
            },
          ],
        },
      ],

      stack: [
        {
          name: "Zoho CRM",
          purpose:
            "The central system: leads, deals, customer records, email workflows, dashboards and reports.",
        },
        { name: "Zoho SalesIQ", purpose: "Website live chat that creates CRM leads." },
        {
          name: "Zoho Flow",
          purpose: "Connects WhatsApp and other external channels to CRM.",
        },
        {
          name: "Zoho Forms",
          purpose: "Website inquiry and special-request forms that create CRM leads.",
        },
        {
          name: "Zoho Cliq",
          purpose:
            "Alerts the sales team to high-value leads and urgent booking requests.",
        },
        {
          name: "Zoho Writer",
          purpose:
            "Branded quotation PDFs from merge templates filled with deal details.",
        },
        {
          name: "Zoho Sign",
          purpose: "Digital acceptance of select high-value packages.",
        },
        {
          name: "Zoho Books",
          purpose: "Invoicing, payment tracking and account management.",
        },
        {
          name: "Zoho Desk",
          purpose: "Post-booking queries, changes and cancellations.",
        },
        {
          name: "Zoho Campaigns",
          purpose: "Seasonal offers and re-engagement emails to past customers.",
        },
        {
          name: "Zoho Analytics",
          purpose: "Cross-module reporting on overall business performance.",
        },
      ],

      challenges: [
        "Capturing inquiries from live chat, WhatsApp, email, phone and web forms without manual entry",
        "Routing each part of a trip — hotel, flights, itinerary, sightseeing — to the right agent",
        "Automating quotations while keeping an agent's review before anything is sent",
        "Keeping every customer email consistent from signup to final itinerary",
      ],

      results: [
        "Quotation turnaround reduced from hours to minutes, with every quotation still reviewed by an agent",
        "No manual follow-up gaps: every customer message from signup to final itinerary is automated",
        "Real-time visibility for management into leads, sales and agent workload",
        "A system that scales as the business adds agents, packages and service types",
      ],
    },
  },
  {
    slug: "paint-erp-warehouse-management-system",
    title: "Paint ERP and Warehouse System on Zoho Creator",
    category: "Distribution / Zoho",
    description:
      "We built a paint distributor's ERP and warehouse system on Zoho, linking quotations, purchasing, stock, tinting, picking, invoicing and delivery.",
    technologies: ["Zoho Creator", "Zoho Books", "Deluge"],
    image: `${paintImages}/marginal-analysis.png`,
    imageAlt:
      "Margin analysis dashboard with revenue, margin, product and vendor totals, a bar chart of gross margin by product, and a doughnut chart of revenue by product",
    imageWidth: 3200,
    imageHeight: 1800,
    imageCaption: `Illustration of the margin analysis by product, with revenue, cost and profit totals. ${SAMPLE_DATA}`,
    // The cover shows figures, so social cards use a screen without them.
    socialImage: {
      src: `${paintImages}/delivery-order-form.png`,
      alt: "Delivery order form with delivery address, customer, dispatch and invoice reference fields, above a line-item table for SKU, product, batch or lot number and quantity",
      width: 3200,
      height: 1800,
    },
    year: "2026",
    client: "Paint and coatings distributor, Bahrain",
    role: "ERP design and Zoho development",
    updatedAt: "2026-12-30",
    caseStudy: {
      context:
        "The distributor sells to institutional and project buyers through quotations, and to retail dealers from a standing price list. It also tints paint in-house, so a small manufacturing process runs inside the distribution business.",
      problem:
        "Sales and warehouse work ran on manual, spreadsheet-driven processes, and the same details were keyed in again on each document in the sales cycle.",
      goal: "One system that carries an order from first lead to delivery, with purchasing, stock, tinting and reporting connected to it.",
      solution:
        "We designed and built a custom ERP and warehouse management system on Zoho Creator, integrated with Zoho Books for quotations, invoicing and accounting. Each document fills in the next, from quotation to delivery order; stock is tracked by batch and shelf location; and the in-house tinting process creates its own products in the same system.",

      stages: [
        {
          title: "Products and colours",
          summary:
            "Every paint, colour and pack size has a structured code, including the colours the distributor mixes itself.",
          capabilities: [
            {
              title: "Structured product codes",
              description:
                "14-character SKUs are generated automatically from the product line, colour code and pack size, for packs in litres and kilograms.",
            },
            {
              title: "Colour and colorant records",
              description:
                "Master lists hold the colours the business sells and the colorants used to make them.",
            },
            {
              title: "In-house tinting",
              description:
                "A mixing workflow combines a base paint with a pigment recipe and creates the tinted product as a new SKU.",
            },
            {
              title: "Customer and vendor records",
              description:
                "Shared customer and vendor masters are used across sales, purchasing and returns.",
            },
          ],
        },
        {
          title: "Purchasing and receiving",
          summary:
            "Stock is followed from the vendor purchase order to its exact place in the warehouse.",
          flow: ["Vendor PO", "Goods receipt note", "Receiving", "Putaway"],
          capabilities: [
            {
              title: "Purchase order to receipt",
              description:
                "Goods are received against the vendor's purchase order through a goods receipt note.",
            },
            {
              title: "Batch and lot tracking",
              description:
                "Stock is tracked at batch and lot level, not only by product.",
            },
            {
              title: "Warehouse locations",
              description:
                "Every item has a bin, zone, rack and shelf location, with support for barcode scanning.",
            },
          ],
        },
        {
          title: "Sales and quotations",
          summary:
            "Leads become deals, quotations and sales orders, with each step filling in the next.",
          flow: ["Lead", "Deal", "Quotation", "Client PO", "Sales order"],
          capabilities: [
            {
              title: "Sales pipeline",
              description:
                "Leads and deals are worked through to a quotation inside the same system.",
            },
            {
              title: "Quotations in Zoho Books",
              description:
                "Quotations are synced with Zoho Books and its approvals, so sales and accounts see the same document.",
            },
            {
              title: "Approvals",
              description:
                "Multi-step approval flows cover financial and operational sign-off.",
            },
            {
              title: "Project tracking",
              description:
                "Sales orders, invoices and costs are tied to individual client projects.",
            },
          ],
        },
        {
          title: "Picking and delivery",
          summary:
            "The system chooses which batches to pick, then carries the order through invoicing and dispatch.",
          flow: ["Picking", "Invoice", "Dispatch", "Delivery order"],
          capabilities: [
            {
              title: "FIFO and FEFO picking",
              description:
                "Batches are selected automatically by manufacturing date (first in, first out) or by expiry date (first expired, first out).",
            },
            {
              title: "Picks split across batches",
              description:
                "When one batch cannot cover an order, the pick is split across several batches automatically.",
            },
            {
              title: "Invoice to delivery order",
              description:
                "Picking, invoice, dispatch and delivery order follow on from each other, with details carried forward rather than typed again.",
            },
          ],
          images: [
            {
              src: `${paintImages}/delivery-order-form.png`,
              alt: "Delivery order form with delivery address, customer, dispatch and invoice reference fields, above a line-item table for SKU, product, batch or lot number and quantity",
              width: 3200,
              height: 1800,
              caption:
                "Illustration of a new delivery order, with its dispatch and invoice references and a batch or lot number for each line.",
            },
          ],
        },
        {
          title: "Returns and stock control",
          summary:
            "Returned goods and stock differences are recorded in the same system as sales and purchasing.",
          capabilities: [
            {
              title: "Returns",
              description:
                "Customer returns, damage returns and warranty returns each have their own workflow.",
            },
            {
              title: "Stock reconciliation",
              description:
                "A monthly dashboard compares physical and system quantities by category, showing surplus, shortage and matched items.",
            },
          ],
          images: [
            {
              src: `${paintImages}/stock-reconciliation-report.png`,
              alt: "Monthly stock reconciliation dashboard with adjustment, variance and batch expiry totals, and a bar chart of surplus, shortage and matched items by product category",
              width: 3200,
              height: 1800,
              caption: `Illustration of the monthly stock reconciliation: surplus, shortage and matched items by category. ${SAMPLE_DATA}`,
            },
          ],
        },
        {
          title: "Dashboards and reports",
          summary:
            "Cash flow, margins, sales and ageing stock are reported from the records the teams already keep.",
          capabilities: [
            {
              title: "Cash flow and margins",
              description:
                "A real-time cash flow report and margin analysis by product and by customer.",
            },
            {
              title: "Stock ageing",
              description:
                "Unsold stock is grouped by age, with the value tied up in each age band.",
            },
            {
              title: "Consolidated sales",
              description: "A consolidated sales report runs on a 15-day cycle.",
            },
            {
              title: "Scheduled jobs",
              description:
                "Daily stock ageing, monthly reports and supplier reports run in the background on a schedule.",
            },
          ],
          images: [
            {
              src: `${paintImages}/marginal-analysis.png`,
              alt: "Margin analysis dashboard with revenue, margin, product and vendor totals, a bar chart of gross margin by product, and a doughnut chart of revenue by product",
              width: 3200,
              height: 1800,
              caption: `Illustration of the margin analysis by product, with a second tab for customers. ${SAMPLE_DATA}`,
            },
            {
              src: `${paintImages}/stock-aging-report.png`,
              alt: "Stock ageing report with panels for aged inventory, capital locked, age ranges and purchase orders, above charts of ageing distribution and value",
              width: 3200,
              height: 1800,
              caption: `Illustration of the stock ageing report, which groups unsold stock into 90, 120 and 180-day bands. ${SAMPLE_DATA}`,
            },
          ],
        },
      ],

      stack: [
        {
          name: "Zoho Creator",
          purpose:
            "The ERP and warehouse application: forms, workflows, approvals, dashboards and scheduled jobs.",
        },
        {
          name: "Zoho Books",
          purpose: "Quotations, invoicing and accounting, kept in sync with the ERP.",
        },
        {
          name: "Deluge",
          purpose:
            "Scripting behind the picking logic, product codes and document automation.",
        },
      ],

      challenges: [
        "Choosing the right batch for every pick by manufacturing or expiry date",
        "Splitting a pick when no single batch can cover the order",
        "Giving every product, including paint tinted in-house, a consistent code",
        "Carrying the same data through every document in the sales chain without re-keying it",
      ],

      results: [
        "A manual, spreadsheet-driven sales and warehouse process now runs as one connected digital workflow",
        "One click moves an order forward at each stage, replacing re-keying across more than 8 documents",
        "63 forms and 67 reports and dashboards in a single system",
        "116 form workflows, 36 button-driven automations, 11 approval flows and 7 scheduled jobs",
        "Full technical documentation covering every form, workflow and button",
      ],
    },
  },
  {
    slug: "zoho-commission-management-system",
    title: "Zoho Commission Management and Automation System",
    category: "Finance / Zoho",
    description:
      "We automated sales and presales commissions with Zoho Creator and Zoho Books, using invoices, payment dates, project costs, profit and KPIs.",
    technologies: ["Zoho Creator", "Zoho Books", "Deluge"],
    image: `${commissionImages}/dashboard.png`,
    imageAlt:
      "Commission dashboard with total, paid, eligible and awaiting payment amounts, a table of each person's commission and status, and a chart of commission by quarter",
    imageWidth: 3200,
    imageHeight: 1800,
    imageCaption: `Illustration of the commission dashboard, with totals and each person's status. ${SAMPLE_DATA}`,
    // A share card cannot carry the caption, so it uses the screen that says
    // on its face that its values are samples.
    socialImage: {
      src: `${commissionImages}/presales-split.png`,
      alt: "Presales commission form splitting one invoice between three presales engineers, with each engineer's share and commission",
      width: 3200,
      height: 1800,
    },
    year: "2026",
    role: "Zoho development and integration",
    updatedAt: "2026-12-30",
    caseStudy: {
      context:
        "Sales and presales commissions depend on sales orders, invoices, payment dates, project costs, profitability and KPI performance, with the financial records held in Zoho Books.",
      problem:
        "Bringing that data together and working out commissions by hand takes repeated manual calculation, and makes it hard for employees to see how a figure was reached.",
      goal: "One system that calculates sales and presales commissions from the financial records, tracks their payment, and shows each person how their amount was worked out.",
      solution:
        "We built an end-to-end commission management system in Zoho Creator, connected to Zoho Books. It brings in sales orders, invoices, payments and costs, applies the commission rules and KPI adjustments, and gives the sales and presales teams their own dashboards and statements.",

      stages: [
        {
          title: "Data from Zoho Books",
          summary:
            "The records a commission depends on flow from Zoho Books into Zoho Creator automatically.",
          capabilities: [
            {
              title: "Connected records",
              description:
                "Sales orders, invoices, timesheets, banking and other relevant modules are connected to Zoho Creator.",
            },
            {
              title: "Payment information",
              description:
                "Payments and payment dates are retrieved from Zoho Books to decide when a commission becomes eligible.",
            },
            {
              title: "Automatic synchronisation",
              description:
                "Financial and operational data is synchronised between the two systems, which reduces manual calculation.",
            },
          ],
        },
        {
          title: "Commission calculation",
          summary:
            "Sales and presales commissions are worked out in separate modules, each with its own rules.",
          capabilities: [
            {
              title: "Profitability and cost",
              description:
                "Invoice amounts and cost data are combined to work out project profitability, which feeds into the commission amount.",
            },
            {
              title: "Sales commission",
              description:
                "Calculated from sales orders, invoices, payment status, payment dates and the commission rules that apply.",
            },
            {
              title: "Presales commission",
              description:
                "A separate module lets several presales employees receive commission against the same invoice.",
            },
            {
              title: "KPI adjustments",
              description:
                "A KPI module adjusts commission amounts using performance metrics and defined business rules.",
            },
          ],
          images: [
            {
              src: `${commissionImages}/sales-calculation.png`,
              alt: "Sales commission form for one salesperson and quarter, listing each invoice with its amount, project cost, profit, payment date, rate and commission",
              width: 3200,
              height: 1800,
              caption: `Illustration of a sales commission calculation: an unpaid invoice stays on hold. ${SAMPLE_DATA}`,
            },
            {
              src: `${commissionImages}/presales-split.png`,
              alt: "Presales commission form splitting one invoice between three presales engineers, with each engineer's share and commission",
              width: 3200,
              height: 1800,
              caption: `Illustration of one invoice shared between three presales engineers. ${SAMPLE_DATA}`,
            },
          ],
        },
        {
          title: "Tracking and statements",
          summary:
            "Each team can see what was earned, how it was calculated and whether it has been paid.",
          capabilities: [
            {
              title: "Commission status",
              description:
                "A dedicated module tracks the eligibility and payment status of each commission.",
            },
            {
              title: "Dashboards",
              description:
                "Dashboards show total commissions, individual status, calculation summaries and detailed breakdowns for sales and presales employees.",
            },
            {
              title: "Commission statements",
              description:
                "Separate sales and presales templates set out the calculation, its individual components and the payment status.",
            },
          ],
          images: [
            {
              src: `${commissionImages}/dashboard.png`,
              alt: "Commission dashboard with total, paid, eligible and awaiting payment amounts, a table of each person's commission and status, and a chart of commission by quarter",
              width: 3200,
              height: 1800,
              caption: `Illustration of the dashboard: what is paid, eligible or awaiting payment. ${SAMPLE_DATA}`,
            },
            {
              src: `${commissionImages}/statement.png`,
              alt: "Commission statement listing invoices, profit, rate and commission, with the KPI adjustment, amount payable and the steps used to reach it",
              width: 3200,
              height: 1800,
              caption: `Illustration of a sales statement, showing how the amount was reached. ${SAMPLE_DATA}`,
            },
          ],
        },
      ],

      stack: [
        {
          name: "Zoho Creator",
          purpose:
            "The commission application: sales, presales, KPI and status modules, dashboards and statements.",
        },
        {
          name: "Zoho Books",
          purpose:
            "The source of sales orders, invoices, payments, timesheets and cost data.",
        },
        {
          name: "Deluge",
          purpose:
            "Scripting for the commission rules, workflow automation and Zoho API integration.",
        },
      ],

      challenges: [
        "Bringing sales orders, invoices, payments, timesheets and costs together for one calculation",
        "Supporting several presales employees on the same invoice",
        "Applying KPI performance and project profitability to each commission",
        "Making a complex calculation clear to the person being paid",
      ],

      results: [
        "Sales and presales commission calculations are automated in one central system",
        "Several presales employees can receive commission on the same invoice",
        "Commission payments are tracked using payment data from Zoho Books",
        "Sales and presales teams can see a full breakdown of how each commission was calculated",
      ],
    },
  },
  {
    slug: "restaurant-inventory-pos-system",
    title: "Restaurant Inventory and POS System with Zoho Inventory",
    category: "Restaurants / Zoho",
    description:
      "We built a restaurant group's inventory and POS system, linking its central kitchen and outlets from Zoho purchasing and recipes to transfers and sales.",
    technologies: ["React", "TypeScript", "Node.js", "MongoDB", "Zoho Inventory"],
    image: `${restaurantImages}/dashboard-screen.png`,
    imageAlt:
      "Sales dashboard with total sales, order count, average order value and cancelled orders, a stacked bar chart of daily sales by outlet, order types, top selling items and latest orders",
    imageWidth: 3200,
    imageHeight: 1800,
    imageCaption: `Illustration of the sales dashboard across outlets. ${SAMPLE_DATA}`,
    // A share card cannot carry the caption; this screen says on its face that
    // its data is a sample, and shows no sales totals.
    socialImage: {
      src: `${restaurantImages}/pos-order-screen.png`,
      alt: "Point of sale screen with a menu grid on the left and a dine-in order on the right, showing quantities, total and payment method",
      width: 3200,
      height: 1800,
    },
    year: "2026",
    client: "Restaurant group, Kuwait",
    role: "Web application development and Zoho integration",
    updatedAt: "2026-12-30",
    caseStudy: {
      context:
        "The group runs one central kitchen and several outlets in Kuwait. The kitchen buys ingredients, cooks them into finished goods and ships stock to the outlets, which sell to customers.",
      problem:
        "Each location holds its own stock, and the same ingredient passes through purchasing, production, transfer and sale. Zoho Inventory holds the purchasing and the item catalogue, but the kitchen and outlets also need recipes, production, approvals and a sales screen.",
      goal: "One system that follows stock from the supplier bill to the customer's order, at every location, and stays connected to Zoho Inventory.",
      solution:
        "We built a web application with separate stock for the central kitchen and each outlet. It brings items, supplier bills and stock adjustments in from Zoho Inventory, handles recipes, production, transfers and POS sales, and sends transfers and sales invoices back to Zoho.",

      stages: [
        {
          title: "Recipes and costing",
          summary: "Every dish has a recipe that sets what it uses and what it costs.",
          capabilities: [
            {
              title: "Recipe master",
              description:
                "Each recipe holds its ingredient lines with quantity, unit and unit cost, and adds up to a total recipe cost.",
            },
            {
              title: "Sub-recipes",
              description:
                "A recipe can include another recipe, such as a marinade or a sauce, as one of its lines.",
            },
          ],
          images: [
            {
              src: `${restaurantImages}/recipe-master-screen.png`,
              alt: "Recipe editor for a warm bowl, listing raw materials and sub-recipes with quantity, unit cost and line cost, beside the recipe cost per portion",
              width: 3200,
              height: 1800,
              caption: `Illustration of a recipe built from raw materials and sub-recipes, with its cost per portion. ${SAMPLE_DATA}`,
            },
          ],
        },
        {
          title: "Purchasing from Zoho",
          summary:
            "Supplier bills are raised in Zoho Inventory and brought into the system by location.",
          capabilities: [
            {
              title: "Bill sync",
              description:
                "Supplier bills sync from Zoho as purchase orders, with their vendor, location, lines and total.",
            },
            {
              title: "Unit conversion",
              description:
                "Zoho quantities and prices are converted into the unit each location uses, such as kilograms to grams.",
            },
            {
              title: "Stock adjustments",
              description:
                "Wastage and count corrections made in Zoho are synced and applied to the matching item and location.",
            },
          ],
          images: [
            {
              src: `${restaurantImages}/purchase-orders-screen.png`,
              alt: "Purchase orders list of supplier bills synced from Zoho, with supplier, location, date, total, sync status and stock status",
              width: 3200,
              height: 1800,
              caption: `Illustration of supplier bills synced from Zoho, with their stock status. ${SAMPLE_DATA}`,
            },
          ],
        },
        {
          title: "Central kitchen production",
          summary: "The kitchen turns raw materials into finished goods from a recipe.",
          capabilities: [
            {
              title: "Production from a recipe",
              description:
                "The user picks a product, a recipe and a quantity, and the system works out the raw materials needed.",
            },
            {
              title: "Stock check",
              description:
                "If a material is short, production is refused, with the available and required amounts shown.",
            },
          ],
          images: [
            {
              src: `${restaurantImages}/make-finished-good-screen.png`,
              alt: "Production form for a chicken marinade, listing the raw materials required and available, with a warning that there is not enough garlic",
              width: 3200,
              height: 1800,
              caption: `Illustration of a production run stopped because one ingredient is short. ${SAMPLE_DATA}`,
            },
          ],
        },
        {
          title: "Transfers to outlets",
          summary:
            "Stock moves from the central kitchen to an outlet only when the outlet accepts it.",
          flow: ["Request", "Kitchen approval", "Outlet acceptance", "Stock moves"],
          capabilities: [
            {
              title: "Sent by the kitchen",
              description:
                "The central kitchen creates a transfer, and the outlet accepts or rejects it.",
            },
            {
              title: "Requested by an outlet",
              description:
                "An outlet requests raw materials or finished goods, the kitchen approves, and the outlet gives final acceptance.",
            },
            {
              title: "Editable quantities",
              description:
                "Whoever approves a transfer can change the quantities, and the order is saved with the accepted amounts.",
            },
            {
              title: "Notifications",
              description:
                "In-app alerts tell each side when a transfer is requested, accepted or rejected.",
            },
          ],
          images: [
            {
              src: `${restaurantImages}/transfer-approval-screen.png`,
              alt: "Transfer orders list beside one pending transfer, where the outlet can edit the quantity of each item before accepting or rejecting",
              width: 3200,
              height: 1800,
              caption: `Illustration of a pending transfer, with one quantity lowered before it is accepted. ${SAMPLE_DATA}`,
            },
          ],
        },
        {
          title: "Outlet sales",
          summary: "Each outlet sells from its own stock through a POS screen.",
          capabilities: [
            {
              title: "Order types",
              description: "Orders can be dine-in, takeaway, delivery or drive-thru.",
            },
            {
              title: "Stock deducted per order",
              description:
                "A stocked item reduces its own count, while a made-to-order dish reduces the ingredients in its recipe and sub-recipes.",
            },
            {
              title: "Invoices in Zoho",
              description:
                "Sales orders can be pushed to Zoho one by one or in bulk, where each becomes an invoice.",
            },
          ],
          images: [
            {
              src: `${restaurantImages}/pos-order-screen.png`,
              alt: "Point of sale screen with a menu grid on the left and a dine-in order on the right, showing quantities, total and payment method",
              width: 3200,
              height: 1800,
              caption: `Illustration of a dine-in order mixing recipe dishes and stocked items. ${SAMPLE_DATA}`,
            },
          ],
        },
        {
          title: "Sales dashboard",
          summary: "Orders from the outlets come together in one sales view.",
          capabilities: [
            {
              title: "Sales by outlet",
              description:
                "The dashboard is built from the sales orders placed at each outlet.",
            },
            {
              title: "Excel import and export",
              description:
                "Raw material and finished goods lists can be imported from and exported to Excel for each location.",
            },
          ],
          images: [
            {
              src: `${restaurantImages}/dashboard-screen.png`,
              alt: "Sales dashboard with total sales, order count, average order value and cancelled orders, a stacked bar chart of daily sales by outlet, order types, top selling items and latest orders",
              width: 3200,
              height: 1800,
              caption: `Illustration of the sales dashboard, with totals by outlet, order type and item. ${SAMPLE_DATA}`,
            },
          ],
        },
      ],

      stack: [
        {
          name: "React and TypeScript",
          purpose: "The web application used by the central kitchen and the outlets.",
        },
        {
          name: "Node.js and Express",
          purpose: "The API behind recipes, production, transfers and sales.",
        },
        {
          name: "MongoDB",
          purpose:
            "Shared records in one database, with a separate stock database for each location.",
        },
        {
          name: "Zoho Inventory",
          purpose:
            "The item catalogue, supplier bills, stock adjustments, transfers and sales invoices.",
        },
      ],

      challenges: [
        "Keeping separate stock for every location while sharing one item catalogue",
        "Working out the ingredients of a dish when its recipe contains other recipes",
        "Matching units when Zoho and a location measure the same item differently",
        "Moving stock only after the receiving outlet has agreed the quantities",
      ],

      results: [
        "Purchasing, production, transfers and outlet sales are connected in one system",
        "Selling a made-to-order dish deducts its ingredients, including those in sub-recipes",
        "Transfers move stock only after the outlet accepts them",
        "Supplier bills come in from Zoho, and transfers and sales invoices go back to it",
      ],
    },
  },
  {
    slug: "zoho-creator-operations-compliance-platform",
    title: "Operations and Compliance Platform on Zoho Creator",
    category: "Professional services / Zoho",
    description:
      "We built a services firm's operations platform on Zoho Creator, tracking each client's recurring work, reviews, compliance deadlines and pending documents.",
    technologies: ["Zoho Creator", "Zoho Books", "Zoho Desk"],
    image: `${operationsImages}/compliance-dashboard-screen.png`,
    imageAlt:
      "Finance compliance dashboard with activity totals, activities by status, employee workload against weekly capacity, and a list of overdue and waiting work",
    imageWidth: 3200,
    imageHeight: 1800,
    imageCaption: `Illustration of the compliance dashboard, with work by status and employee workload. ${SAMPLE_DATA}`,
    // The cover shows figures, so social cards use a screen without totals.
    socialImage: {
      src: `${operationsImages}/compliance-calendar-screen.png`,
      alt: "Monthly compliance calendar marking client cutoffs, internal targets and statutory deadlines, beside the three dates for one GST return",
      width: 3200,
      height: 1800,
    },
    year: "2026",
    client: "Finance, HR, IT and advisory services firm, India",
    role: "Zoho Creator design and development",
    updatedAt: "2026-12-30",
    caseStudy: {
      context:
        "The firm provides finance, HR, IT and advisory services. It runs accounting, GST, TDS, payroll and company-secretarial work for many clients at the same time.",
      problem:
        "The work was tracked in spreadsheets and chat messages, so it was hard to see who owned a task, when it was due and which client documents were missing.",
      goal: "One controlled place to see every client obligation, who owns it, what is waiting on the client and what is due next.",
      solution:
        "We built a custom Zoho Creator application as the firm's central operations platform. Clients are mapped to the services they have bought, and those services generate recurring tasks with an owner, a reviewer and three separate dates. Managers follow the work through a dashboard and calendar, and clients through their own portal. The platform manages the work itself: it does not replace a client's accounting system, give tax advice or file with government portals.",

      stages: [
        {
          title: "Client onboarding",
          summary:
            "A new client's details are collected once and approved before a client record is created.",
          capabilities: [
            {
              title: "Onboarding form",
              description:
                "Company, tax registration and contact details, the services required and KYC documents are captured in one form.",
            },
            {
              title: "Approval",
              description: "The firm approves the request to create the client record.",
            },
          ],
          images: [
            {
              src: `${operationsImages}/client-onboarding-screen.png`,
              alt: "Client onboarding form with company, tax registration, contact, required services and KYC document fields, submitted for approval",
              width: 3200,
              height: 1800,
              caption: `Illustration of a new client request waiting for approval. ${SAMPLE_DATA}`,
            },
          ],
        },
        {
          title: "Service catalogue",
          summary:
            "Everything the firm sells is defined once, then mapped to each client.",
          capabilities: [
            {
              title: "Five service buckets",
              description:
                "Standard packages are grouped into five service buckets, each with its own code.",
            },
            {
              title: "Rules for each package",
              description:
                "A package records its frequency and default owner, and whether it needs client information, a review or a filing.",
            },
            {
              title: "Client services",
              description: "Each client is mapped to the services they have bought.",
            },
          ],
          images: [
            {
              src: `${operationsImages}/service-catalogue-screen.png`,
              alt: "Service catalogue table of standard packages with code, service bucket, frequency, default owner, and flags for statutory, information, review and filing",
              width: 3200,
              height: 1800,
              caption: `Illustration of the service catalogue, with the rules set for each package. ${SAMPLE_DATA}`,
            },
          ],
        },
        {
          title: "Recurring tasks and review",
          summary:
            "Each service creates its own work, and every task has someone responsible for it.",
          flow: [
            "Pending information",
            "In progress",
            "Under review",
            "Filed",
            "Completed",
          ],
          capabilities: [
            {
              title: "Recurring work",
              description: "Services generate monthly, quarterly and annual tasks.",
            },
            {
              title: "Clear ownership",
              description:
                "Every task carries an owner, a reviewer, a priority and a status.",
            },
            {
              title: "Review before completion",
              description:
                "Work cannot be marked complete until the review step is done.",
            },
          ],
          images: [
            {
              src: `${operationsImages}/task-record-screen.png`,
              alt: "Task record for a monthly GST return, with a seven-step status bar, owner, reviewer, three dates, a blocker note and a list of steps",
              width: 3200,
              height: 1800,
              caption: `Illustration of a monthly GST return task, from its status and dates to its steps. ${SAMPLE_DATA}`,
            },
          ],
        },
        {
          title: "Compliance calendar",
          summary: "Deadlines for all clients sit in one calendar.",
          capabilities: [
            {
              title: "Three separate dates",
              description:
                "Each activity stores when the client must send input, when the firm aims to finish, and the statutory or agreed deadline.",
            },
            {
              title: "Deadlines stay visible",
              description: "A delay by the client never hides the real deadline.",
            },
          ],
          images: [
            {
              src: `${operationsImages}/compliance-calendar-screen.png`,
              alt: "Monthly compliance calendar marking client cutoffs, internal targets and statutory deadlines, beside the three dates for one GST return",
              width: 3200,
              height: 1800,
              caption: `Illustration of the calendar, with client cutoffs, internal targets and statutory deadlines. ${SAMPLE_DATA}`,
            },
          ],
        },
        {
          title: "Management dashboard",
          summary: "Managers see the state of the work without asking for updates.",
          capabilities: [
            {
              title: "Work by status",
              description:
                "Activities are counted by status, including those waiting for client information or a review.",
            },
            {
              title: "Employee workload",
              description:
                "Each person's open work is shown against their weekly capacity.",
            },
            {
              title: "Overdue and blocked work",
              description:
                "A separate list shows the activities that need management attention.",
            },
          ],
          images: [
            {
              src: `${operationsImages}/compliance-dashboard-screen.png`,
              alt: "Finance compliance dashboard with activity totals, activities by status, employee workload against weekly capacity, and a list of overdue and waiting work",
              width: 3200,
              height: 1800,
              caption: `Illustration of the dashboard, with workload and the activities that need attention. ${SAMPLE_DATA}`,
            },
          ],
        },
        {
          title: "Client portal",
          summary:
            "Clients can see their own services and what the firm needs from them.",
          capabilities: [
            {
              title: "Action required",
              description:
                "Clients see the documents and approvals the firm is waiting for, and when each is due.",
            },
            {
              title: "Service tracking",
              description:
                "The portal shows what is done, what is pending, who has it and what is due next.",
            },
          ],
          images: [
            {
              src: `${operationsImages}/client-portal-screen.png`,
              alt: "Client portal showing actions required from the client, service progress, upcoming deadlines and a monthly summary",
              width: 3200,
              height: 1800,
              caption: `Illustration of the portal, with open actions, service progress and deadlines. ${SAMPLE_DATA}`,
            },
          ],
        },
      ],

      stack: [
        {
          name: "Zoho Creator",
          purpose:
            "The operations platform: clients, services, tasks, calendar, dashboard and client portal.",
        },
        { name: "Zoho Books", purpose: "The firm's own billing." },
        { name: "Zoho Desk", purpose: "Client support tickets." },
        { name: "HRMS", purpose: "Employee attendance and timesheets." },
      ],

      challenges: [
        "Turning a wide range of services into one catalogue with consistent rules",
        "Keeping the statutory deadline visible when a client sends information late",
        "Making sure work is reviewed before it is marked complete",
        "Showing clients their progress in the same system the team works in",
      ],

      results: [
        "Every client obligation can be seen in one place, with its owner and next due date",
        "Work waiting on a client is separated from work waiting on the firm",
        "Overdue and blocked work is listed for management",
        "Clients can see what is done, what is pending and what they need to send",
      ],
    },
  },
  {
    slug: "leadpilot-ai-lead-generation",
    title: "LeadPilot AI: Lead Generation for Freelance Teams",
    category: "AI / Lead generation",
    description:
      "We built LeadPilot AI, a platform that collects new Upwork jobs, filters out poor matches, scores the rest with AI and emails the best leads to the team.",
    technologies: ["Next.js", "React", "TypeScript", "PostgreSQL", "OpenAI"],
    image: `${leadImages}/all-jobs-screen.png`,
    imageAlt:
      "All Jobs page listing job posts with budget, outcome, AI score, alert status and date found, below filters for profile, outcome and alerts",
    imageWidth: 3200,
    imageHeight: 1800,
    imageCaption:
      "Redesign concept of the jobs list, with each job's AI score and alert status.",
    // The cover shows figures, so social cards use a screen without them.
    socialImage: {
      src: `${leadImages}/templates-screen.png`,
      alt: "Templates page for an Upwork proposal, with minimum and maximum words, the structure and tone to follow, and space for an example",
      width: 3200,
      height: 1800,
    },
    year: "2026",
    role: "Product design and full-stack development",
    updatedAt: "2026-12-30",
    caseStudy: {
      context:
        "Freelance teams and agencies find much of their work by reading job posts, checking budgets, researching clients and writing proposals.",
      problem:
        "That routine work takes hours, and much of it goes into projects that were never the right fit.",
      goal: "Take over the routine search, so a team starts with a short list of suitable leads and spends its time on winning them.",
      solution:
        "We built LeadPilot AI, a web platform that brings in new Upwork jobs, removes poor matches with strict rules, scores the rest with AI and emails the best opportunities to the team. It also drafts proposals from past projects and finds company leads outside freelance platforms. People still make the final decision.",

      stages: [
        {
          title: "Search profiles and job collection",
          summary:
            "The team describes its ideal job once, and new postings arrive on their own.",
          capabilities: [
            {
              title: "Search profiles",
              description:
                "A profile sets the skills, keywords, minimum budget, preferred countries and client requirements to look for.",
            },
            {
              title: "Automatic collection",
              description:
                "A scheduled AI agent collects new postings through Upwork's official connector, as often as every hour.",
            },
          ],
        },
        {
          title: "Filtering and AI scoring",
          summary:
            "Poor matches are removed by rules first, then AI ranks the jobs that remain.",
          flow: ["Collect", "Filter by rules", "Score with AI", "Email the best"],
          capabilities: [
            {
              title: "Strict rules first",
              description:
                "Each job is checked for budget, payment verification, client hire rate and level of competition.",
            },
            {
              title: "Lower AI costs",
              description:
                "Unsuitable jobs are removed before they reach the AI, so it only scores jobs that could fit.",
            },
            {
              title: "Scores with reasons",
              description:
                "Every remaining job is scored and ranked, with the reasons behind each decision.",
            },
          ],
          images: [
            {
              src: `${leadImages}/all-jobs-screen.png`,
              alt: "All Jobs page listing job posts with budget, outcome, AI score, alert status and date found, below filters for profile, outcome and alerts",
              width: 3200,
              height: 1800,
              caption:
                "Redesign concept of the All Jobs page, filtered to the jobs that qualified, with each one's AI score.",
            },
          ],
        },
        {
          title: "Alerts and dashboard",
          summary:
            "The best leads go to the team, and everything else stays easy to find.",
          capabilities: [
            {
              title: "Email alerts",
              description:
                "Top matches are sent to the team by email, with safeguards against duplicate alerts.",
            },
            {
              title: "One place for every search",
              description: "The dashboard keeps jobs, leads and past searches together.",
            },
            {
              title: "Cost tracking",
              description:
                "Every AI request is recorded with its usage and estimated cost.",
            },
          ],
          images: [
            {
              src: `${leadImages}/dashboard-screen.png`,
              alt: "Dashboard with counts of runs, jobs discovered, qualified leads and alerts, a daily bar chart for the last 30 days, and recent qualified leads with their scores",
              width: 3200,
              height: 1800,
              caption:
                "Redesign concept of the dashboard, with 30 days of qualified leads and alerts, and the estimated AI spend.",
            },
          ],
        },
        {
          title: "Proposal Studio",
          summary: "A good lead comes with a head start on the proposal.",
          capabilities: [
            {
              title: "Drafts from past work",
              description:
                "LeadPilot finds the most relevant past projects and uses them to draft Upwork proposals, cold emails and direct messages.",
            },
            {
              title: "Your own template",
              description: "Drafts follow the structure, tone and length the team sets.",
            },
            {
              title: "Refine by chat",
              description: "Each draft can be improved through a simple chat.",
            },
          ],
          images: [
            {
              src: `${leadImages}/templates-screen.png`,
              alt: "Templates page for an Upwork proposal, with minimum and maximum words, the structure and tone to follow, and space for an example",
              width: 3200,
              height: 1800,
              caption:
                "Redesign concept of the template for an Upwork proposal, which sets its length, structure and tone.",
            },
          ],
        },
        {
          title: "Company leads",
          summary: "Teams can look for clients beyond freelance platforms.",
          capabilities: [
            {
              title: "Companies and contacts",
              description:
                "Using Apollo.io, LeadPilot finds companies and contacts that match chosen keywords and filters.",
            },
            {
              title: "Spending limits and export",
              description:
                "Credit limits control spending, and results can be exported to Excel.",
            },
          ],
        },
        {
          title: "Reliability and access",
          summary: "The team can see what the system did, and who can do what.",
          capabilities: [
            {
              title: "Tracked runs",
              description:
                "Each search runs through seven tracked stages with live progress and automatic retries. If a step fails, the team is shown what happened.",
            },
            {
              title: "Roles and audit log",
              description:
                "Role-based permissions control what each person can see and do, and an audit log records important activity.",
            },
          ],
          images: [
            {
              src: `${leadImages}/integrations-screen.png`,
              alt: "Integrations page showing the database, job source, AI scoring and email services as connected, each with its last check and a test button",
              width: 3200,
              height: 1800,
              caption:
                "Redesign concept of the Integrations page, where each connected service can be tested.",
            },
          ],
        },
      ],

      stack: [
        {
          name: "Next.js, React and TypeScript",
          purpose: "The web platform the team uses.",
        },
        {
          name: "PostgreSQL on Neon",
          purpose: "Jobs, leads, search history, drafts and usage records.",
        },
        { name: "OpenAI", purpose: "Job scoring and proposal writing." },
        { name: "Apollo.io", purpose: "Company and contact search." },
        { name: "Docker and Render", purpose: "Cloud hosting." },
      ],

      challenges: [
        "Removing unsuitable jobs before they use up AI requests",
        "Making every AI score explainable, so the team knows why a lead was recommended",
        "Recovering from failed steps without sending the same alert twice",
        "Drafting proposals from real past projects, in the team's own format",
      ],

      results: [
        "A slow, manual job search is now a clear and repeatable process",
        "Teams start with a short list of qualified leads and the reasoning behind each one",
        "Each lead comes with a head start on the proposal",
        "The usage and estimated cost of every AI request can be seen",
      ],
    },
  },
  {
    slug: "clientpulse-automated-client-updates",
    title: "ClientPulse: Automated Client Updates from Zoho Projects",
    category: "Automation / Zoho",
    description:
      "We built ClientPulse, a platform that turns Zoho Projects data into branded weekly client updates with an Excel tracker, sent in a click or on a schedule.",
    technologies: ["React", "Node.js", "MongoDB", "Zoho Projects", "Microsoft Teams"],
    image: `${pulseImages}/portfolio.png`,
    imageAlt:
      "Portfolio page listing client projects with status, progress, open and closed tasks, project lead, size and an auto-send switch",
    imageWidth: 3200,
    imageHeight: 1800,
    imageCaption: `Illustration of the project portfolio, with progress and auto-send settings. ${SAMPLE_DATA}`,
    // The cover shows figures, so social cards use a screen without totals.
    socialImage: {
      src: `${pulseImages}/schedules.png`,
      alt: "Schedules page with days and times for large, medium and small projects, default rules by project status, and the next sends",
      width: 3200,
      height: 1800,
    },
    year: "2026",
    role: "Dashboard, API, scheduler, integrations and email design",
    updatedAt: "2026-12-30",
    caseStudy: {
      context:
        "Project management offices run many client projects at once. Teams record progress every day, but clients rarely see inside the project tool.",
      problem:
        "Someone has to collect task lists, work out percentages, format a spreadsheet and write an email for every client, every week. That is slow and easy to postpone, reports vary between managers, and items waiting on the client are easily buried.",
      goal: "One dependable process that uses the data the team already maintains, presents it in language a client understands, and delivers it on time without extra work.",
      solution:
        "We built a platform that reads live data from Zoho Projects, writes a branded progress report for each client and attaches a detailed Excel tracker. Project managers preview, edit and schedule updates from one dashboard. The scheduler runs as a separate service that shares the dashboard's business logic, so a scheduled report follows the same rules as a manual one.",

      stages: [
        {
          title: "Project data and portfolio",
          summary:
            "The team keeps working in Zoho Projects, and the platform reads its progress from there.",
          capabilities: [
            {
              title: "Data from Zoho Projects",
              description:
                "Current projects, tasks and milestones are read from Zoho Projects.",
            },
            {
              title: "Progress by milestone",
              description:
                "Tasks are sorted into completed, in progress and pending, and progress is calculated for each milestone.",
            },
            {
              title: "Portfolio view",
              description:
                "Every project is listed with its status, progress, open and closed tasks, lead and size.",
            },
          ],
          images: [
            {
              src: `${pulseImages}/portfolio.png`,
              alt: "Portfolio page listing client projects with status, progress, open and closed tasks, project lead, size and an auto-send switch",
              width: 3200,
              height: 1800,
              caption: `Illustration of the portfolio, with each project's progress and auto-send switch. ${SAMPLE_DATA}`,
            },
          ],
        },
        {
          title: "The client update",
          summary: "Each client gets a clear, branded email about their own project.",
          flow: ["Collect", "Understand", "Create", "Deliver", "Record"],
          capabilities: [
            {
              title: "Plain-language summary",
              description:
                "The email covers overall completion, work under way and what is still to come.",
            },
            {
              title: "Clear requests",
              description:
                "Items waiting for the client's input are called out, so the next action is easy to see.",
            },
            {
              title: "Preview and edit",
              description:
                "Project managers see the email as the client will, then send it as it is or adjust the wording.",
            },
          ],
          images: [
            {
              src: `${pulseImages}/email-preview.png`,
              alt: "Email preview with send options on the left and the client's weekly project update on the right, showing progress by milestone",
              width: 3200,
              height: 1800,
              caption: `Illustration of a weekly update, previewed before it is sent. ${SAMPLE_DATA}`,
            },
          ],
        },
        {
          title: "Excel tracker",
          summary:
            "A full task list goes out with the update for clients who want the detail.",
          capabilities: [
            {
              title: "Every task listed",
              description:
                "The workbook shows each task with its milestone, status, completion and, where available, due date.",
            },
            {
              title: "Ready to filter",
              description: "It is generated for each update and attached to the email.",
            },
          ],
          images: [
            {
              src: `${pulseImages}/task-tracker.png`,
              alt: "Task tracker spreadsheet listing tasks by milestone with status, completion percentage and due date",
              width: 3200,
              height: 1800,
              caption: `Illustration of the task tracker attached to a client's update. ${SAMPLE_DATA}`,
            },
          ],
        },
        {
          title: "Schedules and channels",
          summary: "Updates go out in a click or on a schedule.",
          capabilities: [
            {
              title: "Schedules by project size",
              description:
                "Large, medium and small projects can each have their own days and time.",
            },
            {
              title: "Automatic selection",
              description:
                "Project status decides who gets an update by default, and a switch on each project overrides it.",
            },
            {
              title: "Email and Microsoft Teams",
              description:
                "Clients are updated by email, and the same update can be posted to the project's Teams channel.",
            },
          ],
          images: [
            {
              src: `${pulseImages}/schedules.png`,
              alt: "Schedules page with days and times for large, medium and small projects, default rules by project status, and the next sends",
              width: 3200,
              height: 1800,
              caption: `Illustration of the schedules, with the rules for who gets an update. ${SAMPLE_DATA}`,
            },
          ],
        },
        {
          title: "Send history",
          summary:
            "There is a record of what was sent, where, when and whether it succeeded.",
          capabilities: [
            {
              title: "Manual and scheduled sends",
              description:
                "Sends across email and Teams are kept in one record that can be filtered.",
            },
          ],
          images: [
            {
              src: `${pulseImages}/send-history.png`,
              alt: "Send history table of email and Teams updates with date, project, channel, trigger, recipient and result",
              width: 3200,
              height: 1800,
              caption: `Illustration of the send history, including failed and skipped updates. ${SAMPLE_DATA}`,
            },
          ],
        },
        {
          title: "Sending safeguards",
          summary:
            "An email cannot be recalled, so the platform is careful about what it sends.",
          capabilities: [
            {
              title: "Test mode by default",
              description:
                "Every message goes to an internal test address until an administrator confirms the switch to live.",
            },
            {
              title: "Duplicate protection",
              description:
                "Each scheduled update is tracked by project, time slot and channel to prevent repeat sends.",
            },
            {
              title: "No stale reports",
              description:
                "After a short interruption the scheduler catches up, and skips any slot more than six hours old.",
            },
            {
              title: "Controlled access",
              description:
                "Users sign in with either an administrator or a view-only role.",
            },
          ],
          images: [
            {
              src: `${pulseImages}/settings.png`,
              alt: "Settings page with sending safeguards such as test mode and duplicate protection, connected services and user roles",
              width: 3200,
              height: 1800,
              caption: `Illustration of the safeguards, connections and user roles. ${SAMPLE_DATA}`,
            },
          ],
        },
      ],

      stack: [
        { name: "React and Vite", purpose: "The dashboard for project managers." },
        {
          name: "Node.js and Express",
          purpose: "The API, and a background worker that runs the schedules.",
        },
        { name: "MongoDB", purpose: "The platform's data store." },
        {
          name: "Zoho Projects API",
          purpose: "The source of projects, tasks and milestones.",
        },
        {
          name: "Microsoft Graph",
          purpose: "Posting updates to Microsoft Teams channels.",
        },
        { name: "SMTP, Gmail or Resend", purpose: "Email delivery." },
      ],

      challenges: [
        "Turning task lists into an update a client can read in under a minute",
        "Making sure a scheduled update is never sent twice, or sent late with old figures",
        "Keeping real clients safe from test messages",
        "Staying within Zoho's request limits while reading many projects",
      ],

      results: [
        "Client updates come from live project data instead of being written by hand",
        "Every client gets the same clear format, with a full task tracker attached",
        "Items waiting on the client are called out in the update",
        "Managers have a record of every manual and scheduled send",
        "96 automated tests cover wording, calculations, scheduling, delivery and duplicate protection",
      ],
    },
  },
  {
    slug: "zoho-spinning-mill-order-to-dispatch",
    title: "Zoho Order-to-Dispatch System for a Spinning Mill",
    category: "Manufacturing / Zoho",
    description:
      "We connected a spinning mill's sales, finance, stock, production and quality checks in one Zoho system, tracing every order from lead to dispatch.",
    technologies: ["Zoho CRM", "Zoho Creator", "Zoho Books", "Zoho Inventory"],
    image: `${millImages}/production-dashboard.jpg`,
    imageAlt:
      "Production dashboard with today's output, seven-day output, dispatch, average efficiency and waste, a 14-day output trend chart, and a bar chart of records at each stage from job card to QA reports",
    imageWidth: 1600,
    imageHeight: 581,
    imageCaption: `Daily production output, the 14-day output trend, and records at each stage from job card to QA reports. ${SAMPLE_DATA}`,
    // The cover shows figures, so social cards use a screen without them.
    socialImage: {
      src: `${millImages}/dyeing-blend-advice.jpg`,
      alt: "Two-step form: a dyeing step with blend advice number, dyeing date, quantity and remarks, then a blend advice step with date, lot number, job card number and party name",
      width: 1532,
      height: 752,
    },
    year: "2026",
    client: "Spinning mill, India",
    role: "Zoho implementation",
    updatedAt: "2026-09-15",
    caseStudy: {
      context:
        "The mill's sales, accounts, stock, production and quality records were kept in separate places, so the same order details were entered again at each step.",
      problem:
        "No one could follow an order from the first enquiry through production to dispatch, and quality results were not visible while a lot was still being made.",
      goal: "One connected system that carries every order from lead to dispatch, with production, stock, finance and quality tracked against it.",
      solution:
        "We implemented an end-to-end system on Zoho CRM, Zoho Creator, Zoho Books and Zoho Inventory. Leads are captured automatically and worked through quotation and approval in CRM; confirmed orders flow into invoicing, payments and stock; and each sales order generates a job card that follows the lot through dyeing, blending, spinning, packing and dispatch, with quality data captured at every stage.",

      stages: [
        {
          title: "Leads and customers",
          summary:
            "Enquiries from every channel land in one CRM, and each becomes a contact and an account the whole sales team works from.",
          flow: ["Lead", "Contact", "Account"],
          capabilities: [
            {
              title: "Automatic lead capture",
              description:
                "Leads from the website, WhatsApp and e-commerce are created in Zoho CRM automatically, without anyone typing them in.",
            },
            {
              title: "Lead to account",
              description:
                "A qualified lead becomes a contact and an account, so every quote and order is tied to the right customer.",
            },
          ],
        },
        {
          title: "Deals and quotations",
          summary:
            "Qualified leads move through a 9-stage deal pipeline, and every quote is costed and approved before it reaches the customer.",
          flow: [
            "Quotation",
            "Cost estimate",
            "Pricing and margin",
            "Approval",
            "Proforma invoice",
          ],
          capabilities: [
            {
              title: "Deal pipeline",
              description:
                "A 9-stage deal pipeline in Zoho CRM shows where every opportunity stands.",
            },
            {
              title: "Costed quotations",
              description:
                "Each quotation is costed, then priced with its margin worked out, all in the same workflow.",
            },
            {
              title: "Approval and proforma invoice",
              description:
                "A quote is approved before it goes out, and an approved quote becomes a proforma invoice.",
            },
          ],
        },
        {
          title: "Orders, finance and stock",
          summary:
            "Confirmed orders are invoiced and followed through to payment, against live stock of raw material and finished goods.",
          capabilities: [
            {
              title: "Invoicing and payments",
              description:
                "Confirmed orders are connected to Zoho Books for invoicing and payment tracking.",
            },
            {
              title: "Raw-material and finished-goods stock",
              description:
                "Zoho Inventory tracks the raw materials going into production and the finished goods ready to ship.",
            },
          ],
        },
        {
          title: "Job cards",
          summary:
            "Each sales order becomes a job card that tells the production floor exactly what to make.",
          capabilities: [
            {
              title: "Job cards from sales orders",
              description:
                "A sales order automatically generates its job card in Zoho Creator, so order details are never re-entered for production.",
            },
            {
              title: "Specifications and composition",
              description:
                "Each job card carries the product specifications, raw-material composition and quality parameters for the order.",
            },
            {
              title: "Approvals",
              description: "Job cards are approved before production starts.",
            },
            {
              title: "Product code matching",
              description:
                "The job card's specifications are matched to the right product code automatically.",
            },
          ],
        },
        {
          title: "Production floor",
          summary:
            "Every lot is tracked step by step from dyeing to dispatch, so its full history is on record.",
          flow: [
            "Dyeing",
            "Blend advice",
            "Spinning",
            "Lot control",
            "Production",
            "Packing",
            "Dispatch",
          ],
          capabilities: [
            {
              title: "Dyeing and blend advice",
              description:
                "Dyeing is recorded against the job card, followed by the blend advice that sets the lot's fibre mix.",
            },
            {
              title: "Spinning and lot control",
              description:
                "Each spinning lot has a lot control card holding its raw-material blend and the machine settings for every passage.",
            },
            {
              title: "Production, packing and dispatch",
              description:
                "Daily production is reported by shift and section, and packing and dispatch are recorded against the same lot.",
            },
            {
              title: "Production tracking",
              description:
                "A dashboard shows daily output, dispatch, efficiency and waste, and how many records sit at each stage.",
            },
          ],
          images: [
            {
              src: `${millImages}/dyeing-blend-advice.jpg`,
              alt: "Two-step form: a dyeing step with blend advice number, dyeing date, quantity and remarks, then a blend advice step with date, lot number, job card number and party name",
              width: 1532,
              height: 752,
              caption: `Dyeing recorded against a blend advice, then the blend advice itself. ${SAMPLE_DATA}`,
            },
            {
              src: `${millImages}/lot-control-card.jpg`,
              alt: "Lot control card for a spinning lot showing count, blend, product code and shade, a table of fibre and wool quantities and percentages, and machine settings for pre-combing and re-combing passages",
              width: 1600,
              height: 622,
              caption: `A lot control card with the raw-material blend and the pre-combing and re-combing settings. ${SAMPLE_DATA}`,
            },
            {
              src: `${millImages}/daily-production-report.jpg`,
              alt: "Daily production report form with spinning lot number, date, shift, count and blend, tabs for ring frame, preparatory, spinning, post spinning, packing and dispatch, and a ring frame production table",
              width: 1600,
              height: 806,
              caption: `The daily production report: load a lot, then record each section's output for the shift. ${SAMPLE_DATA}`,
            },
          ],
        },
        {
          title: "Quality assurance",
          summary:
            "Quality data is captured at every stage and compared against standards and earlier lots.",
          capabilities: [
            {
              title: "Stage-wise quality data",
              description:
                "A dedicated QA module records quality results at each production stage.",
            },
            {
              title: "Lot Master",
              description:
                "A Lot Master report brings each lot's quality results together.",
            },
            {
              title: "Comparison reports",
              description:
                "Reports compare a lot's results against the quality standards and against previous production lots.",
            },
          ],
        },
      ],

      stack: [
        {
          name: "Zoho CRM",
          purpose:
            "Lead capture, contacts and accounts, the 9-stage deal pipeline and the quotation workflow.",
        },
        {
          name: "Zoho Creator",
          purpose:
            "Job cards, the production workflow from dyeing to dispatch, and the QA module.",
        },
        {
          name: "Zoho Books",
          purpose: "Invoicing and payment tracking for confirmed orders.",
        },
        {
          name: "Zoho Inventory",
          purpose: "Raw-material and finished-goods stock.",
        },
      ],

      challenges: [
        "Matching each order's specifications to the right product code automatically",
        "Following one lot through dyeing, blending, spinning, packing and dispatch",
        "Keeping sales, accounts, stock and production in step without entering data twice",
        "Comparing quality results against standards and earlier lots while production runs",
      ],

      results: [
        "Complete traceability of every order, from lead to dispatch",
        "Less duplicate data entry across sales, finance, stock and production",
        "Production tracked automatically from job card to dispatch",
        "Inventory and finance connected to confirmed orders",
        "Real-time visibility of quality at every stage",
      ],
    },
  },
  {
    slug: "zoho-portfolio-accounting-system",
    title: "Zoho-Powered Portfolio Accounting System for a PMS Firm",
    category: "Fintech / Zoho",
    description:
      "We helped an Indian PMS firm stop relying on an outsourced fund accounting provider by building its own portfolio accounting system on Zoho.",
    technologies: ["Zoho Catalyst", "Zoho CRM", "Zoho Books", "Zoho Analytics"],
    image: `${pmsImages}/dashboard.png`,
    imageAlt:
      "Portfolio dashboard showing total assets, strategies, accounts, month-to-date inflow and outflow, and assets under management by strategy",
    imageWidth: 3520,
    imageHeight: 1620,
    imageCaption: `Assets under management by strategy, with month-to-date inflow and outflow. ${SAMPLE_DATA}`,
    // The cover shows figures, and a share card cannot carry the sample-data
    // caption, so social cards use a screen with no figures on it.
    socialImage: {
      src: `${pmsImages}/transaction-upload.png`,
      alt: "Transaction upload screen with a panel mapping a deal allocation file's column headings to the five required fields, all marked as mapped",
      width: 3760,
      height: 1618,
    },
    year: "2025",
    client: "Portfolio Management Services firm, India",
    role: "Full-stack development",
    updatedAt: "2026-12-30",
    caseStudy: {
      context:
        "The firm outsourced its fund accounting. Every day it sent its trade files to an outside provider, and could only log in to view the results.",
      problem:
        "It had no control over how its client data was processed, and it depended on the provider for every key report.",
      goal: "One in-house system that owns the full journey — data in, checks, calculations, reports and client delivery — with a single trusted record for every client portfolio.",
      solution:
        "We built a portfolio accounting system on the Zoho ecosystem. The firm now controls its client data from the day a trade happens to the day a report reaches the client: the operations team uploads, checks and reconciles each day's data itself, holdings, cash, accounting and performance are calculated from it, and reports are generated, signed and delivered from the same system.",

      stages: [
        {
          title: "Clients and securities",
          summary:
            "One shared record of every client, account and security, used by both the relationship and operations teams.",
          capabilities: [
            {
              title: "Client onboarding",
              description:
                "New client and account details are captured in Zoho CRM, so the relationship team and the operations team work from the same client information.",
            },
            {
              title: "Client and security records",
              description:
                "Master lists of clients, accounts and securities, including support for multiple client sub-accounts managed under one broker account.",
            },
            {
              title: "Onboarding forms",
              description: "Client onboarding forms through Zoho Forms.",
              status: "next-phase",
            },
          ],
          images: [
            {
              src: `${pmsImages}/update-isin.png`,
              alt: "Update ISIN screen with fields to replace a security's old ISIN with a new one, and to apply a new security code and name",
              width: 3520,
              height: 1620,
              caption:
                "Updating a security's ISIN, code and name in the security records.",
            },
          ],
        },
        {
          title: "Daily data in and checks",
          summary:
            "Each day's files come straight into the system, and nothing reaches client records until it has been checked and reconciled.",
          capabilities: [
            {
              title: "Daily trade upload",
              description:
                "The operations team uploads the day's trade file directly into the system, replacing the old practice of sending files to an outside provider.",
            },
            {
              title: "Upfront file checks",
              description:
                "Every file is checked before it is accepted, and staff are told exactly what to fix, so bad data never enters client records.",
            },
            {
              title: "Custodian reconciliation",
              description:
                "The firm's trades are matched against the custodian's records for both resident and non-resident (NRE/NRO) clients. Nothing is posted until every difference is resolved.",
            },
            {
              title: "Audit trail",
              description:
                "Every uploaded file is saved and can be downloaded again, giving compliance and auditors a clear history of what was received and when.",
            },
            {
              title: "Daily market prices",
              description:
                "Daily stock exchange prices are uploaded so every portfolio is valued at the current market price.",
            },
            {
              title: "Bank and capital movements",
              description:
                "Bank statements and client money in and out — new investments, top-ups and withdrawals — are uploaded and matched automatically, with unmatched items flagged for review.",
            },
          ],
          images: [
            {
              src: `${pmsImages}/transaction-upload.png`,
              alt: "Transaction upload screen with a panel mapping a deal allocation file's column headings to the five required fields, all marked as mapped",
              width: 3760,
              height: 1618,
              caption:
                "Uploading a deal allocation file, with its column headings mapped to the fields the system stores.",
            },
          ],
        },
        {
          title: "Portfolio and accounting engine",
          summary:
            "Holdings, cash, accounting, tax and performance stay accurate after every trade and every corporate action.",
          capabilities: [
            {
              title: "Client holdings",
              description:
                "Each client's holdings, average cost, market value and profit or loss stay accurate after every trade.",
            },
            {
              title: "Historical view",
              description:
                "Holdings can be viewed as of any past date, which makes audits, client queries and month-end reviews simple.",
            },
            {
              title: "Corporate actions",
              description:
                "Stock splits, bonus shares, dividends, mergers and demergers are applied to every affected client automatically.",
            },
            {
              title: "Review before changes",
              description:
                "Staff preview exactly which clients a corporate action will affect before confirming it, which prevents costly mistakes across many accounts.",
            },
            {
              title: "Client cash tracking",
              description:
                "A passbook-style cash balance for every client, updated automatically as trades are recorded.",
            },
            {
              title: "Accounting and tax",
              description:
                "Daily portfolio value (NAV), double-entry accounting, trial balance, profit and loss, and balance sheet in Zoho Books, plus TDS and short-term and long-term capital gains classification.",
            },
            {
              title: "Performance reporting",
              description:
                "Client returns calculated using industry-standard methods (TWRR and XIRR) and compared against market benchmarks such as the BSE 500.",
            },
            {
              title: "Reliability for growing portfolios",
              description:
                "Processing was made faster and more dependable so large client books update on time, and staff are always told if a task did not complete.",
            },
            {
              title: "Fee management",
              description:
                "Management, custody, audit, account opening and performance fees (on a high-watermark basis) calculated in-house, verified against third-party figures, and invoiced to clients through Zoho Books.",
              status: "next-phase",
            },
          ],
        },
        {
          title: "Insight and reporting",
          summary:
            "Operations and leadership see activity, holdings and assets under management, and every standard report is one click away.",
          capabilities: [
            {
              title: "Business dashboard",
              description:
                "A quick view of overall activity, holdings and recent trades, with drill-down into any client's portfolio and trade history.",
            },
            {
              title: "Management insights",
              description:
                "Zoho Analytics dashboards give leadership a view of assets under management, strategies, accounts, and money coming in and going out.",
            },
            {
              title: "Reports and exports",
              description:
                "One-click reports for client holdings, transactions, cash statements, client lists and corporate actions, with alerts when each report is ready.",
            },
            {
              title: "Client reports and data requests",
              description:
                "32 ready-made report types (portfolio, performance, capital, financial statements, tax and compliance) and 17 on-request data pulls, delivered as Excel or by email.",
            },
          ],
          images: [
            {
              src: `${pmsImages}/dashboard.png`,
              alt: "Dashboard with total assets, number of strategies and accounts, month-to-date inflow and outflow, and a table of assets under management by strategy",
              width: 3520,
              height: 1620,
              caption: `Assets under management by strategy, with month-to-date inflow and outflow. ${SAMPLE_DATA}`,
            },
          ],
        },
        {
          title: "Client delivery and service",
          summary:
            "Signed statements, scheduled client and regulatory reports, and team alerts go out without anyone assembling them by hand.",
          capabilities: [
            {
              title: "Signed documents",
              description:
                "Audited statements are digitally signed through Zoho Sign and stored in a searchable document library in Zoho WorkDrive.",
            },
            {
              title: "Scheduled client and regulatory delivery",
              description:
                "Daily end-of-day and cash reports, SEBI reports, monthly and quarterly profit and loss and balance sheets, and annual reports are sent automatically by email through Zoho ZeptoMail.",
            },
            {
              title: "Team alerts and automation",
              description:
                "Zoho Flow connects the Zoho apps, and Zoho Cliq alerts the operations team when daily processing finishes or needs attention.",
            },
            {
              title: "Client service",
              description:
                "Client questions and report requests handled through Zoho Desk, linked to each client's CRM record.",
              status: "next-phase",
            },
          ],
        },
      ],

      stack: [
        {
          name: "Zoho Catalyst",
          purpose: "Application platform for the portfolio accounting system.",
        },
        {
          name: "Zoho CRM",
          purpose:
            "Client and account onboarding, shared by the relationship and operations teams.",
        },
        {
          name: "Zoho Books",
          purpose:
            "Daily NAV, double-entry accounting, trial balance, profit and loss, and balance sheet.",
        },
        {
          name: "Zoho Analytics",
          purpose:
            "Leadership dashboards for assets under management, strategies, accounts and money in and out.",
        },
        { name: "Zoho Sign", purpose: "Digital signatures on audited statements." },
        { name: "Zoho WorkDrive", purpose: "Searchable library of signed documents." },
        {
          name: "Zoho ZeptoMail",
          purpose: "Scheduled email delivery of client reports and SEBI reports.",
        },
        { name: "Zoho Flow", purpose: "Connects the Zoho apps to each other." },
        {
          name: "Zoho Cliq",
          purpose:
            "Alerts the operations team when daily processing finishes or needs attention.",
        },
        {
          name: "Zoho Desk",
          purpose:
            "Client questions and report requests, linked to each client's CRM record.",
          status: "next-phase",
        },
        { name: "Zoho Forms", purpose: "Client onboarding forms.", status: "next-phase" },
      ],

      challenges: [
        "Reconciling trades against custodian records for resident and NRE/NRO clients before anything is posted",
        "Applying corporate actions across many client accounts without costly mistakes",
        "Keeping large client books updated on time as portfolios grow",
        "Stopping bad data at upload, before it can reach client records",
      ],

      results: [
        "The firm no longer relies on an outsourced fund accounting provider",
        "It controls its client data from the day a trade happens to the day a report reaches the client",
        "Every uploaded file is kept, giving compliance and auditors a clear history",
        "32 ready-made report types and 17 on-request data pulls",
        "Daily, monthly, quarterly and annual client and SEBI reports delivered automatically",
      ],
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
