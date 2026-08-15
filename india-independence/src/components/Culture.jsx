import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { culture } from '../data/culture'
import { SectionHeading } from './Timeline'

export default function Culture() {
  return (
    <section id="culture" className="relative bg-navy-900 py-28 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="One India. Many Stories." title="A Living Culture" subtitle="Eight windows into the traditions, textures and sounds that make India unmistakably itself." />
      </div>

      <div className="mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-6 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-5 sm:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] [&::-webkit-scrollbar]:hidden" aria-label="Culture gallery">
        {culture.map((c, i) => (
          <motion.article
            key={c.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
            className="group relative w-[72vw] max-w-[360px] shrink-0 snap-start overflow-hidden border border-offwhite/10 bg-navy-800 sm:w-72"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={c.image}
                alt={c.alt}
                loading="lazy"
                className="h-full w-full object-cover grayscale-[8%] contrast-[1.04] transition duration-700 ease-out group-hover:scale-[1.045] group-hover:grayscale-0"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <div className="text-[0.62rem] font-medium tracking-[0.2em] text-saffron-400">{c.category}</div>
              <h3 className="mt-1 font-display text-2xl text-offwhite">{c.title}</h3>
              <p className="mt-2 max-h-0 overflow-hidden text-sm leading-6 text-offwhite/65 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">{c.description}</p>
              <div className="mt-4 flex items-center gap-2 text-xs text-offwhite/0 transition-colors duration-300 group-hover:text-offwhite/60">
                Explore <ArrowRight size={13} />
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mx-auto mt-3 flex max-w-7xl items-center gap-3 px-6 text-[0.62rem] uppercase tracking-[0.18em] text-offwhite/30">
        <span className="h-px w-10 bg-offwhite/15" />
        Drag or scroll sideways
      </div>
    </section>
  )
}
