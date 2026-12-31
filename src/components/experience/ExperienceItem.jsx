import InternalLink from "@/components/common/InternalLink";

export default function ExperienceItem({ item, full = false }) {
  const {
    role,
    company,
    period,
    summary,
    current,
    overview,
    points,
    projects,
    technologies,
  } = item;

  return (
    <article
      className={
        full
          ? "border-b border-line pb-10 mb-10"
          : "border-b border-line pb-6 mb-6"
      }
    >
      <p className="font-mono text-xs text-mute">{period}</p>
      <h3>{company}</h3>
      <p className="text-acc">{role}</p>
      {full ? (
        <>
          {current && (
            <p className="mt-2 font-mono text-xs text-acc">Current role</p>
          )}
          <p className="mt-4 text-mute">{overview}</p>
          <h4 className="mt-6 font-display font-bold">Key contributions</h4>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-mute">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <h4 className="mt-6 font-display font-bold">Key projects</h4>
          <div className="mt-3 space-y-4">
            {projects.map(({ name, description, to }) => (
              <div key={name}>
                <h5 className="font-medium">{name}</h5>
                <p className="mt-1 text-sm text-mute">{description}</p>
                {to && <InternalLink to={to}>View project</InternalLink>}
              </div>
            ))}
          </div>
          <h4 className="mt-6 font-display font-bold">Technologies</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <li
                key={technology}
                className="border border-line px-2 py-1 font-mono text-xs text-mute"
              >
                {technology}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="mt-2 text-mute">{summary}</p>
      )}
    </article>
  );
}
