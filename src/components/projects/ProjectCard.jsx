import { Fragment } from "react";
import { Link } from "react-router-dom";
import InternalLink from "@/components/common/InternalLink";
import ExternalLink from "@/components/common/ExternalLink";
import ProjectMeta from "./ProjectMeta";
import { PENDING_MESSAGE } from "@/data/projects";

export default function ProjectCard({ project, variant = "catalog" }) {
  const {
    slug,
    name,
    tagline,
    summary,
    technologies,
    flagship,
    architecture,
    links,
  } = project;
  const isFlagship = flagship && variant === "featured";
  return (
    <article
      className={`border-b border-line py-8 ${isFlagship ? "bg-alt px-6" : ""}`}
    >
      <ProjectMeta project={project} variant={variant} />
      <h3 className={isFlagship ? "!text-5xl my-3" : "my-2"}>
        <Link to={`/projects/${slug}`}>{name}</Link>
      </h3>
      {tagline && <p className="mb-2 font-medium">{tagline}</p>}
      <p className="max-w-xl text-mute">{summary || PENDING_MESSAGE}</p>
      {technologies.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
          {technologies.map((technology) => (
            <li key={technology} className="border border-line px-2 py-1">
              {technology}
            </li>
          ))}
        </ul>
      )}
      {variant === "featured" && architecture && (
        <figure className="mt-6">
          <div className="flex flex-wrap items-center gap-3 font-mono text-sm">
            {architecture.map((layer, i) => (
              <Fragment key={layer}>
                {i > 0 && <span className="h-px w-8 bg-acc" />}
                <span className="border border-line p-3">{layer}</span>
              </Fragment>
            ))}
          </div>
          <figcaption className="mt-2 text-xs text-mute">
            Conceptual architecture, not a screenshot
          </figcaption>
        </figure>
      )}
      <div className="mt-6 flex flex-wrap items-baseline gap-x-5 gap-y-2">
        <InternalLink to={`/projects/${slug}`}>Explore project</InternalLink>
        {variant === "catalog" && links.github && (
          <ExternalLink href={links.github}>Source code</ExternalLink>
        )}
        {variant === "catalog" && links.live && (
          <ExternalLink href={links.live}>Live demo</ExternalLink>
        )}
      </div>
    </article>
  );
}
