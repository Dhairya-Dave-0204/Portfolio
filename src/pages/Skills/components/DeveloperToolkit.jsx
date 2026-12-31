import Section from "@/components/common/Section";
import SkillsList from "@/components/skills/SkillsList";
import { developerToolkit } from "@/data/skills";

export default function DeveloperToolkit() {
  return (
    <Section title="Languages & developer toolkit">
      <SkillsList skills={developerToolkit} />
    </Section>
  );
}
