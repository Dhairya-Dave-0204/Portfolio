import { useState } from 'react'
import PageHeader from '@/components/common/PageHeader'
import Section from '@/components/common/Section'
import ExternalLink from '@/components/common/ExternalLink'
import { profile } from '@/data/profile'
import ContactForm from './components/ContactForm'

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState('')
  const copyEmail = () =>
    navigator.clipboard.writeText(profile.email).then(
      () => setCopyStatus('Email copied.'),
      () => setCopyStatus('Copy failed.'),
    )
  return (
    <>
      <PageHeader title="Contact">
        For opportunities, collaborations and technical conversations.
      </PageHeader>
      <Section title="Send a message">
        <ContactForm />
      </Section>
      <Section title="Elsewhere">
        <a className="link mr-6" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <button className="link mr-6" onClick={copyEmail}>
          Copy email
        </button>
        <ExternalLink href={profile.github}>GitHub</ExternalLink>
        <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
        <p role="status">{copyStatus}</p>
      </Section>
    </>
  )
}
