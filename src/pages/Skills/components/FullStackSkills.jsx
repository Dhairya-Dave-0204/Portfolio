import Section from "@/components/common/Section";
import SkillsList from "@/components/skills/SkillsList";
import { fullStackSkills } from "@/data/skills";

export default function FullStackSkills() {
  return (
    <Section title="Full-stack engineering">
      <SkillsList skills={fullStackSkills} />
    </Section>
  );
}
