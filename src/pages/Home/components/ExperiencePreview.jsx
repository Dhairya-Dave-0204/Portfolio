import Section from "@/components/common/Section";
import InternalLink from "@/components/common/InternalLink";
import ExperienceList from "@/components/experience/ExperienceList";
import { experience } from "@/data/experience";
export default function ExperiencePreview() {
  return (
    <Section title="Experience">
      <ExperienceList items={experience} />
      <InternalLink to="/experience">View full experience</InternalLink>
    </Section>
  );
}
