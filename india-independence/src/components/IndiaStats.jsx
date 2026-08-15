import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import { SectionHeading } from './Timeline'

const stats = [
  { value: 1.4, suffix: 'B+', label: 'People', decimals: 1 },
  { value: 28, suffix: '', label: 'States', decimals: 0 },
  { value: 8, suffix: '', label: 'Union Territories', decimals: 0 },
  { value: 22, suffix: '', label: 'Officially Recognized Languages', decimals: 0 },
  { value: 7500, suffix: '+ km', label: 'Coastline', decimals: 0 },
]

function Counter({ value, suffix, decimals }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [display, setDisplay] = useState('0')
  const motionVal = useMotionValue(0)
  const spring = useSpring(motionVal, { duration: 1600, bounce: 0 })

  useEffect(() => {
    if (inView) motionVal.set(value)
  }, [inView, value, motionVal])

  useEffect(() => {
    const unsub = spring.on('change', (v) => {
      setDisplay(decimals > 0 ? v.toFixed(decimals) : Math.round(v).toLocaleString())
    })
    return unsub
  }, [spring, decimals])

  return (
    <span ref={ref} className="font-display text-4xl text-offwhite sm:text-5xl">
      {display}
      <span className="text-saffron-400">{suffix}</span>
    </span>
  )
}

export default function IndiaStats() {
  return (
    <section id="stats" className="relative bg-navy-950 py-28 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading align="center" eyebrow="India in Numbers" title="A Nation of Scale" subtitle="Approximate figures — precise counts vary by source and year." />

        <div className="mt-16 grid grid-cols-2 border-y border-offwhite/10 sm:grid-cols-3 md:grid-cols-5">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="border-offwhite/10 px-3 py-8 text-center sm:px-5 md:border-r md:last:border-r-0"
            >
              <Counter value={s.value} suffix={s.suffix} decimals={s.decimals} />
              <div className="eyebrow mt-2 text-offwhite/45">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
