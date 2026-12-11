import { useEffect, useRef } from 'react'
import { gsap, pointerMotion } from '../lib/gsap'

export default function Cursor() {
  const ref = useRef(null)
  const label = useRef(null)
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add(pointerMotion, () => {
      const el = ref.current
      gsap.set(el, { xPercent: -50, yPercent: -50, x: -100, y: -100 })
      const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' })
      const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' })
      const move = (e) => {
        if (e.pointerType === 'touch') return
        xTo(e.clientX)
        yTo(e.clientY)
        el.style.opacity = 1
      }
      const over = (e) => {
        if (e.pointerType === 'touch') return
        const view = e.target.closest?.('[data-cursor]')
        if (view) { el.dataset.state = 'view'; label.current.textContent = view.dataset.cursor; return }
        el.dataset.state = e.target.closest?.('a, button, input, textarea, summary, [role="button"]') ? 'link' : ''
      }
      const leave = () => { el.style.opacity = 0 }
      window.addEventListener('pointermove', move)
      document.addEventListener('pointerover', over)
      document.documentElement.addEventListener('pointerleave', leave)
      return () => {
        el.style.removeProperty('opacity')
        window.removeEventListener('pointermove', move)
        document.removeEventListener('pointerover', over)
        document.documentElement.removeEventListener('pointerleave', leave)
      }
    })
    return () => mm.revert()
  }, [])
  return <div className="cursor" ref={ref} aria-hidden="true"><span ref={label} /></div>
}
