import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 pb-10 pt-28 sm:pt-36">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[70vw] max-h-[520px] w-[70vw] max-w-[520px] -translate-x-1/2 -translate-y-1/3">
        <motion.svg
          viewBox="0 0 200 200"
          className="h-full w-full text-chakra/20 motion-reduce:animate-none"
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: 'linear' }}
        >
          <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeWidth="1" />
          {Array.from({ length: 24 }).map((_, i) => (
            <line key={i} x1="100" y1="100" x2="100" y2="12" stroke="currentColor" strokeWidth="0.8" transform={`rotate(${i * 15} 100 100)`} />
          ))}
        </motion.svg>
      </div>

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-3xl leading-tight text-offwhite sm:text-5xl"
        >
          One Nation. <br className="sm:hidden" /> One Spirit. <br className="sm:hidden" /> One India.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-5 font-display text-xl text-saffron-400/90"
        >
          Happy Independence Day 🇮🇳
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-2 eyebrow text-offwhite/50"
        >
          Jai Hind
        </motion.p>
        <p className="mx-auto mt-7 max-w-md text-[0.58rem] uppercase tracking-[0.12em] text-offwhite/25">Historical & cultural imagery sourced from Wikimedia Commons · individual credits are retained in the project data.</p>
      </div>

      <div className="relative mx-auto mt-24 max-w-7xl border-t border-offwhite/10 px-6 pt-8">
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-offwhite/40 sm:flex-row">
          <span>Made with ❤️ for India</span>
          <span>15 August 2026</span>
          <span>Jai Hind 🇮🇳</span>
        </div>
      </div>
    </footer>
  )
}
