import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { gsap, useGSAP, heroIntro, initReveals, prefersReduced } from '../lib/gsap'
import { serviceCatalog, serviceGroups, categories, categoryOfService, SITE } from '../data/services'
import { marqueeWords } from '../data/content'
import Split from '../components/Split'
import Button from '../components/Button'
import Marquee from '../components/Marquee'
import SEO from '../components/SEO'

export default function Services() {
  const root = useRef(null)
  const grid = useRef(null)
  const [group, setGroup] = useState('All')
  const list = group === 'All' ? serviceCatalog : serviceCatalog.filter((s) => s.group === group)

  useGSAP(() => { heroIntro(); initReveals() }, { scope: root })

  /* re-animate cards whenever the filter changes */
  useGSAP(() => {
    if (prefersReduced()) return
    gsap.from('.s-card', { y: 50, opacity: 0, scale: 0.96, duration: 0.7, ease: 'power3.out', stagger: 0.04, clearProps: 'all' })
  }, { scope: grid, dependencies: [group] })

  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'ItemList', name: 'Webpressbros services',
    itemListElement: serviceCatalog.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.title, url: `${SITE}/services/${categoryOfService(s).slug}#${s.slug}` })),
  }

  return (
    <div ref={root}>
      <SEO
        title="Services — Web, Apps, SEO, AEO & AI | Webpressbros"
        description="Website design & development, mobile apps, SEO, AEO (Answer Engine Optimization), AI automation, branding and Meta Ads. Explore every Webpressbros service."
        path="/services" jsonLd={jsonLd}
      />
      <section className="page-hero" data-hero>
        <div className="hero-bg" aria-hidden="true"><div className="orb small" /><div className="grid-lines" /><div className="grain" /></div>
        <div className="container">
          <p className="eyebrow hf"><span className="dot" />Services</p>
          <Split as="h1" text="Everything you need | to *grow* online." className="h-xxl" />
          <p className="lead hf">From first pixel to first-page rankings. Pick a service or let us build the full stack for you.</p>
        </div>
      </section>

      <section className="sec cat-section">
        <div className="container">
          <div className="cat-cards" data-stagger>
            {categories.map((c) => (
              <Link key={c.slug} to={`/services/${c.slug}`} className="cat-pill spot" data-cursor="Open">
                <b>{c.icon}</b><span>{c.label}</span><ArrowUpRight size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Marquee items={marqueeWords} />

      <section className="sec">
        <div className="container">
          <div className="filter-tabs" role="tablist" aria-label="Filter services" data-fade>
            {serviceGroups.map((g) => (
              <button key={g} role="tab" aria-selected={group === g} className={group === g ? 'selected' : ''} onClick={() => setGroup(g)}>{g}</button>
            ))}
          </div>
          <div className="s-grid" ref={grid}>
            {list.map((s) => {
              const cat = categoryOfService(s)
              return (
                <Link key={s.slug} to={`/services/${cat.slug}#${s.slug}`} className="s-card spot" data-tilt>
                  <div className="s-top"><b>{s.n}</b><span className="circle"><ArrowUpRight size={18} /></span></div>
                  <img className="s-image" src={s.image} alt="" loading="lazy" decoding="async" />
                  <h3>{s.title}{s.isNew && <em className="badge">New</em>}</h3>
                  <p>{s.description}</p>
                  <div className="chips">{s.tech.slice(0, 4).map((t) => <i key={t}>{t}</i>)}</div>
                  <small className="s-group">{s.group}</small>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container cta-in">
          <Split text="Not sure what you *need?*" className="h-xxl" />
          <p className="lead" data-fade>Tell us your goal. We’ll recommend the shortest path to it.</p>
          <Button to="/contact" data-fade>Get a free consultation</Button>
        </div>
      </section>
    </div>
  )
}
