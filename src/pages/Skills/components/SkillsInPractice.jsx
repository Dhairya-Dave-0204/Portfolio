import Section from "@/components/common/Section";
import InternalLink from "@/components/common/InternalLink";
import { skillsInPractice } from "@/data/skills";

export default function SkillsInPractice() {
  return (
    <Section title="Skills in practice">
      <p>
        The technologies I work with are best understood through the things I've
        built.
      </p>
      <div className="mt-4 divide-y divide-line">
        {skillsInPractice.map((project) => (
          <article key={project.slug} className="py-5">
            <p className="text-sm text-mute">{project.category}</p>
            <h3>
              <InternalLink to={`/projects/${project.slug}`}>
                {project.name}
              </InternalLink>
              {project.related?.map(({ slug, name }) => (
                <span key={slug}>
                  {" "}
                  &amp;{" "}
                  <InternalLink to={`/projects/${slug}`}>{name}</InternalLink>
                </span>
              ))}
            </h3>
            <p className="mt-2">{project.description}</p>
            <p className="mt-3 text-sm text-mute">{project.technologies}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
