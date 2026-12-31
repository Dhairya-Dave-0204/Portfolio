import Section from '@/components/common/Section'
import { degree, schooling } from '@/data/education'

export default function Education() {
  return (
    <Section title="Education">
      <div className="flex flex-wrap justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-mute">{degree.period}</p>
          <h3 className="mt-2">{degree.title}</h3>
          <p>{degree.specialization}</p>
          <p className="text-mute">{degree.institution}</p>
        </div>
        <div>
          <p className="font-display text-3xl text-acc">{degree.cgpa}</p>
          <p className="text-sm text-mute">CGPA / 10</p>
        </div>
      </div>
      <p className="mt-4">{degree.description}</p>
      <div className="mt-6">
        {schooling.map(({ title, institution, period }) => (
          <article key={title} className="border-t border-line py-4">
            <h3>{title}</h3>
            <p className="text-mute">{institution}</p>
            <p className="font-mono text-xs text-mute mt-1">{period}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
