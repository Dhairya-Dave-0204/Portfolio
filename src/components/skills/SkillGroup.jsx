export default function SkillGroup({ group }) {
  return (
    <div className="border-b border-line py-5">
      <h3 className="font-display text-xl font-bold">{group.title}</h3>
      {group.description && (
        <p className="mt-2 text-mute">{group.description}</p>
      )}
      <ul className="mt-4 flex flex-wrap gap-2 list-none p-0">
        {group.technologies.map((technology) => (
          <li key={technology} className="border border-line px-3 py-1 text-sm">
            {technology}
          </li>
        ))}
      </ul>
      {group.projects && (
        <p className="mt-3 text-sm text-mute">Applied in: {group.projects}</p>
      )}
    </div>
  );
}
