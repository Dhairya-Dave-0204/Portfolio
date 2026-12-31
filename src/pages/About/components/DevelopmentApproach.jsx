import Section from '@/components/common/Section'
import { approachIntro, principles } from '@/data/about'

export default function DevelopmentApproach() {
  return (
    <Section title="How I approach development">
      <p>{approachIntro}</p>
      <ol className="mt-6 divide-y divide-line">
        {principles.map(({ title, description }, index) => (
          <li key={title} className="flex gap-4 py-4">
            <span aria-hidden="true" className="font-mono text-sm text-acc">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h3>{title}</h3>
              <p className="mt-2 text-mute">{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
