import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export { gsap, ScrollTrigger, useGSAP }

export const pointerMotion = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

/* ---------- intro state (loader plays once per session) ---------- */
let seen = false
try { seen = sessionStorage.getItem('wpb-seen') === '1' } catch { /* ignore */ }
export const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const introState = { pending: !seen && !prefersReduced() }
export const markSeen = () => {
  introState.pending = false
  try { sessionStorage.setItem('wpb-seen', '1') } catch { /* ignore */ }
}

/* ---------- hero intro (used by every page hero) ---------- */
export function heroIntro() {
  if (prefersReduced()) return
  const d = introState.pending ? 1.9 : 0.25
  gsap.from('[data-hero] .w > span', { yPercent: 120, rotate: 5, duration: 1.2, ease: 'power4.out', stagger: 0.07, delay: d })
  gsap.from('[data-hero] .hf', { y: 36, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.12, delay: d + 0.35 })
  const visuals = gsap.utils.toArray('[data-hero] .vc')
  if (visuals.length) gsap.from(visuals, { y: 140, opacity: 0, scale: 0.9, duration: 1.4, ease: 'power4.out', stagger: 0.16, delay: d + 0.2 })
}

/* ---------- scroll reveals, call inside useGSAP ---------- */
export function initReveals() {
  if (prefersReduced()) {
    document.querySelectorAll('[data-count]').forEach((el) => { el.textContent = el.dataset.count })
    return
  }
  const st = (el, start = 'top 88%') => ({ trigger: el, start, once: true })

  // split headings: word mask reveal
  gsap.utils.toArray('.split').filter((el) => !el.closest('[data-hero]') && !el.hasAttribute('data-scrub-words')).forEach((el) => {
    gsap.from(el.querySelectorAll('.w > span'), {
      yPercent: 120, rotate: 5, duration: 1.1, ease: 'power4.out', stagger: 0.05, scrollTrigger: st(el),
    })
  })

  // generic fade-up
  gsap.utils.toArray('[data-fade]').forEach((el) => {
    gsap.from(el, { y: 50, opacity: 0, duration: 1, ease: 'power3.out', delay: Number(el.dataset.delay || 0), scrollTrigger: st(el) })
  })

  // staggered children
  gsap.utils.toArray('[data-stagger]').forEach((el) => {
    if (!el.children.length) return
    gsap.from(el.children, { y: 70, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.1, scrollTrigger: st(el, 'top 85%') })
  })

  // lines that draw in
  gsap.utils.toArray('[data-line]').forEach((el) => {
    gsap.from(el, { scaleX: 0, transformOrigin: 'left center', duration: 1.4, ease: 'power4.inOut', scrollTrigger: st(el, 'top 95%') })
  })

  // image clip reveal
  gsap.utils.toArray('[data-clip]').forEach((el) => {
    gsap.from(el, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.4, ease: 'power4.inOut', scrollTrigger: st(el, 'top 85%') })
  })

  // image parallax (img inside wrapper)
  gsap.utils.toArray('[data-parallax]').forEach((wrap) => {
    const img = wrap.querySelector('img')
    if (!img) return
    gsap.fromTo(img, { yPercent: -9 }, {
      yPercent: 9, ease: 'none',
      scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: true },
    })
  })

  // number counters
  gsap.utils.toArray('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count)
    const o = { v: 0 }
    el.textContent = '0'
    gsap.to(o, {
      v: end, duration: 2.2, ease: 'power2.out',
      onUpdate: () => { el.textContent = Math.round(o.v) },
      scrollTrigger: st(el, 'top 92%'),
    })
  })

  // scroll-scrubbed word highlight
  gsap.utils.toArray('[data-scrub-words]').forEach((el) => {
    gsap.fromTo(el.querySelectorAll('.w > span'), { opacity: 0.14, yPercent: 0 }, {
      opacity: 1, ease: 'none', stagger: 0.12,
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 55%', scrub: true },
    })
  })

  // late layout shifts (lazy images, fonts)
  gsap.delayedCall(0.8, () => ScrollTrigger.refresh())
}
