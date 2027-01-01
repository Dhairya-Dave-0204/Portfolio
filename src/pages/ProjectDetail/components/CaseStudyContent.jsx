import CaseStudyDiagram from './diagrams/CaseStudyDiagram'
import CaseStudySection from './CaseStudySection'
import TechnologyStack from './TechnologyStack'
import ArchitectureOverview from './ArchitectureOverview'
import EngineeringNotes from './EngineeringNotes'

const List = ({ items }) => <ul className="list-disc pl-5 space-y-2">{items.map((item, i) => <li key={i}>{item}</li>)}</ul>
const has = items => Array.isArray(items) && items.length > 0

export function buildSections(project, study) {
  const sections = []
  const add = (id, title, content) => sections.push({ id, title, content })
  const overview = study.overview || {}
  if (overview.problem || overview.objective || overview.solution) add('overview', 'Problem & solution', <>{Object.entries({ problem: 'The problem', objective: 'Objective', solution: 'The solution' }).map(([key, title]) => overview[key] && <div key={key} className="space-y-2"><h3 className="text-xl">{title}</h3><p>{overview[key]}</p></div>)}</>)
  if (has(study.contributions)) add('contributions', 'My contributions', <List items={study.contributions} />)
  if (has(project.features)) add('features', project.status === 'In development' ? 'Current development scope' : 'Key features', <List items={project.features} />)
  if (has(study.technologyGroups)) add('technologies', 'Technology stack', <TechnologyStack groups={study.technologyGroups} />)
  else if (has(project.technologies)) add('technologies', 'Technology stack', <p>{project.technologies.join(' · ')}</p>)
  if (study.architecture?.description || has(study.architecture?.layers)) add('architecture', 'System architecture', <ArchitectureOverview architecture={study.architecture} />)
  if (has(study.workflows)) add('workflows', 'Application workflows', <>{study.workflows.map(workflow => <div key={workflow.title} className="space-y-2"><h3 className="text-xl">{workflow.title}</h3><ol className="list-decimal pl-5 space-y-2">{workflow.steps.map((step, i) => <li key={i}>{step}</li>)}</ol></div>)}{study.diagrams?.workflows?.map(name => <CaseStudyDiagram key={name} name={name} />)}</>)
  if (has(study.decisions)) add('decisions', 'Engineering decisions', <><EngineeringNotes notes={study.decisions} />{study.diagrams?.decisions?.map(name => <CaseStudyDiagram key={name} name={name} />)}</>)
  if (has(study.challenges)) add('challenges', 'Challenges & solutions', <EngineeringNotes notes={study.challenges} />)
  if (study.methodology?.description || has(study.methodology?.steps)) add('methodology', 'ML methodology', <>{study.methodology.description && <p>{study.methodology.description}</p>}{has(study.methodology.steps) && <List items={study.methodology.steps} />}</>)
  for (const [key, title] of [['outcomes','Outcomes'],['limitations','Limitations'],['futureImprovements','Future improvements']]) if (has(study[key])) add(key, title, <List items={study[key]} />)
  if (has(project.plannedFeatures)) add('planned-scope', 'Planned & evolving scope', <List items={project.plannedFeatures} />)
  if (has(project.images)) add('visuals', 'Visuals', <>{project.images.map(({ src, alt, caption }) => <figure key={src}><img src={src} alt={alt} loading="lazy" className="max-w-full" />{caption && <figcaption className="text-sm text-mute">{caption}</figcaption>}</figure>)}</>)
  return sections
}

export default function CaseStudyContent({ sections }) {
  return <div className="min-w-0">{sections.map(({ id, title, content }) => <CaseStudySection key={id} id={id} title={title}>{content}</CaseStudySection>)}</div>
}
