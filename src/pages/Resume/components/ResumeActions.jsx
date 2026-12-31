import { FileText, Download, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export default function ResumeActions() {
  return (
    <section aria-label="Resume document" className="border-y border-line py-6">
      <div className="flex items-center gap-4">
        <div className="bg-alt p-4 text-acc">
          <FileText size={32} aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-2xl">{profile.name}</h2>
          <p className="text-acc">{profile.role}</p>
          <p className="text-sm text-mute">PDF document · 215 KB</p>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <a
          className="btn !inline-flex items-center gap-2"
          href={profile.resume}
          download="Dhairya_Dave_Resume.pdf"
        >
          <Download size={18} aria-hidden="true" /> Download resume
        </a>
        <a
          className="link !inline-flex items-center gap-2"
          href={profile.resume}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open PDF in new tab <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
