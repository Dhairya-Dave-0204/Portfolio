import Section from '@/components/common/Section'
import { achievements } from '@/data/achievements'

export default function Achievements() {
  return (
    <Section title="Milestones & achievements">
      <div className="divide-y divide-line">
        {achievements.map(({ id, title, category, description }) => (
          <article key={id} className="py-4 first:pt-0">
            <p className="font-mono text-xs text-mute">{category}</p>
            <h3 className="mt-2">{title}</h3>
            <p className="mt-2 text-mute">{description}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
