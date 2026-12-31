export default function Section({ title, children }) {
  return (
    <section className="wrap py-16 border-t border-line grid gap-8 lg:grid-cols-[1fr_2fr]">
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  )
}
