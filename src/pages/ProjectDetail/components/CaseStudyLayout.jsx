import { getNextProject } from '@/data/projects'
import InternalLink from '@/components/common/InternalLink'
import CaseStudyHeader from './CaseStudyHeader'
import CaseStudyNavigation from './CaseStudyNavigation'
import CaseStudyContent, { buildSections } from './CaseStudyContent'

export default function CaseStudyLayout({ project, caseStudy }) {
  const sections = buildSections(project, caseStudy)
  const showNavigation = sections.length >= 5
  const next = getNextProject(project.slug)
  return <>
    <CaseStudyHeader project={project} />
    <div className={`wrap pb-12 grid gap-8 ${showNavigation ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]' : ''}`}>
      {showNavigation && <CaseStudyNavigation sections={sections} />}
      <CaseStudyContent sections={sections} />
    </div>
    <div className="wrap pb-16 flex flex-wrap justify-between gap-4 border-t border-line">
      <InternalLink to="/projects">← All projects</InternalLink>
      {next && <InternalLink to={`/projects/${next.slug}`}>Next project: {next.name}</InternalLink>}
    </div>
  </>
}
