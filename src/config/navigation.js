export const mainNav = [
  { label: 'About', to: '/about' },
  { label: 'Work', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
]
// Navbar, mobile menu and footer
export const siteLinks = [...mainNav, { label: 'Resume', to: '/resume' }]
// Command palette pages
export const commandPages = [
  { label: 'Home', to: '/' },
  ...mainNav,
  { label: 'Skills', to: '/skills' },
  { label: 'Resume', to: '/resume' },
]
