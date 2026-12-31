import Section from "@/components/common/Section";
import InternalLink from "@/components/common/InternalLink";
import { disciplines } from "@/data/skills";
export default function DisciplinesPreview() {
  return (
    <Section title="Two disciplines">
      <div className="grid sm:grid-cols-2 border border-line">
        {disciplines.map(({ title, text }) => (
          <div key={title} className="p-6 border-line sm:odd:border-r">
            <h3>{title}</h3>
            <p className="text-mute mt-2">{text}</p>
          </div>
        ))}
      </div>
      <InternalLink to="/skills">Explore all skills</InternalLink>
    </Section>
  );
}
