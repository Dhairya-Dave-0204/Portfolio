import ProjectCard from "./ProjectCard";

export default function ProjectList({ projects, variant = "catalog" }) {
  return projects.map((project) => (
    <ProjectCard key={project.slug} project={project} variant={variant} />
  ));
}
