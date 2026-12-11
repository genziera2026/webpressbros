import { useRef } from 'react'
import { useGSAP, heroIntro, initReveals } from '../lib/gsap'
import Split from '../components/Split'
import ContactWizard from '../components/ContactWizard'
import SEO from '../components/SEO'

export default function Contact() {
  const root = useRef(null)
  useGSAP(() => { heroIntro(); initReveals() }, { scope: root })
  return (
    <div ref={root}>
      <SEO title="Contact — Start a Project | Webpressbros" description="Tell us about your website, app, SEO or AEO project. We reply within 24 hours with a clear plan and a fixed quote." path="/contact" />
      <section className="page-hero contact-hero" data-hero>
        <div className="hero-bg" aria-hidden="true"><div className="orb small" /><div className="grid-lines" /><div className="grain" /></div>
        <div className="container contact-grid">
          <div>
            <p className="eyebrow hf"><span className="dot" />Contact</p>
            <Split as="h1" text="Let’s build *something* | great together." className="h-xxl" />
            <p className="lead hf">Answer a few quick questions. We’ll reply within 24 hours with next steps and a clear quote.</p>
            <ul className="contact-list hf">
              <li><small>Email</small><a href="mailto:hello@webpressbros.com">hello@webpressbros.com</a></li>
              <li><small>Phone / WhatsApp</small><a href="tel:+353831352574">+353 83 135 2574</a></li>
              <li><small>Response time</small><span>Within 24 hours</span></li>
            </ul>
          </div>
          <div className="hf"><ContactWizard /></div>
        </div>
      </section>
    </div>
  )
}
