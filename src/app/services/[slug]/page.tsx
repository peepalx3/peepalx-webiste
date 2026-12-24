import { Check } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { CtaSection } from "@/components/sections/CtaSection";
import { TechnologyBadge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section } from "@/components/ui/Section";
import { getProjectBySlug } from "@/data/projects";
import { getServiceBySlug, services } from "@/data/services";
import { createMetadata } from "@/lib/seo/metadata";
import { serviceSchema } from "@/lib/seo/structured-data";
import type { Project } from "@/types";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** One static page per service. Adding a service to `src/data/services.ts` adds its page. */
export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return createMetadata({
      title: "Service not found",
      description: "This service does not exist.",
      path: `/services/${slug}`,
      noIndex: true,
    });
  }

  return createMetadata({
    title: service.pageTitle,
    description: service.pageDescription,
    path: `/services/${service.slug}`,
  });
}

/**
 * A single service on its own URL, so each can rank for what people search for
 * (for example "Zoho CRM development"). The overview at /services still lists
 * all six; this page goes deeper on one and links to the delivered work that
 * shows it. Everything here comes from `src/data/services.ts`.
 */
export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) notFound();

  const relatedProjects = service.relatedProjects
    .map((projectSlug) => getProjectBySlug(projectSlug))
    .filter((project): project is Project => project !== undefined);
  const otherServices = services.filter((other) => other.slug !== service.slug);

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.slug}` },
  ];

  return (
    <>
      <PageHeader
        title={service.pageTitle}
        description={service.summary}
        breadcrumbs={breadcrumbs}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <div>
            <p className="max-w-[62ch] text-lead text-muted">{service.description}</p>

            <h2 className="mt-12 text-h3 font-semibold text-ink">Who this is for</h2>
            <p className="mt-3 max-w-[62ch] leading-relaxed text-muted">
              {service.audience}
            </p>
          </div>

          <div>
            <h2 className="text-h3 font-semibold text-ink">What it includes</h2>
            <ul className="mt-5 flex flex-col gap-3.5">
              {service.capabilities.map((capability) => (
                <li
                  key={capability}
                  className="flex items-start gap-3 text-[0.9375rem] leading-snug text-ink-soft"
                >
                  <span className="mt-px inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-soft">
                    <Check
                      aria-hidden="true"
                      strokeWidth={2.5}
                      className="size-3 text-accent"
                    />
                  </span>
                  {capability}
                </li>
              ))}
            </ul>

            <h2 className="mt-10 font-sans text-sm font-semibold text-ink">Built with</h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {service.technologies.map((technology) => (
                <TechnologyBadge key={technology}>{technology}</TechnologyBadge>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {relatedProjects.length > 0 ? (
        <Section tone="tint" bordered>
          <h2 className="text-h2 font-semibold text-ink">
            {service.title} in delivered work
          </h2>
          <ul className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2">
            {relatedProjects.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section bordered spacing="tight">
        <h2 className="text-h3 font-semibold text-ink">Other services</h2>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
          {otherServices.map((other) => (
            <li key={other.slug}>
              <Link
                href={`/services/${other.slug}`}
                className="inline-flex min-h-11 items-center text-sm text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink"
              >
                {other.title}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/services"
              className="inline-flex min-h-11 items-center text-sm text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink"
            >
              All services
            </Link>
          </li>
        </ul>
      </Section>

      <CtaSection
        title={`Need ${service.title.toLowerCase()}?`}
        description="Describe the problem, rough detail is fine. We reply with our reading of it and a suggested first step."
        secondary={{ label: "See our work", href: "/work" }}
      />

      <JsonLd data={serviceSchema(service)} />
    </>
  );
}
