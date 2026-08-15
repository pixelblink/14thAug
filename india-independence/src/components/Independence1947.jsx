import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const historicalImage = 'https://commons.wikimedia.org/wiki/Special:FilePath/PM_Nehru_addresses_the_nation_from_the_Red_Fort_on_15_August_1947.jpg?width=1200'

export default function Independence1947() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  const imageOpacity = useTransform(scrollYProgress, [0.05, 0.35, 0.8], [0.25, 0.58, 0.28])

  return (
    <section ref={ref} className="relative min-h-[82vh] overflow-hidden bg-black py-32 sm:py-40">
      <motion.img
        src={historicalImage}
        alt="Jawaharlal Nehru addressing the nation from the Red Fort on 15 August 1947"
        loading="lazy"
        style={{ y: imageY, opacity: imageOpacity }}
        className="absolute inset-0 h-[112%] w-full object-cover grayscale contrast-[1.05]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-black/65 to-navy-900" />
      <div className="grain absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.05)_0%,rgba(0,0,0,0.72)_88%)]" />

      <div className="relative mx-auto flex min-h-[58vh] max-w-5xl items-center px-6 text-center">
        <div className="w-full">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="eyebrow flex items-center justify-center gap-3 text-offwhite/55">
            <span className="h-px w-8 bg-offwhite/30" />
            A Nation Remembers
          </motion.p>

          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.1 }} className="mt-5 font-display text-4xl font-medium leading-tight text-offwhite sm:text-6xl md:text-7xl">
            15 August 1947
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.25 }} className="mt-3 font-display text-xl tracking-[0.15em] text-saffron-400/90 sm:text-2xl">
            THE DAY INDIA AWOKE FREE
          </motion.p>

          <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4 }} className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-offwhite/65 sm:text-base">
            After nearly two centuries of colonial rule and decades of organized resistance, India became independent at midnight on 15 August 1947. Jawaharlal Nehru’s address to the Constituent Assembly, remembered for its opening words about a “tryst with destiny,” marked the formal end of British rule. The jubilation of independence also existed alongside the immense human cost of Partition — a duality that still shapes how this day is remembered.
          </motion.p>

          <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.6 }} className="mx-auto mt-10 h-px w-40 origin-center bg-gradient-to-r from-saffron-500 via-offwhite to-indgreen-500" />

          <a href="https://commons.wikimedia.org/wiki/File:PM_Nehru_addresses_the_nation_from_the_Red_Fort_on_15_August_1947.jpg" target="_blank" rel="noreferrer" className="focus-ring mt-7 inline-block text-[0.62rem] uppercase tracking-[0.16em] text-offwhite/30 underline decoration-offwhite/10 underline-offset-4 hover:text-offwhite/55">
            Historical photograph · Wikimedia Commons
          </a>
        </div>
      </div>
    </section>
  )
}
