import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { gsap, prefersReduced } from '../lib/gsap'
import Button from './Button'

const STEPS = [
  { key: 'need', title: 'What do you need?', options: ['Website Design', 'CMS', 'React Web App', 'E-Commerce', 'SaaS', 'CRM', 'Android App', 'iOS App', 'SEO', 'AEO', 'AI Automation', 'Branding & UI/UX', 'Meta Ads', 'Maintenance', 'Other'] },
  { key: 'type', title: 'Project type', options: ['New project', 'Redesign', 'Add features', 'Maintenance / support', 'Not sure yet'] },
  { key: 'budget', title: 'Budget', options: ['< $500', '$500–$1k', '$1k–$3k', '$3k–$10k', '$10k+', "Let's discuss"] },
  { key: 'timeline', title: 'Timeline', options: ['ASAP', '1 month', '1–3 months', '3+ months', 'Flexible'] },
  { key: 'details', title: 'Your details' },
]
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

export default function ContactWizard() {
  const [params] = useSearchParams()
  const [step, setStep] = useState(0)
  const [data, setData] = useState({ need: '', type: '', budget: '', timeline: '', name: '', email: '', phone: '', company: '', brief: '' })
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const body = useRef(null)
  const dir = useRef(1)

  /* preselect from ?need= (used by service pages) */
  useEffect(() => {
    const need = params.get('need')
    if (need) setData((d) => ({ ...d, need: STEPS[0].options.find((o) => need.toLowerCase().includes(o.toLowerCase().split(' ')[0])) || 'Other' }))
  }, [params])

  /* slide transition between steps */
  useEffect(() => {
    if (!body.current || prefersReduced()) return
    const animation = gsap.fromTo(body.current.children, { x: 40 * dir.current, opacity: 0 }, { x: 0, opacity: 1, duration: 0.55, ease: 'power3.out', stagger: 0.06 })
    return () => animation.revert()
  }, [step, sent])

  const set = (k, v) => { setData((d) => ({ ...d, [k]: v })); setError('') }
  const go = (n) => { dir.current = n > step ? 1 : -1; setStep(n); setError('') }

  const next = () => {
    const s = STEPS[step]
    if (s.options && !data[s.key]) return setError('Please choose an option to continue.')
    go(step + 1)
  }
  const submit = (e) => {
    e.preventDefault()
    if (!data.name.trim()) return setError('Please enter your name.')
    if (!emailOk(data.email)) return setError('Please enter a valid email address.')
    // TODO: send `data` to your API / form service (Formspree, Resend, n8n webhook…)
    console.info('Lead submitted', data)
    setSent(true)
  }

  if (sent) {
    return (
      <div className="wizard success">
        <div ref={body}>
          <b className="tick">✓</b>
          <h3>Thank you, {data.name.split(' ')[0]}!</h3>
          <p>We’ve got your brief for <strong>{data.need || 'your project'}</strong> and will reply within 24 hours.</p>
          <Button to="/" variant="outline">Back to home</Button>
        </div>
      </div>
    )
  }

  const s = STEPS[step]
  const pct = Math.round(((step + 1) / STEPS.length) * 100)
  return (
    <form className="wizard" onSubmit={submit} noValidate>
      <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100">
        <i style={{ width: `${pct}%` }} />
      </div>
      <p className="step-count">Step {step + 1} of {STEPS.length}</p>
      <div ref={body} className="wiz-body">
        <h3>{s.title}</h3>
        {s.options ? (
          <div className="tag-list">
            {s.options.map((o) => (
              <button type="button" key={o} className={data[s.key] === o ? 'selected' : ''} aria-pressed={data[s.key] === o} onClick={() => set(s.key, data[s.key] === o ? '' : o)}>{o}</button>
            ))}
          </div>
        ) : (
          <div className="fields">
            <label>Name<input value={data.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" placeholder="Your name" /></label>
            <label>Email<input type="email" value={data.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" placeholder="you@company.com" /></label>
            <label>Phone / WhatsApp<input value={data.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" placeholder="+91…" /></label>
            <label>Company<input value={data.company} onChange={(e) => set('company', e.target.value)} autoComplete="organization" placeholder="Company (optional)" /></label>
            <label className="full">Tell us about your project<textarea value={data.brief} onChange={(e) => set('brief', e.target.value)} placeholder="Goals, links, anything helpful…" /></label>
          </div>
        )}
        {error && <p className="form-error" role="alert">{error}</p>}
      </div>
      <div className="wizard-actions">
        <Button variant="outline" onClick={() => go(Math.max(0, step - 1))} disabled={step === 0} style={{ opacity: step === 0 ? 0.3 : 1 }}>Back</Button>
        {step < STEPS.length - 1 ? <Button onClick={next}>Next</Button> : <Button type="submit">Send brief</Button>}
      </div>
    </form>
  )
}
