export default function ExperienceList({ items, full = false }) {
  return items.map(({ role, company, period, summary, points }) => (
    <article key={company} className="border-b border-line pb-6 mb-6">
      <p className="font-mono text-xs text-mute">{period}</p>
      <h3>{company}</h3>
      <p className="text-acc">{role}</p>
      {full ? (
        <ul className="mt-2 text-mute list-disc pl-5">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-mute">{summary}</p>
      )}
    </article>
  ));
}
