import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const fireworks = [
  { id: 1, left: 74, top: 18, size: 74, delay: 1.2, duration: 8.5, color: '#FF9933' },
  { id: 2, left: 88, top: 34, size: 52, delay: 4.8, duration: 10, color: '#F5F3EC' },
  { id: 3, left: 61, top: 12, size: 44, delay: 6.4, duration: 9.2, color: '#138808' },
  { id: 4, left: 91, top: 62, size: 66, delay: 8.1, duration: 11, color: '#0B2C6B' },
  { id: 5, left: 70, top: 74, size: 48, delay: 11.5, duration: 9.8, color: '#FF9933' },
]


export default function Hero({ scrollTo }) {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-navy-950"
    >
      <div className="grain pointer-events-none absolute inset-0" />

      {/* Ashoka Chakra watermark */}
      <motion.svg
        viewBox="0 0 200 200"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[130vw] w-[130vw] max-h-[900px] max-w-[900px] -translate-x-1/2 -translate-y-1/2 text-chakra/25 sm:h-[70vw] sm:w-[70vw]"
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeWidth="1.2" />
        {Array.from({ length: 24 }).map((_, i) => (
          <line key={i} x1="100" y1="100" x2="100" y2="12" stroke="currentColor" strokeWidth="1" transform={`rotate(${i * 15} 100 100)`} />
        ))}
        <circle cx="100" cy="100" r="10" fill="currentColor" />
      </motion.svg>

      {/* sparse, soft fireworks — atmosphere, not spectacle */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden" aria-hidden>
        {fireworks.map((f) => (
          <motion.span
            key={f.id}
            className="absolute rounded-full"
            style={{
              left: `${f.left}%`,
              top: `${f.top}%`,
              width: f.size,
              height: f.size,
              marginLeft: -f.size / 2,
              marginTop: -f.size / 2,
              border: `1px solid ${f.color}`,
              boxShadow: `0 0 18px ${f.color}`,
              opacity: 0,
              color: f.color,
              filter: 'blur(1px)',
            }}
            animate={{
              scale: [0.12, 0.55, 1, 1.18],
              opacity: [0, 0.22, 0.14, 0],
            }}
            transition={{ duration: f.duration, repeat: Infinity, ease: 'easeOut', delay: f.delay }}
          >
            <span className="absolute inset-[18%] rounded-full border border-current opacity-40" />
            <span className="absolute left-1/2 top-1/2 h-[135%] w-px -translate-x-1/2 -translate-y-1/2 bg-current opacity-25" />
            <span className="absolute left-1/2 top-1/2 h-px w-[135%] -translate-x-1/2 -translate-y-1/2 bg-current opacity-25" />
          </motion.span>
        ))}
      </div>

      {/* waving flag */}
      <div className="pointer-events-none absolute right-[-8%] top-1/2 hidden w-[42vw] max-w-[560px] -translate-y-1/2 opacity-90 md:block lg:right-[2%]">
        <WavingFlag />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="eyebrow flex items-center gap-3 text-saffron-400"
        >
          <span className="h-px w-8 bg-saffron-500/60" />
          Independence Day
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-4 flex items-end gap-4"
        >
          <span className="font-display text-7xl leading-none text-offwhite sm:text-8xl md:text-9xl">15</span>
          <span className="mb-2 font-display text-2xl tracking-[0.25em] text-offwhite/70 sm:text-3xl">AUGUST</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="eyebrow mt-2 text-offwhite/50"
        >
          India&rsquo;s Independence Day
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-8 max-w-3xl font-display text-4xl font-medium leading-[1.15] text-offwhite sm:text-5xl md:text-6xl"
        >
          One Nation.
          <br />
          One Spirit.
          <br />
          <span className="text-gradient-tricolor">One India.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="mt-6 max-w-md text-base leading-relaxed text-offwhite/60 sm:text-lg"
        >
          Celebrating the courage that gave us freedom, and the spirit that continues to move India forward.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <button
            onClick={() => scrollTo('#journey')}
            className="focus-ring group relative overflow-hidden rounded-sm border border-saffron-500 bg-saffron-500 px-7 py-3 text-sm font-medium tracking-wide text-navy-950 transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_-6px_rgba(255,153,51,0.6)]"
          >
            Explore India&rsquo;s Journey
          </button>
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollTo('#journey')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="focus-ring absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-offwhite/50"
      >
        <span className="eyebrow text-[0.6rem]">Scroll to Explore</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown size={18} />
        </motion.span>
      </motion.button>
    </section>
  )
}

function WavingFlag() {
  return (
    <svg viewBox="0 0 300 200" className="h-auto w-full">
      <defs>
        <linearGradient id="waveShade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000" stopOpacity="0.25" />
          <stop offset="50%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <g className="motion-safe:animate-wave" style={{ transformOrigin: '0 100px' }}>
        <rect x="0" y="20" width="280" height="53.3" fill="#FF9933" />
        <rect x="0" y="73.3" width="280" height="53.3" fill="#F5F3EC" />
        <rect x="0" y="126.6" width="280" height="53.3" fill="#138808" />
        <circle cx="140" cy="100" r="24" fill="none" stroke="#0B2C6B" strokeWidth="1.6" />
        {Array.from({ length: 24 }).map((_, i) => (
          <line key={i} x1="140" y1="100" x2="140" y2="76" stroke="#0B2C6B" strokeWidth="0.8" transform={`rotate(${i * 15} 140 100)`} />
        ))}
        <rect x="0" y="20" width="280" height="159.9" fill="url(#waveShade)" />
      </g>
      <rect x="-4" y="10" width="6" height="180" fill="#5c4326" />
    </svg>
  )
}
