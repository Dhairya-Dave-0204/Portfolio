import Section from '@/components/common/Section'
import { leadershipIntro, volunteering } from '@/data/personal'

export default function Leadership() {
  return (
    <Section title="Leadership & volunteering">
      <p>{leadershipIntro}</p>
      <div className="mt-6 divide-y divide-line">
        {volunteering.map(({ organization, role, period, description }) => (
          <article key={organization} className="py-4 first:pt-0">
            <p className="font-mono text-xs text-mute">{period}</p>
            <h3 className="mt-2">{organization}</h3>
            <p className="text-acc">{role}</p>
            <p className="mt-2">{description}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
