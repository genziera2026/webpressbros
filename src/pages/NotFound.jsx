import { useRef } from 'react'
import { useGSAP, heroIntro } from '../lib/gsap'
import Split from '../components/Split'
import Button from '../components/Button'
import SEO from '../components/SEO'

export default function NotFound() {
  const root = useRef(null)
  useGSAP(() => { heroIntro() }, { scope: root })
  return (
    <div ref={root}>
      <SEO title="Page not found | Webpressbros" description="This page could not be found." path="/404" />
      <section className="page-hero nf" data-hero>
        <div className="hero-bg" aria-hidden="true"><div className="orb small" /><div className="grain" /></div>
        <div className="container">
          <p className="eyebrow hf">Error 404</p>
          <Split as="h1" text="Lost in *space.*" className="h-xxl" />
          <p className="lead hf">The page you’re after doesn’t exist or has moved.</p>
          <div className="btn-row hf"><Button to="/">Back to home</Button></div>
        </div>
      </section>
    </div>
  )
}
