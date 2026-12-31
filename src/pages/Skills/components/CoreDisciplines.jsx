import Section from "@/components/common/Section";
import { coreDisciplines } from "@/data/skills";

export default function CoreDisciplines() {
  return (
    <Section title="Core disciplines">
      <div className="grid gap-6 sm:grid-cols-2">
        {coreDisciplines.map((discipline) => (
          <article key={discipline.id} className="border border-line p-6">
            <h3>{discipline.title}</h3>
            <p className="mt-2 text-mute">{discipline.description}</p>
            <p className="mt-4 text-sm text-mute">Core ecosystem</p>
            <p className="font-medium">{discipline.ecosystem}</p>
            <p className="mt-4 text-sm text-mute">Selected work</p>
            <p className="text-sm">{discipline.projects}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
