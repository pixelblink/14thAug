import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause } from 'lucide-react'
import { SectionHeading } from './Timeline'

const tracks = [
  { title: 'Vande Mataram', note: 'National Song' },
  { title: 'Saare Jahan Se Achha', note: 'Patriotic Anthem' },
  { title: 'Ae Mere Watan Ke Logon', note: 'Tribute Song' },
  { title: 'Maa Tujhe Salaam', note: 'Patriotic Song' },
]

export default function MusicSection() {
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const raf = useRef(null)

  useEffect(() => {
    if (!playing) return
    let start = performance.now() - progress * 12000
    const tick = (now) => {
      const p = ((now - start) % 12000) / 12000
      setProgress(p)
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing])

  return (
    <section id="soundtrack" className="relative bg-navy-950 py-28 sm:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading align="center" eyebrow="A Mock Player &mdash; No Audio Included" title="Songs That Inspire a Nation" subtitle="A visual tribute to the anthems that have accompanied India's journey." />

        <div className="mt-14 rounded-sm border border-offwhite/10 bg-navy-800/40 p-6 sm:p-10">
          <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-center sm:gap-10">
            <div className="relative h-36 w-36 shrink-0 sm:h-44 sm:w-44">
              <motion.div
                className="h-full w-full rounded-full bg-[conic-gradient(from_0deg,#0a0e1a,#161d34,#0a0e1a)] shadow-inner"
                animate={playing ? { rotate: 360 } : {}}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              >
                <div className="absolute inset-0 rounded-full border border-offwhite/10" />
                <div className="absolute inset-6 rounded-full border border-offwhite/5" />
                <div className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-saffron-500 via-offwhite to-indgreen-500">
                  <span className="h-3 w-3 rounded-full bg-navy-950" />
                </div>
              </motion.div>
            </div>

            <div className="w-full flex-1">
              <div className="eyebrow text-saffron-400">{tracks[current].note}</div>
              <h3 className="mt-1 font-display text-2xl text-offwhite">{tracks[current].title}</h3>

              <div className="mt-5 flex items-center gap-4">
                <button
                  onClick={() => setPlaying((p) => !p)}
                  className="focus-ring flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-offwhite/25 text-offwhite transition-colors hover:border-saffron-400 hover:text-saffron-400"
                  aria-label={playing ? 'Pause' : 'Play'}
                >
                  {playing ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
                </button>
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-navy-700">
                  <div
                    className="h-full bg-gradient-to-r from-saffron-500 via-offwhite to-indgreen-500"
                    style={{ width: `${progress * 100}%` }}
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {tracks.map((t, i) => (
                  <button
                    key={t.title}
                    onClick={() => {
                      setCurrent(i)
                      setProgress(0)
                      setPlaying(true)
                    }}
                    className={`focus-ring rounded-full border px-3 py-1.5 text-xs transition-colors ${
                      current === i
                        ? 'border-saffron-400 text-saffron-400'
                        : 'border-offwhite/15 text-offwhite/50 hover:border-offwhite/35 hover:text-offwhite/80'
                    }`}
                  >
                    {t.title}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
