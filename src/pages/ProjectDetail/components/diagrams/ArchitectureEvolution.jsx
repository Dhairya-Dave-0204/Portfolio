const nodes = [[5, 8, 165, 45, "Earlier direction", "Feature-oriented"], [190, 8, 165, 45, "V3 direction", "Workspace-oriented"], [5, 85, 165, 45, "Separate features", "Data, training, models"], [190, 85, 165, 45, "Project workspace", "Connected resources"], [190, 165, 165, 45, "Experiments", "Artifacts and predictions"]]
const paths = ["M87 53 V85", "M272 53 V85", "M272 130 V165", "M170 107 H190"]
export default function ArchitectureEvolution() {
  return <><svg viewBox="0 0 360 235" role="img" aria-label="V2 to V3 direction" className="w-full h-auto max-w-xl mx-auto" xmlns="http://www.w3.org/2000/svg">
    <defs><marker id="arrow-ArchitectureEvolution" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="var(--acc)" /></marker></defs><title>V2 to V3 direction</title>
    {paths.map((d,i) => <path key={i} d={d} fill="none" stroke="var(--acc)" strokeWidth="1.5" markerEnd="url(#arrow-ArchitectureEvolution)" />)}
    {nodes.map(([x,y,w,h,title,subtitle]) => <g key={title}><rect x={x} y={y} width={w} height={h} rx="4" fill="var(--bg)" stroke="var(--acc)"/><text x={x+w/2} y={y+h/2-3} textAnchor="middle" fill="var(--ink)" fontSize="12" fontWeight="600">{title}</text><text x={x+w/2} y={y+h/2+12} textAnchor="middle" fill="var(--mute)" fontSize="9.5">{subtitle}</text></g>)}
  </svg><figcaption className="text-sm text-mute mt-2">Conceptual evolution, not historical UI screenshots.</figcaption></>
}
