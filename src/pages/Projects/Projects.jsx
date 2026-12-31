import { useState } from "react";
import PageHeader from "@/components/common/PageHeader";
import InternalLink from "@/components/common/InternalLink";
import ProjectList from "@/components/projects/ProjectList";
import { projectFilters, getFilteredProjects } from "@/data/projects";
import ProjectFilters from "./components/ProjectFilters";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const projects = getFilteredProjects(filter);
  const counts = Object.fromEntries(
    projectFilters.map((option) => [
      option,
      getFilteredProjects(option).length,
    ]),
  );
  return (
    <>
      <PageHeader title="Projects">
        A collection of things I've built, contributed to and experimented with.
        From complete web applications to machine learning workflows, each
        project reflects a different part of how I approach technology and solve
        problems.
      </PageHeader>
      <div className="wrap pb-16">
        <ProjectFilters
          options={projectFilters}
          counts={counts}
          value={filter}
          onChange={setFilter}
        />
        <p className="mt-3 text-sm text-mute" role="status">
          Showing {projects.length} of {counts.All} projects
        </p>
        <ProjectList projects={projects} variant="catalog" />
        <section className="mt-10">
          <h2>Interested in building something together?</h2>
          <p className="mt-2 text-mute">
            I'm always open to discussing interesting ideas, technical
            challenges and new opportunities.
          </p>
          <InternalLink to="/contact">Get in touch</InternalLink>
        </section>
      </div>
    </>
  );
}
