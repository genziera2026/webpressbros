import { Link } from 'react-router-dom'
import { categories } from '../data/services'
import Button from './Button'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="foot-cta">
        <p className="eyebrow">Have a project in mind?</p>
        <Link to="/contact" className="foot-big" data-cursor="Let’s talk">Let’s build<br />something <i>great.</i></Link>
        <Button to="/contact">Start a project</Button>
      </div>
      <div className="foot-grid">
        <div>
          <img src="/logo.png" alt="Webpressbros" width="150" height="43" />
          <p className="foot-about">Independent digital growth studio: web, apps, SEO, AEO and AI systems that grow business.</p>
        </div>
        <div>
          <h4>Services</h4>
          {categories.map((c) => <Link key={c.slug} to={`/services/${c.slug}`}>{c.title}</Link>)}
        </div>
        <div>
          <h4>Studio</h4>
          <Link to="/#about">About</Link>
          <Link to="/#work">Work</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h4>Say hello</h4>
          <a href="mailto:hello@webpressbros.com">hello@webpressbros.com</a>
          <a href="tel:+353831352574">+353 83 135 2574</a>
          <a href="#top" onClick={(e) => { e.preventDefault(); window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Back to top ↑</a>
        </div>
      </div>
      <p className="foot-watermark" aria-hidden="true">Webpressbros</p>
      <p className="foot-legal">© {new Date().getFullYear()} Webpressbros. All rights reserved.</p>
    </footer>
  )
}
