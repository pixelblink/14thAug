import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Quote, ArrowUpRight } from 'lucide-react'
import { freedomFighters } from '../data/freedomFighters'
import { SectionHeading } from './Timeline'

function initials(name) {
  return name.split(' ').map((w) => w[0]).join('').slice(0, 2)
}

export default function FreedomFighters() {
  const [active, setActive] = useState(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!active) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', onKey)
    requestAnimationFrame(() => closeRef.current?.focus())
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [active])

  return (
    <section id="fighters" className="relative bg-navy-950 py-28 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Faces of the Freedom Struggle" title="The People Who Changed History" subtitle="Eight lives. Eight different paths. One unfinished story of freedom." />

        <div className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {freedomFighters.map((f, i) => (
            <motion.button
              key={f.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: (i % 4) * 0.07 }}
              onClick={() => setActive(f)}
              className="focus-ring group relative aspect-[3/4] overflow-hidden border border-offwhite/10 bg-navy-800 text-left transition-all duration-500 hover:-translate-y-1 hover:border-saffron-500/55 hover:shadow-[0_18px_50px_-30px_rgba(255,153,51,0.5)]"
              aria-label={`View story of ${f.name}`}
            >
              <img
                src={f.image}
                alt={f.imageAlt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover grayscale-[18%] contrast-[1.04] transition duration-700 ease-out group-hover:scale-[1.045] group-hover:grayscale-0"
                onError={(e) => { e.currentTarget.style.display = 'none' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(255,153,51,0.12),transparent_34%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <div className="font-display text-base leading-tight text-offwhite sm:text-lg">{f.name}</div>
                <div className="mt-1 text-[0.58rem] uppercase tracking-[0.16em] text-saffron-400/85 sm:text-[0.64rem]">{f.role}</div>
                <div className="mt-3 flex items-center gap-1 text-xs text-offwhite/0 transition-all duration-300 group-hover:translate-y-0 group-hover:text-offwhite/65">
                  View story <ArrowUpRight size={13} />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.32 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-4xl overflow-y-auto border border-offwhite/10 bg-navy-900"
              role="dialog"
              aria-modal="true"
              aria-labelledby="fighter-modal-title"
            >
              <button ref={closeRef} onClick={() => setActive(null)} className="focus-ring absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center border border-offwhite/15 bg-navy-950/70 text-offwhite/60 backdrop-blur hover:text-offwhite" aria-label="Close story">
                <X size={19} />
              </button>

              <div className="grid md:grid-cols-[0.8fr_1.2fr]">
                <div className="relative min-h-[360px] bg-navy-800 md:min-h-[540px]">
                  <img src={active.image} alt={active.imageAlt} className="absolute inset-0 h-full w-full object-cover grayscale-[10%]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
                </div>
                <div className="p-7 sm:p-10">
                  <div className="eyebrow text-saffron-400">{active.role}</div>
                  <h3 id="fighter-modal-title" className="mt-3 font-display text-3xl leading-tight text-offwhite sm:text-4xl">{active.name}</h3>
                  <p className="mt-6 text-sm leading-7 text-offwhite/65 sm:text-base">{active.bio}</p>

                  <div className="mt-7 border-l border-indgreen-500/70 pl-5">
                    <div className="eyebrow text-indgreen-400/90">Major contribution</div>
                    <p className="mt-2 text-sm leading-6 text-offwhite/65">{active.contribution}</p>
                  </div>

                  {active.quote && (
                    <div className="mt-7 flex gap-3 border-t border-offwhite/10 pt-6">
                      <Quote size={18} className="mt-1 shrink-0 text-saffron-400/70" />
                      <p className="font-display text-base italic leading-6 text-offwhite/80">“{active.quote}”</p>
                    </div>
                  )}

                  <a href={active.sourceUrl} target="_blank" rel="noreferrer" className="focus-ring mt-8 inline-flex text-xs tracking-wide text-offwhite/40 underline decoration-offwhite/15 underline-offset-4 transition hover:text-offwhite/70">
                    Image source · Wikimedia Commons
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
