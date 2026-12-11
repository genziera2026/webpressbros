import { useRef } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { gsap, useGSAP, ScrollTrigger, heroIntro, initReveals, prefersReduced } from '../lib/gsap'
import { getCategory, categories, SITE } from '../data/services'
import Split from '../components/Split'
import Button from '../components/Button'
import Marquee from '../components/Marquee'
import HoverRows from '../components/HoverRows'
import Faq from '../components/Faq'
import SEO from '../components/SEO'

export default function ServiceCategory() {
  const { slug } = useParams()
  const cat = getCategory(slug)
  if (!cat) return <Navigate to="/404" replace />
  return <CategoryView key={cat.slug} cat={cat} />
}

function CategoryView({ cat }) {
  const root = useRef(null)
  const others = categories.filter((c) => c.slug !== cat.slug)

  useGSAP(() => {
    heroIntro()
    initReveals()
    if (prefersReduced()) return

    /* hero image: slow float + scroll-scrubbed scale */
    gsap.to('.cat-visual .vis-float', { y: -16, duration: 3.2, yoyo: true, repeat: -1, ease: 'sine.inOut' })
    gsap.to('.cat-visual', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.page-hero', start: 'top top', end: 'bottom top', scrub: true } })
    gsap.to('.orb', { yPercent: 20, ease: 'none', scrollTrigger: { trigger: '.page-hero', start: 'top top', end: 'bottom top', scrub: true } })

    /* process: vertical line draws as you scroll */
    gsap.fromTo('.tl-line i', { scaleY: 0 }, { scaleY: 1, ease: 'none', transformOrigin: 'top', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 70%', scrub: true } })
    gsap.utils.toArray('.tl-step').forEach((el) => {
      ScrollTrigger.create({ trigger: el, start: 'top 65%', toggleClass: { targets: el, className: 'lit' } })
    })
  }, { scope: root })

  const jsonLd = [
    {
      '@context': 'https://schema.org', '@type': 'Service', name: cat.title, serviceType: cat.title,
      description: cat.metaDescription, url: `${SITE}/services/${cat.slug}`,
      provider: { '@type': 'Organization', name: 'Webpressbros', url: SITE },
      hasOfferCatalog: { '@type': 'OfferCatalog', name: cat.title, itemListElement: cat.services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.description } })) },
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: cat.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE}/services` },
        { '@type': 'ListItem', position: 3, name: cat.title, item: `${SITE}/services/${cat.slug}` },
      ],
    },
  ]

  return (
    <div ref={root}>
      <SEO title={`${cat.title} | Webpressbros`} description={cat.metaDescription} path={`/services/${cat.slug}`} jsonLd={jsonLd} />

      {/* ============ HERO ============ */}
      <section className="page-hero cat-hero" data-hero>
        <div className="hero-bg" aria-hidden="true"><div className="orb" /><div className="grid-lines" /><div className="grain" /></div>
        <div className="container cat-hero-in">
          <div>
            <nav className="crumbs hf" aria-label="Breadcrumb"><Link to="/">Home</Link> / <Link to="/services">Services</Link> / <span>{cat.label}</span></nav>
            <Split as="h1" text={cat.headline} className="h-xxl" />
            <p className="lead hf">{cat.tagline}</p>
            <div className="btn-row hf">
              <Button to={`/contact?need=${encodeURIComponent(cat.services[0].title)}`}>Get a free quote</Button>
              <Button to="/services" variant="outline">All services</Button>
            </div>
          </div>
          <div className="cat-visual vc" aria-hidden="true">
            <div className="vis-float">
              <img src={cat.image} srcSet={`${cat.imageSmall} 600w, ${cat.image} 1100w`} sizes="(min-width: 1024px) min(43vw, 480px), (min-width: 560px) 480px, 85vw" width="1100" height="825" alt="" decoding="async" fetchPriority="high" />
              <span className="vis-tag">{cat.icon} · {cat.label}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============ METRICS ============ */}
      <section className="metrics">
        <div className="container metric-row" data-stagger>
          {cat.metrics.map(([n, s, l]) => (
            <div key={l}><b><span data-count={n}>{n}</span>{s}</b><small>{l}</small></div>
          ))}
        </div>
      </section>

      {/* ============ SERVICES LIST ============ */}
      <section className="sec">
        <div className="container">
          <p className="eyebrow" data-fade>What we offer</p>
          <Split text={`${cat.services.length} ways we help you *win.*`} className="h-xl" />
          <HoverRows items={cat.services} />
        </div>
      </section>

      <Marquee items={cat.tech} reverse className="marquee-outline" />

      {/* ============ DELIVERABLES ============ */}
      <section className="sec">
        <div className="container">
          <p className="eyebrow" data-fade>What you get</p>
          <Split text="Built-in, not *bolted on.*" className="h-xl" />
          <div className="deliv-grid" data-stagger>
            {cat.deliverables.map(([t, p], i) => (
              <article className="deliv spot" key={t} data-tilt>
                <b>0{i + 1}</b><h3>{t}</h3><p>{p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PROCESS TIMELINE ============ */}
      <section className="sec timeline-sec">
        <div className="container timeline-grid">
          <div className="tl-sticky">
            <p className="eyebrow" data-fade>How we work</p>
            <Split text="A clear path from *idea* to launch." className="h-xl" />
          </div>
          <div className="timeline">
            <span className="tl-line"><i /></span>
            {cat.process.map(([t, p], i) => (
              <article className="tl-step" key={t}>
                <span className="tl-dot" />
                <small>Step 0{i + 1}</small>
                <h3>{t}</h3>
                <p>{p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="sec faq-sec">
        <div className="container faq-grid">
          <div>
            <p className="eyebrow" data-fade>FAQ</p>
            <Split text="Questions, *answered.*" className="h-xl" />
          </div>
          <Faq items={cat.faqs} />
        </div>
      </section>

      {/* ============ OTHER SERVICES ============ */}
      <section className="sec others">
        <div className="container">
          <p className="eyebrow" data-fade>Explore more</p>
          <div className="other-grid" data-stagger>
            {others.map((c) => (
              <Link to={`/services/${c.slug}`} key={c.slug} className="other spot" data-cursor="Open">
                <b>{c.icon}</b><h3>{c.title}</h3><span className="circle"><ArrowUpRight size={18} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container cta-in">
          <Split text={`Ready for *${cat.label.toLowerCase()}* that works?`} className="h-xxl" />
          <Button to={`/contact?need=${encodeURIComponent(cat.services[0].title)}`} data-fade>Start your project</Button>
        </div>
      </section>
    </div>
  )
}
