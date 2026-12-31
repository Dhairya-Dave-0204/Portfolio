import Section from '@/components/common/Section'
import BeyondCode from '@/components/personal/BeyondCode'
import Hero from './components/Hero'
import AboutPreview from './components/AboutPreview'
import FeaturedProjects from './components/FeaturedProjects'
import ExperiencePreview from './components/ExperiencePreview'
import DisciplinesPreview from './components/DisciplinesPreview'
import ContactCTA from './components/ContactCTA'

export default function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <FeaturedProjects />
      <ExperiencePreview />
      <DisciplinesPreview />
      <Section title="Life beyond the screen">
        <BeyondCode />
      </Section>
      <ContactCTA />
    </>
  )
}
