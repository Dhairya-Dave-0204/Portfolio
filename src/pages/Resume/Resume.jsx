import PageHeader from '@/components/common/PageHeader'
import InternalLink from '@/components/common/InternalLink'
import ExternalLink from '@/components/common/ExternalLink'
import { profile } from '@/data/profile'
export default function Resume() {
  return (
    <>
      <PageHeader title="Resume">{profile.resumeSummary}</PageHeader>
      <div className="wrap pb-16">
        <a className="btn mr-6" href={profile.resume} download>
          Download PDF
        </a>
        <ExternalLink href={profile.resume}>Open PDF in new tab</ExternalLink>
        <InternalLink to="/contact">Contact me</InternalLink>
        <iframe
          title="Resume preview"
          src={profile.resume}
          className="hidden md:block w-full h-[80vh] mt-6 border border-line"
        />
        <p className="md:hidden mt-4 text-mute">
          On a phone, open the PDF in a new tab to read it.
        </p>
      </div>
    </>
  )
}
