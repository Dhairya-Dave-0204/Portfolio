import { Link } from 'react-router-dom'
import BrandMark from '@/components/common/BrandMark'
import ExternalLink from '@/components/common/ExternalLink'
import { profile } from '@/data/profile'
import NavLinks from './NavLinks'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap py-8 flex flex-wrap items-center gap-6">
        <BrandMark />
        <span className="text-mute">{profile.tagline}</span>
        <NavLinks />
        <Link to="/skills">Skills</Link>
        <ExternalLink href={profile.github}>GitHub</ExternalLink>
        <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
        <a href={`mailto:${profile.email}`}>Email</a>
        <button onClick={() => window.scrollTo({ top: 0 })}>Back to top</button>
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
      </div>
    </footer>
  )
}
