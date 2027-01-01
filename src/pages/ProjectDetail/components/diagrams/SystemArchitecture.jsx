const nodes = [[90, 8, 180, 48, "React workspace", "Presentation"], [90, 86, 180, 48, "Node.js / Express", "Application management"], [5, 176, 165, 65, "PostgreSQL / Prisma", "Application state"], [190, 176, 165, 65, "Python / FastAPI", "Designed ML execution"]]
const paths = ["M180 56 V86", "M180 134 V155 H87 V176", "M180 155 H272 V176"]
export default function SystemArchitecture() {
  return <><svg viewBox="0 0 360 300" role="img" aria-label="Logical system architecture" className="w-full h-auto max-w-xl mx-auto" xmlns="http://www.w3.org/2000/svg">
    <defs><marker id="arrow-SystemArchitecture" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="var(--acc)" /></marker></defs><title>Logical system architecture</title>
    {paths.map((d,i) => <path key={i} d={d} fill="none" stroke="var(--acc)" strokeWidth="1.5" markerEnd="url(#arrow-SystemArchitecture)" />)}
    {nodes.map(([x,y,w,h,title,subtitle]) => <g key={title}><rect x={x} y={y} width={w} height={h} rx="4" fill="var(--bg)" stroke="var(--acc)"/><text x={x+w/2} y={y+h/2-3} textAnchor="middle" fill="var(--ink)" fontSize="12" fontWeight="600">{title}</text><text x={x+w/2} y={y+h/2+12} textAnchor="middle" fill="var(--mute)" fontSize="9.5">{subtitle}</text></g>)}
  </svg><figcaption className="text-sm text-mute mt-2">Designed service boundaries; ML execution integration is not verified.</figcaption></>
}
