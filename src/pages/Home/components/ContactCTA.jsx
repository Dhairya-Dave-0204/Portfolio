import { Link } from 'react-router-dom'
import Section from '@/components/common/Section'
import ExternalLink from '@/components/common/ExternalLink'
import { profile } from '@/data/profile'
export default function ContactCTA() {
  return (
    <Section title="Let's build something meaningful">
      <p>
        I'd like to hear about opportunities, collaborations and interesting technical problems.
      </p>
      <Link className="btn mr-6 mt-6" to="/contact">
        Contact me
      </Link>
      <a className="link mr-6" href={`mailto:${profile.email}`}>
        Email me
      </a>
      <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
    </Section>
  )
}
