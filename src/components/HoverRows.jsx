import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap, pointerMotion } from '../lib/gsap'

/**
 * Agency-style service list. On desktop a floating preview card follows the
 * cursor and swaps content per row. Compact and touch layouts show it inline.
 */
export default function HoverRows({ items, ctaBase = '/contact' }) {
  const wrap = useRef(null)
  const card = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add(`(min-width: 64rem) and ${pointerMotion}`, (context) => {
      const el = card.current
      gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0.6, autoAlpha: 0, rotation: -4 })
      const xTo = gsap.quickTo(el, 'x', { duration: 0.55, ease: 'power3' })
      const yTo = gsap.quickTo(el, 'y', { duration: 0.55, ease: 'power3' })
      const rTo = gsap.quickTo(el, 'rotation', { duration: 0.6, ease: 'power3' })
      let lastX = 0
      const move = (e) => {
        if (e.pointerType === 'touch') return
        const halfWidth = el.offsetWidth / 2 + 18
        const halfHeight = el.offsetHeight / 2 + 18
        xTo(gsap.utils.clamp(halfWidth, window.innerWidth - halfWidth, e.clientX + 40))
        yTo(gsap.utils.clamp(halfHeight, window.innerHeight - halfHeight, e.clientY))
        rTo(gsap.utils.clamp(-9, 9, (e.clientX - lastX) * 0.4))
        lastX = e.clientX
      }
      const root = wrap.current
      context.add('enterPreview', (e) => {
        if (e.pointerType === 'touch') return
        move(e)
        gsap.to(el, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'back.out(1.6)', overwrite: 'auto' })
      })
      context.add('leavePreview', () => gsap.to(el, { autoAlpha: 0, scale: 0.6, duration: 0.3, ease: 'power2.in', overwrite: 'auto' }))
      const enter = context.enterPreview
      const leave = context.leavePreview
      root.addEventListener('pointermove', move)
      root.addEventListener('pointerenter', enter)
      root.addEventListener('pointerleave', leave)
      return () => {
        root.removeEventListener('pointermove', move)
        root.removeEventListener('pointerenter', enter)
        root.removeEventListener('pointerleave', leave)
      }
    })
    return () => mm.revert()
  }, [])

  const activeService = items[active]
  return (
    <div className="rows" ref={wrap}>
      <div data-stagger>
      {items.map((s, i) => (
        <article className={`row ${i === active ? 'on' : ''}`} id={s.slug} key={s.slug} onPointerEnter={(e) => { if (e.pointerType !== 'touch') setActive(i) }} onFocus={() => setActive(i)}>
          <span className="row-n">{s.n}</span>
          <div className="row-main">
            <h3>{s.title}{s.isNew && <em className="badge">New</em>}</h3>
            <p>{s.description}</p>
            <div className="chips">{s.tech.map((t) => <i key={t}>{t}</i>)}</div>
            <img className="row-image" src={s.image} alt="" loading="lazy" decoding="async" />
          </div>
          <Link className="row-go" to={`${ctaBase}?need=${encodeURIComponent(s.title)}`} aria-label={`Get a quote for ${s.title}`}>↗</Link>
        </article>
      ))}
      </div>
      <div className="row-preview" ref={card} aria-hidden="true">
        <img src={activeService.image} alt="" decoding="async" />
        <div><b>{activeService.n}</b><span>{activeService.title}</span></div>
      </div>
    </div>
  )
}
