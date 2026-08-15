import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { timeline } from '../data/timeline'

export default function Timeline() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.3'] })
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 22 })

  return (
    <section id="journey" ref={ref} className="relative bg-navy-900 py-28 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="1857 — 1947" title="The Journey to Freedom" subtitle="From resistance to independence, every chapter shaped the India we know today." />

        {/* desktop horizontal */}
        <div className="relative mt-20 hidden md:block">
          <div className="absolute left-0 right-0 top-6 h-px bg-offwhite/10" />
          <motion.div
            className="absolute left-0 top-6 h-px origin-left bg-gradient-to-r from-saffron-500 via-offwhite to-indgreen-500"
            style={{ scaleX: progress, right: 0 }}
          />
          <div className="grid grid-cols-6 gap-6">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
                className="relative pt-14"
              >
                <div
                  className={`absolute left-0 top-0 h-3 w-3 -translate-y-1/2 rounded-full border ${
                    item.milestone ? 'border-saffron-400 bg-saffron-400 shadow-[0_0_16px_2px_rgba(255,153,51,0.6)]' : 'border-offwhite/40 bg-navy-900'
                  }`}
                />
                <TimelineCard item={item} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* mobile vertical */}
        <div className="relative mt-14 space-y-10 border-l border-offwhite/10 pl-6 md:hidden">
          {timeline.map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="relative"
            >
              <div
                className={`absolute -left-[27px] top-1 h-2.5 w-2.5 rounded-full border ${
                  item.milestone ? 'border-saffron-400 bg-saffron-400 shadow-[0_0_12px_2px_rgba(255,153,51,0.6)]' : 'border-offwhite/40 bg-navy-900'
                }`}
              />
              <TimelineCard item={item} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TimelineCard({ item }) {
  return (
    <div className={`relative border border-offwhite/10 p-5 transition-colors duration-300 ${
      item.milestone
        ? 'border-saffron-500/40 bg-gradient-to-b from-saffron-500/10 to-transparent'
        : 'border-offwhite/10 bg-navy-800/40 hover:border-offwhite/25'
    }`}>
      <ChakraMark className={item.milestone ? 'text-saffron-400/70' : 'text-offwhite/20'} />
      <div className={`font-display text-2xl ${item.milestone ? 'text-saffron-400' : 'text-offwhite'}`}>{item.year}</div>
      <div className="mt-1 text-sm font-medium text-offwhite/90">{item.title}</div>
      <p className="mt-2 text-xs leading-relaxed text-offwhite/55">{item.description}</p>
    </div>
  )
}

function ChakraMark({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" className={`absolute right-3 top-3 h-4 w-4 ${className}`}>
      <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeWidth="1" />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1="20" y1="20" x2="20" y2="4" stroke="currentColor" strokeWidth="0.7" transform={`rotate(${i * 30} 20 20)`} />
      ))}
    </svg>
  )
}

export function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  return (
    <div className={align === 'center' ? 'text-center' : ''}>
      {eyebrow && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={`eyebrow text-saffron-400 ${align === 'center' ? 'flex items-center justify-center gap-3' : 'flex items-center gap-3'}`}
        >
          <span className="h-px w-8 bg-saffron-500/60" />
          {eyebrow}
        </motion.div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className="mt-4 font-display text-3xl font-medium text-offwhite sm:text-4xl md:text-5xl"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className={`mt-4 max-w-xl text-offwhite/55 ${align === 'center' ? 'mx-auto' : ''}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
