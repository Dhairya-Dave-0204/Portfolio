import { useParams } from "react-router-dom";
import PageHeader from "@/components/common/PageHeader";
import Section from "@/components/common/Section";
import InternalLink from "@/components/common/InternalLink";
import ExternalLink from "@/components/common/ExternalLink";
import ProjectMeta from "@/components/projects/ProjectMeta";
import NotFound from "@/pages/NotFound/NotFound";
import {
  getNextProject,
  getProjectBySlug,
  PENDING_MESSAGE,
} from "@/data/projects";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  if (!project) return <NotFound />;

  const {
    name,
    status,
    summary,
    technologies,
    features,
    links,
    images,
    plannedFeatures = [],
  } = project;
  const next = getNextProject(slug);

  return (
    <>
      <PageHeader title={name}>{summary || PENDING_MESSAGE}</PageHeader>
      <Section title="Overview">
        <ProjectMeta project={project} variant="detail" />
        {technologies.length > 0 && (
          <p className="font-mono text-sm mt-3">{technologies.join(", ")}</p>
        )}
        {links.github && (
          <ExternalLink href={links.github}>Repository</ExternalLink>
        )}
        {links.live && <ExternalLink href={links.live}>Live demo</ExternalLink>}
      </Section>
      {features.length > 0 && (
        <Section
          title={
            status === "In development"
              ? "Current development scope"
              : "Key features"
          }
        >
          <ul className="list-disc pl-5 space-y-2">
            {features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </Section>
      )}
      {plannedFeatures.length > 0 && (
        <Section title="Planned & evolving scope">
          <ul className="list-disc pl-5 space-y-2">
            {plannedFeatures.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </Section>
      )}
      {images.length > 0 && (
        <Section title="Visuals">
          {images.map(({ src, alt }) => (
            <img
              key={src}
              src={src}
              alt={alt}
              loading="lazy"
              className="max-w-full mb-6"
            />
          ))}
        </Section>
      )}
      <div className="wrap pb-16">
        <InternalLink to={`/projects/${next.slug}`}>
          Next project: {next.name}
        </InternalLink>
      </div>
    </>
  );
}
