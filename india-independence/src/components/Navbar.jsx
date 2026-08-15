import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Journey', href: '#journey' },
  { label: 'Freedom Fighters', href: '#fighters' },
  { label: 'Flag', href: '#flag' },
  { label: 'Culture', href: '#culture' },
  { label: 'Soundtrack', href: '#soundtrack' },
  { label: 'Tribute', href: '#tribute' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClick = (href) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'bg-navy-950/85 backdrop-blur-xl shadow-[0_1px_0_0_rgba(245,243,236,0.08)]' : 'bg-transparent'}`}>
      <div className={`mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-6 transition-all duration-500 ${scrolled ? 'h-16' : 'h-20'}`}>
        <button onClick={() => handleClick('#top')} className="focus-ring font-display text-lg tracking-[0.15em] text-offwhite" aria-label="Back to top">
          INDIA <span aria-hidden>☸</span>
        </button>

        <nav className="hidden items-center gap-7 lg:gap-8 md:flex" aria-label="Primary navigation">
          {links.map((l) => (
            <button key={l.href} onClick={() => handleClick(l.href)} className="focus-ring eyebrow text-offwhite/65 transition-colors hover:text-saffron-400">
              {l.label}
            </button>
          ))}
        </nav>

        <button className="focus-ring text-offwhite md:hidden" onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-offwhite/10 bg-navy-950/96 backdrop-blur-xl md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {links.map((l) => (
                <button key={l.href} onClick={() => handleClick(l.href)} className="focus-ring py-3 text-left text-sm tracking-wide text-offwhite/80 hover:text-saffron-400">
                  {l.label}
                </button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
