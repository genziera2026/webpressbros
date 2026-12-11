import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { gsap, useGSAP, ScrollTrigger, heroIntro, initReveals, pointerMotion, prefersReduced } from '../lib/gsap'
import { categories, SITE } from '../data/services'
import { projects, pillars, processSteps, why, stats, marqueeWords } from '../data/content'
import teamImg from '../assets/agency-team.jpg'
import heroWeb from '../assets/service-ui/hero-web.jpg'
import heroApp from '../assets/service-ui/hero-app.jpg'
import heroSearch from '../assets/service-ui/hero-search.jpg'
import heroWebSmall from '../assets/service-ui/hero-web-360.jpg'
import heroAppSmall from '../assets/service-ui/hero-app-360.jpg'
import heroSearchSmall from '../assets/service-ui/hero-search-360.jpg'
import Split from '../components/Split'
import Button from '../components/Button'
import Marquee from '../components/Marquee'
import SEO from '../components/SEO'

const org = {
  '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'Webpressbros', url: SITE,
  description: 'Web design, mobile apps, SEO, AEO and AI automation studio.',
  email: 'hello@webpressbros.com', telephone: '+353831352574',
  sameAs: ['https://www.instagram.com/', 'https://www.linkedin.com/', 'https://www.youtube.com/'],
}

const heroCards = [
  { title: 'Web', image: heroWeb, small: heroWebSmall, width: 675, depth: -40, rotation: '-7deg' },
  { title: 'Apps', image: heroApp, small: heroAppSmall, width: 675, depth: 30, rotation: '3deg' },
  { title: 'SEO + AEO', image: heroSearch, small: heroSearchSmall, width: 822, depth: -60, rotation: '8deg' },
]
const heroImageSizes = '(min-width: 1536px) 235px, (min-width: 1024px) 16vw, (min-width: 540px) 182px, 34vw'

