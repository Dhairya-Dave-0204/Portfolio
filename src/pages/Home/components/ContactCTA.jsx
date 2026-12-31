import { Link } from "react-router-dom";
import Section from "@/components/common/Section";
import ExternalLink from "@/components/common/ExternalLink";
import { profile } from "@/data/profile";
export default function ContactCTA() {
  return (
    <Section title="Have something in mind?">
      <p>
        I'm always interested in meaningful projects, new opportunities and
        conversations about technology. Whether you have an idea, a technical
        challenge or simply want to connect, I'd love to hear from you.
      </p>
      <Link className="btn mr-6 mt-6" to="/contact">
        Get in touch
      </Link>
      <a className="link mr-6" href={`mailto:${profile.email}`}>
        Email me
      </a>
      <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
    </Section>
  );
}
