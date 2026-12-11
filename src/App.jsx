import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { ScrollTrigger } from './lib/gsap'
import { useLenis } from './hooks/useLenis'
import { useGlobalFx } from './hooks/useGlobalFx'
import Loader from './components/Loader'
import Curtain from './components/Curtain'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Services from './pages/Services'
import ServiceCategory from './pages/ServiceCategory'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

/** Scroll to top on route change, or to #hash targets (works with Lenis). */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const t = setTimeout(() => {
      const lenis = window.__lenis
      const target = hash ? document.getElementById(hash.slice(1)) : null
      if (target) lenis ? lenis.scrollTo(target, { offset: -90, duration: 1.4 }) : target.scrollIntoView({ behavior: 'smooth' })
      else lenis ? lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0)
      ScrollTrigger.refresh()
    }, hash ? 750 : 380) // wait for the curtain to cover the page
    return () => clearTimeout(t)
  }, [pathname, hash])
  return null
}

export default function App() {
  useLenis()
  useGlobalFx()

  useEffect(() => {
    let timer
    let active = true
    const scheduleRefresh = () => {
      if (!active) return
      clearTimeout(timer)
      timer = setTimeout(() => {
        ScrollTrigger.refresh()
        window.__lenis?.resize()
      }, 120)
    }
    document.fonts?.ready.then(scheduleRefresh)
    window.addEventListener('resize', scheduleRefresh)
    screen.orientation?.addEventListener('change', scheduleRefresh)
    return () => {
      active = false
      clearTimeout(timer)
      window.removeEventListener('resize', scheduleRefresh)
      screen.orientation?.removeEventListener('change', scheduleRefresh)
    }
  }, [])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Loader />
      <Curtain />
      <Cursor />
      <Navbar />
      <ScrollManager />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceCategory />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
