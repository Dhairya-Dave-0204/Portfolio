export default function TechnologyStack({ groups }) {
  return <div className="grid gap-5 sm:grid-cols-2">
    {groups.map(({ title, technologies }) => <div key={title} className="border border-line p-4 space-y-3">
      <h3 className="text-lg">{title}</h3>
      <ul className="flex flex-wrap gap-2">{technologies.map(tech => <li key={tech} className="border border-line px-2 py-1 font-mono text-xs">{tech}</li>)}</ul>
    </div>)}
  </div>
}
