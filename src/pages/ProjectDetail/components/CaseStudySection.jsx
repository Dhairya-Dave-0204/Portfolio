export default function CaseStudySection({ id, title, children }) {
  return <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-28 border-t border-line py-10 space-y-5 min-w-0 wrap-break-word">
    <h2 id={`${id}-heading`} className="text-3xl">{title}</h2>
    <div className="space-y-5 leading-relaxed">{children}</div>
  </section>
}
