import PageHeader from '@/components/common/PageHeader'
import Section from '@/components/common/Section'
import BeyondCode from '@/components/personal/BeyondCode'
import { degree, schooling } from '@/data/education'
import { achievements } from '@/data/achievements'
import { volunteering } from '@/data/personal'

export default function About() {
  return (
    <>
      <PageHeader title="About">
        I'm an Information Technology graduate working across full-stack engineering and machine
        learning. I like building complete products, understanding how systems work and solving
        practical problems.
      </PageHeader>
      <Section title="Education">
        <h3>{degree.title}</h3>
        <p>{degree.detail}</p>
        <p className="text-mute mt-3">{schooling}</p>
      </Section>
      <Section title="Achievements">
        <ul className="list-disc pl-5 space-y-2">
          {achievements.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </Section>
      <Section title="Volunteering">
        <p>{volunteering[0]}</p>
        <p className="mt-3">{volunteering[1]}</p>
      </Section>
      <Section title="Beyond code">
        <BeyondCode />
      </Section>
    </>
  )
}
