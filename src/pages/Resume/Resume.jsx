import PageHeader from "@/components/common/PageHeader";
import InternalLink from "@/components/common/InternalLink";
import { profile } from "@/data/profile";
import ResumeActions from "./components/ResumeActions";
import ResumePreview from "./components/ResumePreview";

export default function Resume() {
  return (
    <>
      <PageHeader title="Resume">{profile.resumeSummary}</PageHeader>
      <div className="wrap pb-16">
        <ResumeActions />
        <ResumePreview />
        <section className="mt-8 border-t border-line pt-6">
          <h2 className="text-2xl">Want to discuss my experience?</h2>
          <InternalLink to="/contact">Get in touch</InternalLink>
        </section>
      </div>
    </>
  );
}
