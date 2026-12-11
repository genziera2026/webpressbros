import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap, prefersReduced } from '../lib/gsap'

/** Route-change reveal: orange panel covers the new page, then wipes upward. */
export default function Curtain() {
  const ref = useRef(null)
  const first = useRef(true)
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    if (first.current) { first.current = false; return }
    if (prefersReduced()) return
    const el = ref.current
    gsap.killTweensOf(el)
    gsap.timeline()
      .set(el, { yPercent: 0, display: 'grid' })
      .to(el.firstChild, { opacity: 1, duration: 0.2 }, 0)
      .to(el, { yPercent: -100, duration: 0.95, ease: 'power4.inOut', delay: 0.15 })
      .set(el, { display: 'none', yPercent: 100 })
      .set(el.firstChild, { opacity: 0 })
  }, [pathname])
  return <div className="curtain" ref={ref}><span>Webpressbros</span></div>
}
