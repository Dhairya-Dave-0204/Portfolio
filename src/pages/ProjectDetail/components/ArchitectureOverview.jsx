import CaseStudyDiagram from './diagrams/CaseStudyDiagram'
export default function ArchitectureOverview({ architecture }) {
  return <div className="space-y-4">
    {architecture.description && <p>{architecture.description}</p>}
    {architecture.diagrams?.map(name => <CaseStudyDiagram key={name} name={name} />)}
    {architecture.layers?.length > 0 && <ul className="grid gap-3 sm:grid-cols-2">
      {architecture.layers.map(layer => <li key={layer.title} className="border border-line bg-alt p-4 space-y-2">
        <h3 className="text-lg">{layer.title}</h3>
        {layer.description && <p>{layer.description}</p>}
        {layer.technologies?.length > 0 && <p className="font-mono text-xs text-mute">{layer.technologies.join(' · ')}</p>}
      </li>)}
    </ul>}
  </div>
}
