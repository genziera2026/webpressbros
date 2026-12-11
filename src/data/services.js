import webOverview from '../assets/service-ui/web-overview.jpg'
import appOverview from '../assets/service-ui/app-overview.jpg'
import seoOverview from '../assets/service-ui/seo-overview.jpg'
import aiOverview from '../assets/service-ui/ai-overview.jpg'
import designOverview from '../assets/service-ui/design-overview.jpg'
import webOverviewSmall from '../assets/service-ui/web-overview-600.jpg'
import appOverviewSmall from '../assets/service-ui/app-overview-600.jpg'
import seoOverviewSmall from '../assets/service-ui/seo-overview-600.jpg'
import aiOverviewSmall from '../assets/service-ui/ai-overview-600.jpg'
import designOverviewSmall from '../assets/service-ui/design-overview-600.jpg'
import homeWeb from '../assets/service-ui/home-web.jpg'
import homeApp from '../assets/service-ui/home-app.jpg'
import homeSearch from '../assets/service-ui/home-search.jpg'
import homeAi from '../assets/service-ui/home-ai.jpg'
import homeDesign from '../assets/service-ui/home-design.jpg'

const serviceImages = import.meta.glob('../assets/service-ui/*.jpg', {
  eager: true,
  import: 'default',
})

export const SITE = 'https://webpressbros.com'

