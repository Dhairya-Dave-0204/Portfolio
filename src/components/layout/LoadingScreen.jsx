import { useEffect } from 'react'
import { motion } from 'framer-motion'
import BrandMark from '@/components/common/BrandMark'

export default function LoadingScreen({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 1100)
    return () => clearTimeout(timer)
  }, [onDone])
  return (
    <div className="fixed inset-0 grid place-content-center text-center">
      <motion.div
        className="text-6xl"
        initial={{ clipPath: 'inset(0 100% 0 0)' }}
        animate={{ clipPath: 'inset(0 0% 0 0)' }}
        transition={{ duration: 0.6 }}
      >
        <BrandMark />
      </motion.div>
      <motion.div
        className="h-px bg-acc my-3"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.4 }}
      />
      <p className="font-mono text-sm">DHAIRYA DAVE</p>
    </div>
  )
}
