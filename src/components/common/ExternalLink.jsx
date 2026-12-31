export default function ExternalLink({ href, children }) {
  return (
    <a className="link mr-6" href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}
