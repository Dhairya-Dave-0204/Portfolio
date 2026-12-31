export default function PageHeader({ title, children }) {
  return (
    <header className="wrap py-16">
      <h1>{title}</h1>
      <p className="mt-6 max-w-xl text-lg text-mute">{children}</p>
    </header>
  )
}
