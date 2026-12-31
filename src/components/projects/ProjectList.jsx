import ProjectCard from './ProjectCard'
export default function ProjectList({ projects }) {
  return projects.map((project) => <ProjectCard key={project.slug} project={project} />)
}
