import { useState } from "react";
import { Mail, Copy, Github, Linkedin, ArrowUpRight } from "lucide-react";
import InternalLink from "@/components/common/InternalLink";
import { profile } from "@/data/profile";

export default function ContactDetails() {
  const [copyStatus, setCopyStatus] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("Email copied.");
    } catch {
      setCopyStatus(
        "Could not copy automatically. Select and copy the email address instead.",
      );
    }
  }
  return (
    <section className="min-w-0" aria-labelledby="contact-details-title">
      <h2 id="contact-details-title">Let's connect.</h2>
      <p className="mt-4 text-mute">
        Feel free to reach out directly through any of these channels.
      </p>
      <div className="mt-6 border-y border-line py-5">
        <p className="flex items-center gap-2 font-semibold">
          <Mail size={20} aria-hidden="true" /> Email
        </p>
        <a className="link break-all" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div>
          <button
            type="button"
            className=" inline-flex items-center gap-2 text-sm cursor-pointer"
            onClick={copyEmail}
          >
            Copy email <Copy size={16} aria-hidden="true" />
          </button>
        </div>
        <p role="status" className="text-sm text-mute">
          {copyStatus}
        </p>
      </div>
      {[
        {
          name: "LinkedIn",
          href: profile.linkedin,
          Icon: Linkedin,
          description: "Professional opportunities and connections",
        },
        {
          name: "GitHub",
          href: profile.github,
          Icon: Github,
          description: "Repositories, code and development work",
        },
      ].map(({ name, href, Icon, description }) => (
        <div key={name} className="border-b border-line py-5">
          <a
            className="link inline-flex items-center gap-2"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon size={20} aria-hidden="true" />
            <span className="flex items-center gap-2 mt-2">
              {name} <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </a>
          <p className="text-sm text-mute">{description}</p>
        </div>
      ))}
      <InternalLink to="/resume">View my resume</InternalLink>
    </section>
  );
}