export default function Home() {
  const root = useRef(null)

  useGSAP(() => {
    heroIntro()
    initReveals()
    if (prefersReduced()) return

    /* hero: mouse parallax on the card stack + idle float */
    const hero = root.current.querySelector('.hero')
    const mm = gsap.matchMedia()
    mm.add(pointerMotion, () => {
      const layers = gsap.utils.toArray('.vc-par')
      const setters = layers.map((el) => ({ x: gsap.quickTo(el, 'x', { duration: 1, ease: 'power3' }), y: gsap.quickTo(el, 'y', { duration: 1, ease: 'power3' }), d: Number(el.dataset.depth) }))
      const move = (e) => {
        if (e.pointerType === 'touch') return
        const px = e.clientX / window.innerWidth - 0.5
        const py = e.clientY / window.innerHeight - 0.5
        setters.forEach((s) => { s.x(px * s.d); s.y(py * s.d) })
      }
      hero.addEventListener('pointermove', move)
      return () => hero.removeEventListener('pointermove', move)
    })
    gsap.utils.toArray('.vc-float').forEach((el, i) => gsap.to(el, { y: i % 2 ? 14 : -14, duration: 3 + i * 0.6, yoyo: true, repeat: -1, ease: 'sine.inOut' }))
    gsap.to('.orb', { yPercent: 18, xPercent: -8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
    gsap.to('.hero-copy', { yPercent: -8, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })

    /* about image: scale-down parallax */
    gsap.fromTo('.about-img img', { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.about-img', start: 'top bottom', end: 'bottom top', scrub: true } })

    /* process: pinned horizontal scroll (desktop) */
    mm.add(`(min-width: 64rem) and (min-height: 36rem) and ${pointerMotion}`, () => {
      const track = root.current.querySelector('.p-track')
      const dist = () => Math.max(0, track.scrollWidth - document.documentElement.clientWidth)
      const progress = gsap.quickSetter('.p-bar i', 'scaleX')
      gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: '.process', pin: true, scrub: 0.8, start: 'top top',
          end: () => `+=${dist()}`, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (s) => progress(s.progress),
        },
      })
      return () => progress(0)
    })

    /* projects: hover handled in CSS; reveal handled in initReveals */
    ScrollTrigger.refresh()
    return () => mm.revert()
  }, { scope: root })

  return (
    <div ref={root}>
      <SEO
        title="Webpressbros — Web Design, Apps, SEO & AEO Agency"
        description="Creative digital agency building high-performance websites, mobile apps, SEO and AEO strategies and AI automation that grow your business."
        path="/"
        jsonLd={org}
      />

      {/* ============ HERO ============ */}
      <section className="hero" data-hero id="top">
        <div className="hero-bg" aria-hidden="true"><div className="orb" /><div className="grid-lines" /><div className="grain" /></div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow hf"><span className="dot" />Independent digital growth studio / 2026</p>
            <Split as="h1" text="We build *websites,* | apps & *AI systems* | that grow business." />
            <p className="lead hf">Web design, mobile apps, SEO and AEO under one roof. We’ve helped 100+ brands rank higher, load faster and convert more.</p>
            <div className="btn-row hf">
              <Button to="/contact">Start a project</Button>
              <Button to="/services" variant="outline">Explore services</Button>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            {heroCards.map(({ title, image, small, width, depth, rotation }, index) => (
              <div className={`vc vc-${index + 1}`} key={title}>
                <div className="vc-par" data-depth={depth}>
                  <div className="vc-float" style={{ '--r': rotation }}>
                    <img src={image} srcSet={`${small} 360w, ${image} ${width}w`} sizes={heroImageSizes} width={width} height={900} alt="" decoding="async" fetchPriority={index === 1 ? 'high' : undefined} />
                    <span>{title}</span>
                  </div>
                </div>
              </div>
            ))}
            <svg className="badge-spin" viewBox="0 0 120 120">
              <defs><path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
              <text><textPath href="#circ">GOOGLE · CHATGPT · GEMINI · PERPLEXITY ·</textPath></text>
            </svg>
          </div>
        </div>
        <div className="container hero-stats hf">
          {stats.slice(0, 3).map(([n, s, l]) => <div key={l}><b>{n}{s}</b><small>{l}</small></div>)}
          <span className="scroll-hint">Scroll ↓</span>
        </div>
      </section>

      <Marquee items={marqueeWords} />

      {/* ============ ABOUT ============ */}
      <section className="sec about" id="about">
        <div className="container">
          <p className="eyebrow" data-fade>01 / About us</p>
          <Split text="We craft digital experiences for brands that want to *win.*" className="h-xl about-title" />
          <div className="about-grid">
            <div className="about-img" data-clip data-cursor="Our team"><img src={teamImg} alt="The Webpressbros team collaborating around a table" loading="lazy" width="1600" height="819" /></div>
            <div className="about-side">
              <p className="lead" data-fade>We’re a small senior team of designers, developers and search specialists. No account managers in between, no juniors learning on your budget. Just focused craft tied to the numbers that matter.</p>
              <div className="pillars" data-stagger>
                {pillars.map(([t, p], i) => (
                  <article className="spot pillar" key={t}><b>0{i + 1}</b><h3>{t}</h3><p>{p}</p></article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="sec services-home">
        <div className="container">
          <div className="sec-head">
            <div>
              <p className="eyebrow" data-fade>02 / What we do</p>
              <Split text="Everything to *grow* online, in one place." className="h-xl" />
            </div>
            <Button to="/services" variant="ghost" data-fade>All services</Button>
          </div>
          <div className="svc-grid" data-stagger>
            {categories.map((c) => (
              <Link key={c.slug} to={`/services/${c.slug}`} className="svc-card spot" data-tilt data-cursor="Explore">
                <img src={c.homeImage} alt="" loading="lazy" decoding="async" />
                <div className="svc-top"><b>{c.icon}</b><span className="circle"><ArrowUpRight size={20} /></span></div>
                <div className="svc-bot">
                  <h3>{c.title}</h3>
                  <p>{c.tagline}</p>
                  <div className="chips">{c.services.slice(0, 4).map((s) => <i key={s.slug}>{s.title.split(' ')[0]}</i>)}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PROCESS (pinned horizontal) ============ */}
      <section className="process">
        <div className="p-head">
          <p className="eyebrow">03 / How it works</p>
          <div className="p-bar"><i /></div>
        </div>
        <div className="p-track">
          <div className="p-intro">
            <Split text="Built to move *business* | forward." className="h-xl" />
            <p className="lead">A clear four-step process. Scroll to see how an idea becomes a launch.</p>
          </div>
          {processSteps.map(([n, t, p]) => (
            <article className="p-card" key={n}>
              <span className="p-num">{n}</span>
              <h3>{t}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ============ WHY + STATS ============ */}
      <section className="sec why">
        <div className="container">
          <div className="stat-band" data-stagger>
            {stats.map(([n, s, l]) => (
              <div key={l}><b><span data-count={n}>{n}</span>{s}</b><small>{l}</small></div>
            ))}
          </div>
          <div className="why-grid">
            <div>
              <p className="eyebrow" data-fade>04 / Why choose us</p>
              <Split text="Strategic expertise for your *growth journey.*" className="h-xl" />
            </div>
            <div className="why-list">
              {why.map(([t, p], i) => (
                <article key={t} className="why-item" data-fade>
                  <span>0{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{p}</p>
                  <i className="why-line" />
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ WORK ============ */}
      <section className="sec work" id="work">
        <div className="container">
          <p className="eyebrow" data-fade>05 / Selected work</p>
          <Split text="Ideas made *real.*" className="h-xl" />
          <div className="project-grid">
            {projects.map(([t, c, img]) => (
              <article className="project" key={t} data-fade data-cursor="View">
                <div className="project-img" data-parallax><img src={img} alt={t} loading="lazy" /></div>
                <p>{c}</p>
                <h3>{t} <ArrowUpRight size={22} /></h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIAL ============ */}
      <section className="quote">
        <div className="container">
          <p className="eyebrow" data-fade>Trusted globally / 200+ reviews</p>
          <Split as="blockquote" data-scrub-words text="“Working with Webpressbros has been a game-changer. Thoughtful, highly talented and incredibly responsive.”" />
          <div className="quote-by" data-fade><b>Kim Dolan Leto</b><span>Fitness Coach, USA</span></div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="cta">
        <Marquee items={['Let’s work together', 'Let’s work together']} reverse className="marquee-big" />
        <div className="container cta-in">
          <p className="eyebrow" data-fade>Ready when you are</p>
          <Split text="Let’s grow your *business.*" className="h-xxl" />
          <Button to="/contact" data-fade>Book a free call</Button>
        </div>
      </section>
    </div>
  )
}
