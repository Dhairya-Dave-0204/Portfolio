import PageHeader from "@/components/common/PageHeader";
import InternalLink from "@/components/common/InternalLink";
import ExperienceList from "@/components/experience/ExperienceList";
import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <>
      <PageHeader title="Experience">
        My professional journey has taken me from building user interfaces to
        developing full-stack applications and working with machine learning
        systems. Each experience has shaped how I approach software development,
        collaborate with teams and solve practical problems.
      </PageHeader>
      <div className="wrap max-w-4xl pb-16">
        <ExperienceList items={experience} full />
        <section aria-labelledby="experience-next">
          <h2 id="experience-next">See what I've built.</h2>
          <p className="mt-4 text-mute">
            Explore the projects behind my technical experience, or view my
            resume for a concise overview of my professional background.
          </p>
          <div className="flex flex-wrap gap-x-6">
            <InternalLink to="/projects">Explore projects</InternalLink>
            <InternalLink to="/resume">View resume</InternalLink>
          </div>
        </section>
      </div>
    </>
  );
}
