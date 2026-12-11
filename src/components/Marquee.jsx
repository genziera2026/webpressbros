import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, prefersReduced } from '../lib/gsap'

/** Infinite marquee whose speed + direction react to scroll velocity. */
export default function Marquee({ items, className = '', reverse = false }) {
  const root = useRef(null)
  useGSAP(() => {
    if (prefersReduced()) return
    const base = reverse ? -1 : 1
    const tween = gsap.to('.mq-track', { xPercent: -50, repeat: -1, duration: 28, ease: 'none' })
    tween.totalTime(28 * 500) // headroom so negative timeScale can run backwards
    tween.timeScale(base)
    ScrollTrigger.create({
      trigger: root.current, start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => {
        const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 300, 6)
        gsap.timeline()
          .to(tween, { timeScale: self.direction * boost * base, duration: 0.25, overwrite: true })
          .to(tween, { timeScale: base, duration: 1.2 })
      },
    })
  }, { scope: root })
  const row = items.map((t, i) => <span key={i}>{t}<em>✦</em></span>)
  return (
    <div className={`marquee ${className}`} ref={root} aria-hidden="true">
      <div className="mq-track"><div>{row}</div><div>{row}</div></div>
    </div>
  )
}
