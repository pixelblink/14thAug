import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const words = ['भारत', 'INDIA', '15 AUGUST']

export default function LoadingScreen({ onDone }) {
  const [index, setIndex] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    if (index < words.length - 1) {
      const t = setTimeout(() => setIndex((i) => i + 1), 550)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setExiting(true), 700)
    const t2 = setTimeout(onDone, 1200)
    return () => {
      clearTimeout(t)
      clearTimeout(t2)
    }
  }, [index, onDone])

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy-950"
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
        >
          <div className="relative flex h-40 w-40 items-center justify-center sm:h-48 sm:w-48">
            <motion.svg
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full text-chakra"
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            >
              <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.5" />
              {Array.from({ length: 24 }).map((_, i) => (
                <line
                  key={i}
                  x1="50"
                  y1="50"
                  x2="50"
                  y2="8"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.5"
                  transform={`rotate(${i * 15} 50 50)`}
                />
              ))}
              <circle cx="50" cy="50" r="4.5" fill="currentColor" opacity="0.7" />
            </motion.svg>

            <AnimatePresence mode="wait">
              <motion.span
                key={words[index]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className={`relative font-display text-2xl tracking-wide text-offwhite sm:text-3xl ${
                  index === 0 ? '' : 'tracking-[0.2em]'
                }`}
              >
                {words[index]}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="mt-10 h-[2px] w-48 overflow-hidden rounded-full bg-navy-700 sm:w-64">
            <motion.div
              className="h-full w-full origin-left bg-gradient-to-r from-saffron-500 via-offwhite to-indgreen-500"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.7, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
