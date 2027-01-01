const nodes = [[100, 8, 160, 44, "Project", "Workspace"], [5, 85, 160, 48, "Dataset versions", "Input references"], [195, 85, 160, 48, "Experiments", "Configuration + lifecycle"], [5, 183, 160, 48, "Artifacts", "Models, metrics, reports"], [195, 183, 160, 48, "Predictions", "Inference records"]]
const paths = ["M180 52 V67 H85 V85", "M180 67 H275 V85", "M165 109 H195", "M275 133 V157 H85 V183", "M275 157 V183"]
export default function ExperimentLineage() {
  return <><svg viewBox="0 0 360 265" role="img" aria-label="Experiment lineage" className="w-full h-auto max-w-xl mx-auto" xmlns="http://www.w3.org/2000/svg">
    <defs><marker id="arrow-ExperimentLineage" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="var(--acc)" /></marker></defs><title>Experiment lineage</title>
    {paths.map((d,i) => <path key={i} d={d} fill="none" stroke="var(--acc)" strokeWidth="1.5" markerEnd="url(#arrow-ExperimentLineage)" />)}
    {nodes.map(([x,y,w,h,title,subtitle]) => <g key={title}><rect x={x} y={y} width={w} height={h} rx="4" fill="var(--bg)" stroke="var(--acc)"/><text x={x+w/2} y={y+h/2-3} textAnchor="middle" fill="var(--ink)" fontSize="12" fontWeight="600">{title}</text><text x={x+w/2} y={y+h/2+12} textAnchor="middle" fill="var(--mute)" fontSize="9.5">{subtitle}</text></g>)}
  </svg><figcaption className="text-sm text-mute mt-2">Conceptual resource relationships, not a complete ER diagram.</figcaption></>
}
