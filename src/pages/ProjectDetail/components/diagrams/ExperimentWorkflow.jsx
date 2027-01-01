const nodes = [[40, 8, 280, 42, "Create project", "Workspace"], [40, 66, 280, 42, "Select dataset version", "Input data"], [40, 124, 280, 42, "Configure experiment", "Algorithm and preprocessing"], [40, 182, 280, 42, "Execute experiment", "Designed ML service"], [40, 240, 280, 42, "Review results", "Metrics and artifacts"], [40, 298, 280, 42, "Generate predictions", "Compatible model outputs"]]
const paths = ["M180 50 V66", "M180 108 V124", "M180 166 V182", "M180 224 V240", "M180 282 V298"]
export default function ExperimentWorkflow() {
  return <><svg viewBox="0 0 360 360" role="img" aria-label="From data to prediction" className="w-full h-auto max-w-xl mx-auto" xmlns="http://www.w3.org/2000/svg">
    <defs><marker id="arrow-ExperimentWorkflow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="var(--acc)" /></marker></defs><title>From data to prediction</title>
    {paths.map((d,i) => <path key={i} d={d} fill="none" stroke="var(--acc)" strokeWidth="1.5" markerEnd="url(#arrow-ExperimentWorkflow)" />)}
    {nodes.map(([x,y,w,h,title,subtitle]) => <g key={title}><rect x={x} y={y} width={w} height={h} rx="4" fill="var(--bg)" stroke="var(--acc)"/><text x={x+w/2} y={y+h/2-3} textAnchor="middle" fill="var(--ink)" fontSize="12" fontWeight="600">{title}</text><text x={x+w/2} y={y+h/2+12} textAnchor="middle" fill="var(--mute)" fontSize="9.5">{subtitle}</text></g>)}
  </svg><figcaption className="text-sm text-mute mt-2">Designed lifecycle; computational integration remains unverified.</figcaption></>
}
