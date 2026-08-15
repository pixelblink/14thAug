import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionHeading } from './Timeline'

const meanings = {
  saffron: { label: 'COURAGE', text: 'Strength, sacrifice and the courage to stand for what is right.', color: '#FF9933' },
  white: { label: 'PEACE', text: 'Truth, peace and harmony.', color: '#F5F3EC' },
  green: { label: 'PROSPERITY', text: 'Growth, life and the promise of a better future.', color: '#138808' },
  chakra: { label: 'DHARMA & PROGRESS', text: 'Movement, righteousness and continuous progress.', color: '#7FA8FF' },
}

export default function InteractiveFlag() {
  const [active, setActive] = useState('chakra')
  const current = meanings[active]

  return (
    <section id="flag" className="relative overflow-hidden bg-navy-900 py-28 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading align="center" eyebrow="What the Colors Mean" title="A Flag, Read Closely" subtitle="Hover or tap each part of the flag to see what it represents." />

        <motion.div
          className="mx-auto mt-16 max-w-2xl rounded-sm p-3 transition-shadow duration-700"
          animate={{ boxShadow: `0 0 70px -35px ${current.color}` }}
        >
          <svg viewBox="0 0 300 200" className="h-auto w-full">
            <rect
              x="10" y="20" width="280" height="53.3"
              fill={meanings.saffron.color}
              className="cursor-pointer transition-opacity duration-300"
              style={{ opacity: active === 'saffron' ? 1 : 0.55 }}
              onMouseEnter={() => setActive('saffron')}
              onClick={() => setActive('saffron')}
              tabIndex={0}
              role="button"
              aria-label="Saffron: courage"
              onFocus={() => setActive('saffron')}
              onKeyDown={(e) => e.key === 'Enter' && setActive('saffron')}
            />
            <rect
              x="10" y="73.3" width="280" height="53.3"
              fill={meanings.white.color}
              className="cursor-pointer transition-opacity duration-300"
              style={{ opacity: active === 'white' ? 1 : 0.55 }}
              onMouseEnter={() => setActive('white')}
              onClick={() => setActive('white')}
              tabIndex={0}
              role="button"
              aria-label="White: peace"
              onFocus={() => setActive('white')}
              onKeyDown={(e) => e.key === 'Enter' && setActive('white')}
            />
            <rect
              x="10" y="126.6" width="280" height="53.3"
              fill={meanings.green.color}
              className="cursor-pointer transition-opacity duration-300"
              style={{ opacity: active === 'green' ? 1 : 0.55 }}
              onMouseEnter={() => setActive('green')}
              onClick={() => setActive('green')}
              tabIndex={0}
              role="button"
              aria-label="Green: prosperity"
              onFocus={() => setActive('green')}
              onKeyDown={(e) => e.key === 'Enter' && setActive('green')}
            />
            <motion.g
              animate={{ rotate: 360 }}
              transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '150px 100px' }}
              className="cursor-pointer"
              onMouseEnter={() => setActive('chakra')}
              onClick={() => setActive('chakra')}
              tabIndex={0}
              role="button"
              aria-label="Ashoka Chakra: dharma and progress"
              onFocus={() => setActive('chakra')}
            >
              <circle cx="150" cy="100" r="22" fill="none" stroke="#0B2C6B" strokeWidth={active === 'chakra' ? 2 : 1.4} opacity={active === 'chakra' ? 1 : 0.6} />
              {Array.from({ length: 24 }).map((_, i) => (
                <line key={i} x1="150" y1="100" x2="150" y2="78" stroke="#0B2C6B" strokeWidth={active === 'chakra' ? 1.2 : 0.8} opacity={active === 'chakra' ? 1 : 0.6} transform={`rotate(${i * 15} 150 100)`} />
              ))}
              <circle cx="150" cy="100" r="3" fill="#0B2C6B" />
            </motion.g>
          </svg>
        </motion.div>

        <div className="mx-auto mt-10 max-w-md text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="eyebrow" style={{ color: current.color }}>{current.label}</div>
              <p className="mt-3 text-lg leading-relaxed text-offwhite/75">{current.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