/* ------------------------------------------------------------------ */
/*  Raw catalogue: slug, title, group, description, tech                */
/* ------------------------------------------------------------------ */
export const serviceCatalog = [
  ['website-design', 'Website Design & Development', 'Web', 'Business sites, landing pages, redesigns, speed and Core Web Vitals optimisation.', ['WordPress', 'Elementor', 'Webflow', 'Next.js', 'Tailwind', 'GSAP']],
  ['cms-development', 'CMS Development', 'Web', 'Custom and headless CMS with easy editing, multi-language and role-based access.', ['WordPress', 'Strapi', 'Sanity', 'Contentful', 'Payload CMS']],
  ['react-web-apps', 'React / Next.js Web Apps', 'Web', 'Fast, SEO-friendly apps, dashboards, portals and PWAs.', ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL']],
  ['ecommerce', 'E-Commerce Development', 'Web', 'Secure stores, payment gateways and inventory automation.', ['WooCommerce', 'Shopify', 'Stripe', 'Razorpay', 'PayPal']],
  ['saas', 'SaaS Product Development', 'Web', 'From MVP to scale: subscriptions, multi-tenant architecture and analytics.', ['Next.js', 'NestJS', 'PostgreSQL', 'Stripe Billing', 'AWS']],
  ['crm', 'CRM Development', 'Web', 'Custom CRMs, lead pipelines, automation, reports and integrations.', ['React', 'Node.js', 'HubSpot', 'Zoho', 'WhatsApp API']],
  ['android-app', 'Android App Development', 'Mobile Apps', 'Native Android apps with smooth UX and Play Store launch.', ['Kotlin', 'Jetpack Compose', 'Firebase', 'Room', 'Retrofit']],
  ['ios-app', 'iOS App Development', 'Mobile Apps', 'Native iPhone and iPad apps with App Store publishing.', ['Swift', 'SwiftUI', 'Core Data', 'Apple Pay', 'TestFlight']],
  ['cross-platform', 'Cross-Platform Apps', 'Mobile Apps', 'One codebase for Android and iOS.', ['React Native', 'Expo', 'Flutter', 'Firebase', 'Supabase']],
  ['seo', 'SEO Optimization', 'SEO & AEO', 'On-page, technical, local and content SEO with monthly reporting.', ['Ahrefs', 'Semrush', 'Search Console', 'GA4', 'Screaming Frog']],
  ['aeo', 'AEO — Answer Engine Optimization', 'SEO & AEO', 'Get cited in AI Overviews, ChatGPT, Perplexity and Gemini.', ['Schema', 'E-E-A-T', 'Entity SEO', 'FAQ', 'Structured Data']],
  ['ai-automation', 'AI Automation Solutions', 'AI & Automation', 'Automate repetitive tasks, chatbots, CRMs and lead nurturing.', ['n8n', 'Make', 'Zapier', 'OpenAI APIs', 'RAG']],
  ['ai-agents', 'AI Chatbots & Agents', 'AI & Automation', 'Support and sales bots trained on your data, around the clock.', ['RAG', 'OpenAI', 'Claude', 'WhatsApp API']],
  ['brand-uiux', 'Brand Identity & UI/UX Design', 'Design & Marketing', 'Logos, design systems, wireframes and prototypes.', ['Figma', 'Illustrator', 'Photoshop']],
  ['meta-ads', 'Meta Ads', 'Design & Marketing', 'Facebook, Instagram and Messenger campaigns that drive leads and sales.', ['Meta Ads', 'Analytics', 'Creative']],
  ['social-content', 'Social Media & Content Creation', 'Design & Marketing', 'Blogs, reels, videos, visuals and analytics.', ['Content', 'Reels', 'Analytics']],
  ['maintenance', 'Website Maintenance & White Label', 'Design & Marketing', 'Backups, security, updates and reliable agency partnerships.', ['WordPress', 'Security', 'Cloud']],
].map(([slug, title, group, description, tech], i) => ({
  slug, title, group, description, tech, n: String(i + 1).padStart(2, '0'), isNew: slug === 'aeo',
  image: serviceImages[`../assets/service-ui/${slug}.jpg`],
}))

export const serviceGroups = ['All', 'Web', 'Mobile Apps', 'SEO & AEO', 'AI & Automation', 'Design & Marketing']

/* ------------------------------------------------------------------ */
/*  Category (landing) pages: /services/:slug                           */
/*  In `headline`, text between *stars* is highlighted; "|" = line break */
/* ------------------------------------------------------------------ */
const rawCategories = [
  {
    slug: 'web', group: 'Web', label: 'Web', icon: '01',
    title: 'Web Design & Development',
    headline: 'Websites that *look sharp* | and *convert harder.*',
    tagline: 'Fast, SEO-ready websites, CMS builds, web apps and online stores, designed to turn visitors into customers.',
    metaDescription: 'Custom website design, CMS, React/Next.js apps, e-commerce, SaaS and CRM development. Fast, SEO-ready and built to convert.',
    image: webOverview,
    imageSmall: webOverviewSmall,
    homeImage: homeWeb,
    metrics: [[95, '+', 'Lighthouse performance'], [100, '+', 'Sites launched'], [2, 'x', 'Average conversion lift']],
    deliverables: [
      ['Conversion-first design', 'Layouts built around your funnel, not around trends.'],
      ['Core Web Vitals tuned', 'Sub-2s loads, clean LCP/CLS and a green Lighthouse score.'],
      ['Built-in technical SEO', 'Semantic markup, schema, sitemaps and clean URLs from day one.'],
      ['Motion that earns attention', 'GSAP micro-interactions that guide, never distract.'],
      ['Easy content editing', 'A CMS your team can actually use, with roles and previews.'],
      ['Secure & scalable hosting', 'CDN, backups, SSL and monitoring set up properly.'],
    ],
    process: [
      ['Discover', 'Goals, audience, competitors and a clear scope.'],
      ['Design', 'Wireframes, UI and an interactive prototype you approve.'],
      ['Build', 'Clean, tested code with weekly demos.'],
      ['Launch & grow', 'Go-live, analytics, SEO and ongoing optimisation.'],
    ],
    faqs: [
      ['How long does a website take to build?', 'A business website usually takes 3–6 weeks. E-commerce, SaaS and custom web apps take 8–16 weeks depending on scope. You get a fixed timeline after discovery.'],
      ['Will my website be SEO-friendly?', 'Yes. Every build includes technical SEO: semantic HTML, fast load times, schema markup, XML sitemap, meta setup and clean URL structure.'],
      ['Can I edit the website myself?', 'Absolutely. We set up WordPress, Sanity, Strapi or another CMS with a simple editing experience, plus a short training session.'],
      ['Do you offer maintenance after launch?', 'Yes. Our maintenance plans cover backups, security, updates, uptime monitoring and small design or content changes.'],
    ],
  },
  {
    slug: 'app', group: 'Mobile Apps', label: 'Apps', icon: '02',
    title: 'Mobile App Development',
    headline: 'Mobile apps *people* | actually *keep using.*',
    tagline: 'Native Android, native iOS or one cross-platform codebase, designed for smooth UX and shipped to the stores.',
    metaDescription: 'Android, iOS and cross-platform (React Native, Flutter) app development with UX design, store launch and ongoing support.',
    image: appOverview,
    imageSmall: appOverviewSmall,
    homeImage: homeApp,
    metrics: [[4, '.8★', 'Average store rating'], [60, '+', 'Apps shipped'], [99, '%', 'Crash-free sessions']],
    deliverables: [
      ['Product & UX strategy', 'User flows and prototypes validated before a line of code.'],
      ['Native performance', 'Kotlin, Swift or React Native tuned for 60fps.'],
      ['Backend & APIs', 'Auth, push notifications, payments and real-time data.'],
      ['Store launch support', 'Listings, screenshots, review handling for Play Store and App Store.'],
      ['Analytics & crash tracking', 'Know what users do and fix issues before they churn.'],
      ['Updates & scaling', 'Roadmap-driven releases after launch.'],
    ],
    process: [
      ['Define', 'Features, platforms, budget and MVP scope.'],
      ['Prototype', 'Clickable UI to test the idea with real users.'],
      ['Develop', 'Agile sprints with TestFlight / internal testing builds.'],
      ['Publish', 'Store submission, monitoring and iteration.'],
    ],
    faqs: [
      ['Native or cross-platform: which should I choose?', 'If you need the best possible performance or deep device features, go native. For faster launch and lower cost across both platforms, React Native or Flutter is usually the right call. We advise honestly after a short discovery.'],
      ['How much does an app cost?', 'An MVP typically starts from a few thousand dollars and scales with features, platforms and integrations. We give a fixed quote after scoping.'],
      ['Will you publish it to the stores?', 'Yes. We handle Apple Developer and Google Play setup, listings, assets and review submissions.'],
      ['Can you improve my existing app?', 'Yes. We audit performance, UX and code quality, then fix, refactor or extend what you already have.'],
    ],
  },
  {
    slug: 'seo-aeo', group: 'SEO & AEO', label: 'SEO & AEO', icon: '03',
    title: 'SEO & AEO',
    headline: 'Rank on *Google.* | Get *cited by AI.*',
    tagline: 'Classic SEO for search results, plus Answer Engine Optimization so ChatGPT, Gemini, Perplexity and AI Overviews recommend your brand.',
    metaDescription: 'SEO and AEO (Answer Engine Optimization) services: technical, on-page and local SEO plus structured data and entity optimization to get cited in AI answers.',
    image: seoOverview,
    imageSmall: seoOverviewSmall,
    homeImage: homeSearch,
    metrics: [[230, '%', 'Avg. organic traffic growth'], [3, 'x', 'More qualified leads'], [50, '+', 'Page-1 keyword wins']],
    deliverables: [
      ['Technical SEO audit', 'Crawl, index, speed and architecture issues fixed first.'],
      ['Keyword & intent mapping', 'Content planned around what buyers actually search.'],
      ['AEO & structured data', 'FAQ, HowTo, Organization and Product schema for AI answers.'],
      ['Entity & E-E-A-T building', 'Authority signals that make AI trust and cite you.'],
      ['Content that earns links', 'Helpful long-form, comparisons and data-led pieces.'],
      ['Monthly reporting', 'Clear GA4 and Search Console reports, no jargon.'],
    ],
    process: [
      ['Audit', 'Technical, content and competitor analysis.'],
      ['Strategy', 'Keyword, entity and AEO roadmap with priorities.'],
      ['Execute', 'On-page, technical, content and schema rollout.'],
      ['Measure', 'Rankings, citations, traffic and revenue tracking.'],
    ],
    faqs: [
      ['What is AEO (Answer Engine Optimization)?', 'AEO is the practice of structuring your content, schema and brand entity so AI assistants and answer engines, like ChatGPT, Gemini, Perplexity and Google AI Overviews, can understand, trust and cite you in their answers.'],
      ['How is AEO different from SEO?', 'SEO helps you rank in a list of links. AEO helps you become the answer itself. They share foundations (quality content, technical health) but AEO adds concise answer formatting, structured data and entity authority.'],
      ['How long until I see SEO results?', 'Most sites see early movement in 6–12 weeks and compounding growth by month 4–6, depending on competition and starting authority.'],
      ['Do you guarantee rankings?', 'No one honestly can. We guarantee transparent work, clear reporting and a strategy built on proven fundamentals.'],
    ],
  },
  {
    slug: 'ai-automation', group: 'AI & Automation', label: 'AI', icon: '04',
    title: 'AI & Automation',
    headline: 'Automate the *busywork.* | Scale the *wins.*',
    tagline: 'AI chatbots, agents and workflow automation that qualify leads, answer customers and remove repetitive tasks.',
    metaDescription: 'AI automation, chatbots and agents trained on your data: n8n, Make, Zapier, OpenAI and RAG workflows that save hours every week.',
    image: aiOverview,
    imageSmall: aiOverviewSmall,
    homeImage: homeAi,
    metrics: [[20, 'h', 'Saved per week, on average'], [24, '/7', 'Always-on support'], [70, '%', 'Faster lead response']],
    deliverables: [
      ['Workflow automation', 'n8n, Make and Zapier flows connecting your tools.'],
      ['AI chatbots & agents', 'Trained on your content, with human hand-off.'],
      ['Lead qualification', 'Capture, score and route leads automatically.'],
      ['CRM & WhatsApp integrations', 'Meet customers on the channels they use.'],
      ['RAG knowledge bases', 'Answers grounded in your documents, not guesses.'],
      ['Monitoring & guardrails', 'Logs, limits and review loops for safe automation.'],
    ],
    process: [
      ['Map', 'Find the repetitive work worth automating.'],
      ['Prototype', 'A working flow in days, not months.'],
      ['Integrate', 'Connect CRM, email, WhatsApp and data sources.'],
      ['Improve', 'Measure, tune and expand what works.'],
    ],
    faqs: [
      ['Which processes can be automated?', 'Lead capture and follow-up, support replies, appointment booking, invoicing reminders, reporting and data syncing between tools are the most common wins.'],
      ['Is my data safe?', 'We use scoped API keys, role-based access and, where required, private or self-hosted setups. Your data is never used to train public models.'],
      ['Will the chatbot replace my team?', 'No. It handles repetitive questions and hands over to a human when needed, so your team focuses on higher-value work.'],
      ['Which tools do you use?', 'n8n, Make, Zapier, OpenAI and Claude APIs, vector databases and your existing CRM, whichever fits your stack.'],
    ],
  },
  {
    slug: 'design-marketing', group: 'Design & Marketing', label: 'Brand & Ads', icon: '05',
    title: 'Design & Marketing',
    headline: 'Brands & campaigns | that *get remembered.*',
    tagline: 'Brand identity, UI/UX, Meta Ads and content that keep your business visible and growing.',
    metaDescription: 'Brand identity, UI/UX design, Meta Ads, social media content and website maintenance for growing businesses.',
    image: designOverview,
    imageSmall: designOverviewSmall,
    homeImage: homeDesign,
    metrics: [[3, '.2x', 'Average ROAS on Meta Ads'], [150, '+', 'Brand assets delivered'], [200, '+', 'Five-star reviews']],
    deliverables: [
      ['Logo & identity systems', 'Marks, palettes, type and usage guidelines.'],
      ['UI/UX & design systems', 'Figma libraries your developers love.'],
      ['Performance ad campaigns', 'Creative testing, tracking and budget optimisation.'],
      ['Social & video content', 'Reels, carousels and visuals that stop the scroll.'],
      ['Content strategy', 'Blogs and assets that support SEO and sales.'],
      ['Maintenance & white label', 'Reliable support for sites and agency partners.'],
    ],
    process: [
      ['Research', 'Brand, audience and market positioning.'],
      ['Create', 'Concepts, creatives and campaign assets.'],
      ['Launch', 'Go live across channels with tracking.'],
      ['Optimise', 'Learn from data and scale winners.'],
    ],
    faqs: [
      ['Do you work with agencies as a white-label partner?', 'Yes. We deliver websites, apps and SEO under your brand, with clear communication and consistent quality.'],
      ['What do I need to start Meta Ads?', 'A business page, a clear offer and a monthly ad budget. We handle creative, audiences, tracking and optimisation.'],
      ['Can you redesign only my logo?', 'Yes. We offer standalone logo and identity packages, or a full brand system if you need more.'],
      ['Do you create content regularly?', 'Yes. Monthly packages cover blogs, reels, graphics and reporting.'],
    ],
  },
]

export const categories = rawCategories.map((c) => {
  const services = serviceCatalog.filter((s) => s.group === c.group)
  const tech = [...new Set(services.flatMap((s) => s.tech))]
  return { ...c, services, tech }
})

export const getCategory = (slug) => categories.find((c) => c.slug === slug)
export const categoryOfService = (service) => categories.find((c) => c.group === service.group)
