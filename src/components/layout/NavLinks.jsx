import { NavLink } from 'react-router-dom'
import { siteLinks } from '@/config/navigation'
export default function NavLinks() {
  return siteLinks.map(({ label, to }) => (
    <NavLink
      key={to}
      to={to}
      className={({ isActive }) =>
        'py-2 ' + (isActive ? 'text-acc underline underline-offset-8' : '')
      }
    >
      {label}
    </NavLink>
  ))
}
