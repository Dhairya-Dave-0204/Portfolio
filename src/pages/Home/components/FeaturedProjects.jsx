import InternalLink from "@/components/common/InternalLink";
import Section from "@/components/common/Section";
import ProjectList from "@/components/projects/ProjectList";
import { getFeaturedProjects } from "@/data/projects";
export default function FeaturedProjects() {
  return (
    <Section title="Selected work">
      <ProjectList projects={getFeaturedProjects()} variant="featured" />
      <InternalLink to="/projects">Explore all projects</InternalLink>
    </Section>
  );
}
