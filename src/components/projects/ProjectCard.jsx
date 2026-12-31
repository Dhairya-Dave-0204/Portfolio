import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import InternalLink from '@/components/common/InternalLink'
import { PENDING_MESSAGE } from '@/data/projects'

export default function ProjectCard({ project }) {
  const { slug, name, category, status, summary, technologies, flagship, architecture } = project
  const meta = [category, status].filter(Boolean).join(' / ')
  return (
    <article className={`border-b border-line py-8 ${flagship ? 'bg-alt px-6' : ''}`}>
      {meta && <p className="font-mono text-xs text-mute">{meta}</p>}
      <h3 className={flagship ? '!text-5xl my-3' : 'my-2'}>
        <Link to={`/projects/${slug}`}>{name}</Link>
      </h3>
      <p className="max-w-xl text-mute">{summary || PENDING_MESSAGE}</p>
      {technologies.length > 0 && (
        <p className="mt-3 font-mono text-xs">{technologies.join(', ')}</p>
      )}
      {architecture && (
        <figure className="mt-6">
          <div className="flex flex-wrap items-center gap-3 font-mono text-sm">
            {architecture.map((layer, i) => (
              <Fragment key={layer}>
                {i > 0 && <span className="h-px w-8 bg-acc" />}
                <span className="border border-line p-3">{layer}</span>
              </Fragment>
            ))}
          </div>
          <figcaption className="mt-2 text-xs text-mute">
            Conceptual architecture, not a screenshot
          </figcaption>
        </figure>
      )}
      <InternalLink to={`/projects/${slug}`}>Read the case study</InternalLink>
    </article>
  )
}
