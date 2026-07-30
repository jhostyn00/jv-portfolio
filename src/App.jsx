import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { AnimatePresence } from 'framer-motion'
// Este proyecto es Vite + React, no Next.js → el import correcto es
// '@vercel/analytics/react' (el panel de Vercel muestra '/next' por defecto).
import { Analytics } from '@vercel/analytics/react'
import { scrollState } from './scrollState'

import Loader from './components/Loader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Tracklist from './components/Tracklist'
import About from './components/About'
import Rack from './components/Rack'
import LinerNotes from './components/LinerNotes'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
    let raf
    const loop = (t) => {
      lenis.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    lenis.on('scroll', (e) => {
      scrollState.velocity = e.velocity
      scrollState.progress = e.progress
    })

    // anclas suaves
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const el = document.querySelector(a.getAttribute('href'))
      if (el) {
        e.preventDefault()
        lenis.scrollTo(el, { offset: -20, duration: 1.4 })
      }
    }
    document.addEventListener('click', onClick)

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('click', onClick)
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <AnimatePresence>
        {loading && <Loader onDone={() => setLoading(false)} />}
      </AnimatePresence>

      <Nav />
      <main>
        <Hero ready={!loading} />
        <Marquee />
        <Tracklist />
        <About />
        <Rack />
        <LinerNotes />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </>
  )
}
