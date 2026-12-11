import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Moon, Sun } from 'lucide-react'
import { gsap, ScrollTrigger, useGSAP, prefersReduced } from '../lib/gsap'
import { categories } from '../data/services'
import Button from './Button'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  )
  const { pathname } = useLocation()
  const nav = useRef(null)
  const menu = useRef(null)
  const tl = useRef(null)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 56.3125rem)')
    const closeAtDesktop = () => { if (desktop.matches) setOpen(false) }
    desktop.addEventListener('change', closeAtDesktop)
    return () => desktop.removeEventListener('change', closeAtDesktop)
  }, [])

  /* hide on scroll down, show on scroll up, glass after 40px */
  useGSAP(() => {
    ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate: (self) => {
        const y = self.scroll()
        nav.current.classList.toggle('scrolled', y > 40)
        if (!prefersReduced() && self.direction === 1 && y > 420 && !nav.current.classList.contains('menu-open')) {
          gsap.to(nav.current, { yPercent: -110, duration: 0.45, ease: 'power3.out', overwrite: 'auto' })
        } else {
          gsap.to(nav.current, { yPercent: 0, duration: prefersReduced() ? 0 : 0.45, ease: 'power3.out', overwrite: 'auto' })
        }
      },
    })
  }, { scope: nav })

  /* full-screen menu timeline */
  useGSAP(() => {
    gsap.set(menu.current, { autoAlpha: 0 })
    tl.current = gsap.timeline({ paused: true })
      .set(menu.current, { autoAlpha: 1 })
      .fromTo(menu.current, { clipPath: 'circle(0% at calc(100% - 52px) 40px)' }, { clipPath: 'circle(150% at calc(100% - 52px) 40px)', duration: 0.95, ease: 'power4.inOut' })
      .from('.menu-link span', { yPercent: 115, duration: 0.9, ease: 'power4.out', stagger: 0.07 }, '-=0.45')
      .from('.menu-sub a, .menu-foot', { y: 24, opacity: 0, duration: 0.6, stagger: 0.04, ease: 'power3.out' }, '-=0.6')
  }, { scope: menu })

  useEffect(() => {
    const t = tl.current
    if (!t) return
    if (prefersReduced()) {
      t.progress(open ? 1 : 0).pause()
      gsap.set(menu.current, { autoAlpha: open ? 1 : 0 })
    } else if (open) t.timeScale(1).play()
    else t.timeScale(1.7).reverse()
    if (!open) return

    gsap.set(nav.current, { yPercent: 0, overwrite: 'auto' })
    window.__lenis?.stop()
    const escape = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('keydown', escape)
      window.__lenis?.start()
    }
  }, [open])

  const link = ({ isActive }) => (isActive ? 'active' : undefined)
  const action = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) themeColor.content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()
    try { localStorage.setItem('wpb-theme', next) } catch { /* The current page still updates. */ }
    setTheme(next)
  }

  return (
    <>
      <header className={`nav${open ? ' menu-open' : ''}`} ref={nav}>
        <Link to="/" className="nav-logo" aria-label="Webpressbros home"><img src="/logo.png" alt="Webpressbros" width="150" height="43" /></Link>
        <nav className="nav-links" aria-label="Primary">
          <NavLink to="/" end className={link}>Home</NavLink>
          <div className="has-drop">
            <NavLink to="/services" end className={link}>Services</NavLink>
            <div className="drop">
              <div className="drop-grid">
                {categories.map((c) => (
                  <Link key={c.slug} to={`/services/${c.slug}`} className="drop-item">
                    <b>{c.icon}</b>
                    <span><strong>{c.title}</strong><small>{c.services.length} services</small></span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Link to="/#about">About</Link>
          <Link to="/#work">Work</Link>
        </nav>
        <div className="nav-right">
          <Button to="/contact" className="nav-cta">Book a call</Button>
          <button type="button" className="theme-toggle" aria-label="Dark mode" aria-pressed={theme === 'dark'} title={action} onClick={toggleTheme}>
            {theme === 'dark' ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
          </button>
          <button className={`hamb ${open ? 'is-open' : ''}`} onClick={() => setOpen((o) => !o)} aria-controls="mobile-menu" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
            <i /><i />
          </button>
        </div>
      </header>

      <aside className="menu" id="mobile-menu" ref={menu} aria-hidden={!open} data-lenis-prevent>
        <nav className="menu-nav" aria-label="Mobile">
          {[['Home', '/'], ['Services', '/services'], ['About', '/#about'], ['Work', '/#work'], ['Contact', '/contact']].map(([t, to]) => (
            <Link key={t} to={to} className="menu-link" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}><span>{t}</span></Link>
          ))}
        </nav>
        <div className="menu-sub">
          {categories.map((c) => <Link key={c.slug} to={`/services/${c.slug}`} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>{c.label}</Link>)}
        </div>
        <p className="menu-foot">hello@webpressbros.com · Instagram · LinkedIn · YouTube</p>
      </aside>
    </>
  )
}
