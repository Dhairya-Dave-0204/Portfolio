import Section from '@/components/common/Section'
import { journey } from '@/data/about'

export default function Journey() {
  return (
    <Section title="My journey">
      <div className="space-y-4">
        {journey.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </Section>
  )
}
