import { AnimatePresence, motion } from 'framer-motion'
import NavLinks from './NavLinks'
export default function MobileMenu({ open }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          initial={{ height: 0 }}
          animate={{ height: 'auto' }}
          exit={{ height: 0 }}
          className="md:hidden wrap flex flex-col overflow-hidden"
        >
          <NavLinks />
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
