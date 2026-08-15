import { motion } from 'framer-motion'

const flames = Array.from({ length: 10 }).map((_, i) => ({
  id: i,
  left: 5 + i * 10,
  delay: (i * 0.43) % 2.5,
}))

export default function Tribute() {
  return (
    <section id="tribute" className="relative overflow-hidden bg-[#05070d] py-28 sm:py-36">
      <div className="grain absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-between px-4 opacity-70">
        {flames.map((f) => (
          <motion.div
            key={f.id}
            className="h-16 w-1 rounded-full bg-gradient-to-t from-saffron-500/40 via-saffron-400/20 to-transparent motion-reduce:hidden"
            style={{ marginLeft: `${f.left}%` }}
            animate={{ opacity: [0.3, 0.7, 0.3], scaleY: [1, 1.15, 1] }}
            transition={{ duration: 2.5 + f.delay, repeat: Infinity, ease: 'easeInOut', delay: f.delay }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="eyebrow flex items-center justify-center gap-3 text-offwhite/40"
        >
          <span className="h-px w-8 bg-offwhite/20" />
          In Memory
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-4 font-display text-4xl text-offwhite sm:text-5xl"
        >
          We Remember
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-3 text-sm tracking-wide text-offwhite/45"
        >
          Freedom came at a cost.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mx-auto mt-10 max-w-md font-display text-lg italic leading-relaxed text-offwhite/70"
        >
          For those who sacrificed,
          <br />
          for those who resisted,
          <br />
          for those who dreamed of a free India.
        </motion.p>
      </div>
    </section>
  )
}
