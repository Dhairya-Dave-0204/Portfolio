import { useRef } from 'react'
export default function CaseStudyNavigation({ sections }) {
  const mobile = useRef(null)
  const links = () => <ul className="space-y-2">{sections.map(({ id, title }) => <li key={id}><a href={`#${id}`} className="block py-1 text-sm text-mute hover:text-acc" onClick={() => { if (mobile.current) mobile.current.open = false }}>{title}</a></li>)}</ul>
  return <>
    <nav aria-label="Case study sections" className="hidden lg:block sticky top-28 self-start max-h-[65vh] overflow-y-auto">
      <p className="font-mono text-xs uppercase text-acc mb-3">On this page</p>{links()}
    </nav>
    <details ref={mobile} className="lg:hidden border border-line p-4 self-start">
      <summary className="cursor-pointer font-mono text-sm text-acc">On this page</summary>
      <nav aria-label="Case study sections" className="mt-3">{links()}</nav>
    </details>
  </>
}
