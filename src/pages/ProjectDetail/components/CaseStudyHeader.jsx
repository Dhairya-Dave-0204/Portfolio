import InternalLink from '@/components/common/InternalLink'
import ExternalLink from '@/components/common/ExternalLink'
import ProjectMeta from '@/components/projects/ProjectMeta'

export default function CaseStudyHeader({ project }) {
  return <header className="wrap py-16 space-y-5">
    <InternalLink to="/projects">← All projects</InternalLink>
    {project.featured && <p className="font-mono text-xs uppercase text-acc">Featured project</p>}
    <h1>{project.name}</h1>
    {project.tagline && <p className="text-xl text-acc">{project.tagline}</p>}
    <p className="max-w-2xl text-lg text-mute">{project.summary}</p>
    <ProjectMeta project={project} variant="detail" />
    <div className="flex flex-wrap gap-2">
      {project.links?.github && <ExternalLink href={project.links.github}>Repository</ExternalLink>}
      {project.links?.live && <ExternalLink href={project.links.live}>Live demo</ExternalLink>}
    </div>
  </header>
}
