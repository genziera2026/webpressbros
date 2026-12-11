import { useEffect } from 'react'
import { gsap, pointerMotion } from '../lib/gsap'

export function useMagnetic(ref, strength = 0.3) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const mm = gsap.matchMedia()
    mm.add(pointerMotion, () => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'elastic.out(1, 0.45)' })
      const yTo = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'elastic.out(1, 0.45)' })
      const move = (e) => {
        if (e.pointerType === 'touch') return
        const r = el.getBoundingClientRect()
        xTo((e.clientX - r.left - r.width / 2) * strength)
        yTo((e.clientY - r.top - r.height / 2) * strength)
      }
      const leave = () => { xTo(0); yTo(0) }
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
    })
    return () => mm.revert()
  }, [ref, strength])
}
