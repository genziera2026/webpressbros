import { useEffect } from 'react'
import { gsap, pointerMotion } from '../lib/gsap'

/** One delegated listener for: spotlight glow (.spot) + 3D tilt ([data-tilt]). */
export function useGlobalFx() {
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add(pointerMotion, () => {
      let tilted = null
      const rotating = new Set()
      const tilt = (target, rotationX, rotationY, duration) => {
        rotating.add(target)
        gsap.to(target, {
          rotationX, rotationY, transformPerspective: rotationX || rotationY ? 1000 : 0,
          duration, ease: 'power3.out', overwrite: 'auto',
          onComplete: () => { if (!rotationX && !rotationY) rotating.delete(target) },
        })
      }
      const move = (e) => {
        if (e.pointerType === 'touch') return
        const spot = e.target.closest?.('.spot')
        if (spot) {
          const r = spot.getBoundingClientRect()
          spot.style.setProperty('--mx', `${e.clientX - r.left}px`)
          spot.style.setProperty('--my', `${e.clientY - r.top}px`)
        }
        const t = e.target.closest?.('[data-tilt]')
        if (tilted && tilted !== t) tilt(tilted, 0, 0, 0.8)
        tilted = t
        if (t) {
          const r = t.getBoundingClientRect()
          const px = (e.clientX - r.left) / r.width - 0.5
          const py = (e.clientY - r.top) / r.height - 0.5
          tilt(t, -py * 7, px * 7, 0.6)
        }
      }
      document.addEventListener('pointermove', move)
      return () => {
        document.removeEventListener('pointermove', move)
        for (const target of rotating) {
          gsap.killTweensOf(target, 'rotationX,rotationY,transformPerspective')
          gsap.set(target, { rotationX: 0, rotationY: 0, transformPerspective: 0 })
        }
      }
    })
    return () => mm.revert()
  }, [])
}
