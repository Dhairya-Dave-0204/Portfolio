import { Link } from "react-router-dom";
import BrandMark from "@/components/common/BrandMark";
import ExternalLink from "@/components/common/ExternalLink";
import { profile } from "@/data/profile";
import { philosophy } from "@/data/personal";
import { commandPages } from "@/config/navigation";
export default function Footer() {
  const explore = commandPages.filter(
    ({ to }) => to !== "/" && to !== "/contact",
  );
  return (
    <footer className="border-t border-line">
      <div className="wrap py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Link to="/" aria-label="Home" className="text-3xl">
              <BrandMark />
            </Link>
            <p className="mt-3 font-medium">{profile.name}</p>
            <p className="text-sm text-mute">{profile.role}</p>
            <p className="mt-2 text-sm text-acc">{profile.tagline}</p>
          </div>
          <nav
            aria-label="Footer explore"
            className="flex flex-col items-start gap-2 text-sm"
          >
            <p className="font-mono text-xs text-mute mb-1">EXPLORE</p>
            {explore.map(({ label, to }) => (
              <Link key={to} to={to}>
                {to === "/projects" ? "Projects" : label}
              </Link>
            ))}
          </nav>
          <nav
            aria-label="Footer connect"
            className="flex flex-col items-start gap-2 text-sm"
          >
            <p className="font-mono text-xs text-mute mb-1">CONNECT</p>
            <ExternalLink href={profile.github}>GitHub</ExternalLink>
            <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
            <a href={`mailto:${profile.email}`}>Email</a>
            <Link to="/contact">Contact</Link>
          </nav>
        </div>
        <p className="mt-8 font-mono text-sm text-acc">{philosophy}</p>
        <div className="mt-5 pt-5 border-t border-line flex flex-wrap justify-between gap-3 text-xs text-mute">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <button
            className="cursor-pointer"
            onClick={() => window.scrollTo({ top: 0 })}
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
