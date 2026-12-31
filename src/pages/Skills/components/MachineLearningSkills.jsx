import Section from "@/components/common/Section";
import SkillsList from "@/components/skills/SkillsList";
import { machineLearningSkills } from "@/data/skills";

export default function MachineLearningSkills() {
  return (
    <Section title="Artificial intelligence & machine learning">
      <SkillsList skills={machineLearningSkills} />
    </Section>
  );
}
