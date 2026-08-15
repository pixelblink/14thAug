import { useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Timeline from './components/Timeline'
import Independence1947 from './components/Independence1947'
import FreedomFighters from './components/FreedomFighters'
import InteractiveFlag from './components/InteractiveFlag'
import IndiaStats from './components/IndiaStats'
import Culture from './components/Culture'
import MusicSection from './components/MusicSection'
import Tribute from './components/Tribute'
import Footer from './components/Footer'

function useCustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none)').matches
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (isTouch || reduceMotion) return

    document.documentElement.classList.add('has-custom-cursor')
    const dot = dotRef.current
    const ring = ringRef.current
    let ringX = window.innerWidth / 2
    let ringY = window.innerHeight / 2

    const onMove = (e) => {
      dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`
      target.x = e.clientX
      target.y = e.clientY
    }
    const target = { x: ringX, y: ringY }

    let raf
    const animate = () => {
      ringX += (target.x - ringX) * 0.18
      ringY += (target.y - ringY) * 0.18
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`
      raf = requestAnimationFrame(animate)
    }
    animate()

    const onOver = (e) => {
      if (e.target.closest('button, a, [role="button"], input, textarea')) {
        ring.classList.add('cursor-hover')
      }
    }
    const onOut = (e) => {
      if (e.target.closest('button, a, [role="button"], input, textarea')) {
        ring.classList.remove('cursor-hover')
      }
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      cancelAnimationFrame(raf)
    }
  }, [])

  return { dotRef, ringRef }
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const { dotRef, ringRef } = useCustomCursor()

  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [loading])

  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <>
        <LoadingScreen onDone={() => setLoading(false)} />
        <div ref={dotRef} className="cursor-dot hidden sm:block" aria-hidden />
        <div ref={ringRef} className="cursor-ring hidden sm:block" aria-hidden />

        <Navbar />
        <main>
          <Hero scrollTo={scrollTo} />
          <Timeline />
          <Independence1947 />
          <FreedomFighters />
          <InteractiveFlag />
          <IndiaStats />
          <Culture />
          <MusicSection />
          <Tribute />
        </main>
        <Footer />
      </>
    </MotionConfig>
  )
}
