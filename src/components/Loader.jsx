import { useRef } from 'react'
import { gsap, useGSAP, introState, markSeen } from '../lib/gsap'

export default function Loader() {
  const root = useRef(null)
  useGSAP(() => {
    if (!introState.pending) { gsap.set(root.current, { display: 'none' }); return }
    const o = { v: 0 }
    const num = root.current.querySelector('.loader-num')
    gsap.timeline({ onComplete: () => { markSeen(); gsap.set(root.current, { display: 'none' }) } })
      .from('.loader-logo', { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out' })
      .to(o, { v: 100, duration: 1.3, ease: 'power2.inOut', onUpdate: () => { num.textContent = Math.round(o.v) } }, 0.1)
      .to('.loader-bar', { scaleX: 1, duration: 1.3, ease: 'power2.inOut' }, 0.1)
      .to('.loader-inner', { y: -40, opacity: 0, duration: 0.5, ease: 'power3.in' }, '+=0.05')
      .to(root.current, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '-=0.15')
  }, { scope: root })
  return (
    <div className="loader" ref={root} aria-hidden="true">
      <div className="loader-inner">
        <img className="loader-logo" src="/logo.png" width="150" height="43" alt="" />
        <div className="loader-row"><b className="loader-num">0</b><span>%</span></div>
        <div className="loader-track"><i className="loader-bar" /></div>
      </div>
    </div>
  )
}
