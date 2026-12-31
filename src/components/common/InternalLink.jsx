import { Link } from 'react-router-dom'
export default function InternalLink({ to, children }) {
  return (
    <Link className="link mt-6" to={to}>
      {children}
    </Link>
  )
}
