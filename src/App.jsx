import { useEffect, useRef, useState } from 'react'
import './App.css'
import growthArrow from './assets/arrow.webp'
import aboutBanner from './assets/banners/banner-2.webp'
import bannerMobileTablet from './assets/banners/banner-mobile-tablet.webp'
import bannerMobile800 from './assets/banners/banner-mobile-800.webp'
import gisProject from './assets/work/gis.webp'
import panlexProject from './assets/work/panlex.webp'
import revenueGrowthLogo from './assets/r-g-logo-400.webp'
import nandaniPortrait from './assets/nandani.jpg'
import shripatiPortrait from './assets/shripati-avasthi.webp'
import transformativeWork from './assets/transformative-work.webp'
import { posts } from './posts.js'
import { homeFaqs, serviceFaqs } from './faqs.js'
import { landings } from './landings.js'

const socialLinks = [
  { label: 'Instagram', text: 'ig', href: 'https://www.instagram.com/revenuegrowth009/' },
  { label: 'Facebook', text: 'fb', href: 'https://www.facebook.com/profile.php?id=61592491995696' },
  { label: 'LinkedIn', text: 'in', href: 'https://www.linkedin.com/company/revenue-growth-009/' },
]

const services = [
  {
    number: '01',
    slug: 'growth-marketing',
    name: 'Growth Marketing',
    summary: 'Acquire, engage, and retain more customers through measurable, data-backed marketing strategies.',
    headline: 'Accelerate Growth with Performance-Driven Marketing',
    description: [
      'Growth marketing goes beyond traditional advertising. It focuses on acquiring, engaging, and retaining customers using measurable, data-backed strategies that continuously improve business performance.',
      'Instead of running isolated campaigns, we create an integrated marketing ecosystem that helps your business grow consistently across every digital touchpoint.',
    ],
    offerings: ['Meta Ads (Facebook & Instagram)', 'Google Ads', 'Search Engine Marketing (SEM)', 'Performance Marketing Campaigns', 'Lead Generation Campaigns', 'Marketing Strategy & Analytics', 'Campaign Optimization', 'Customer Acquisition Strategy'],
    result: 'More qualified leads, lower acquisition costs, and consistent, measurable revenue growth.',
  },
  {
    number: '02',
    slug: 'search-ai-visibility',
    name: 'Search & AI Visibility',
    heading: 'AI SEO Services for Google and AI Search',
    summary: 'Increase your visibility across Google, search engines, and AI-powered discovery platforms.',
    headline: 'Get Found Where Your Customers Are Searching',
    description: [
      "Search is evolving beyond Google. Today’s customers discover businesses through search engines, AI assistants, voice search, and generative AI platforms.",
      'We help your brand increase visibility across both traditional search and AI-powered search experiences, ensuring your business is discoverable wherever customers are looking.',
    ],
    offerings: ['Search Engine Optimization (SEO)', 'Local SEO', 'Google Business Profile Optimization', 'Technical SEO', 'Content Optimization', 'AI Search Optimization', 'Generative Engine Optimization (GEO)', 'AI Visibility Strategy'],
    result: 'Higher rankings, increased organic traffic, and stronger visibility across Google and AI platforms.',
  },
  {
    number: '03',
    slug: 'conversion-optimization',
    name: 'Conversion Optimization',
    summary: 'Turn more website visitors into qualified leads and paying customers.',
    headline: 'Turn More Visitors into Paying Customers',
    description: [
      'Driving traffic is only half the equation. The real growth happens when visitors become customers.',
      'Our Conversion Rate Optimization (CRO) strategies identify friction points across your website and sales funnel, helping improve user experience, increase conversions, and maximize every marketing investment.',
    ],
    offerings: ['Conversion Rate Optimization (CRO)', 'Landing Page Design', 'Sales Funnel Strategy', 'Funnel Optimization', 'A/B Testing', 'User Experience Optimization', 'Lead Capture Optimization', 'Website Performance Analysis'],
    result: 'More leads, higher conversion rates, and increased revenue without increasing ad spend.',
  },
  {
    number: '04',
    slug: 'ai-marketing-automation',
    name: 'AI Marketing Automation',
    summary: 'Automate repetitive workflows, improve customer experiences, and scale your growth smarter.',
    headline: 'Automate Your Growth. Scale Smarter.',
    description: [
      'Businesses shouldn’t waste time on repetitive tasks. AI automation enables faster operations, better customer experiences, and improved marketing performance.',
      'We design intelligent workflows that automate customer interactions, streamline operations, and help your team focus on growth.',
    ],
    offerings: ['Workflow Automation', 'CRM Automation', 'Lead Management', 'Lead Nurturing', 'Email Automation', 'AI Chatbots', 'Marketing Automation', 'Customer Journey Automation'],
    result: 'Faster response times, better customer engagement, and increased operational efficiency.',
  },
  {
    number: '05',
    slug: 'founder-brand-authority',
    name: 'Founder & Brand Authority',
    summary: 'Build credibility and attract valuable opportunities through strategic thought leadership.',
    headline: 'Build Trust Before You Sell',
    description: [
      'People don’t just buy products—they buy from brands and leaders they trust.',
      'We help founders and businesses establish authority through strategic content, personal branding, and thought leadership that strengthens credibility and attracts high-value opportunities.',
    ],
    offerings: ['Founder Branding', 'LinkedIn Personal Branding', 'Thought Leadership Strategy', 'Executive Content Creation', 'Brand Positioning', 'PR Strategy', 'Reputation Management', 'Content Strategy'],
    result: 'Increased credibility, stronger brand perception, and higher-quality business opportunities.',
  },
  {
    number: '06',
    slug: 'marketplace-growth',
    name: 'Marketplace Growth',
    summary: 'Improve product visibility, conversions, and sales across leading digital marketplaces.',
    headline: 'Scale Your Sales Across Digital Marketplaces',
    description: [
      'Selling on marketplaces requires more than listing products. Success depends on visibility, optimized product pages, advertising, pricing, and continuous performance improvement.',
      'We help brands grow their presence across leading marketplaces while improving conversion rates and maximizing sales.',
    ],
    offerings: ['Amazon Growth Strategy', 'Marketplace SEO', 'Product Listing Optimization', 'Amazon Advertising', 'Performance Analytics', 'Marketplace Account Management', 'Product Launch Strategy', 'Sales Optimization'],
    result: 'Higher product visibility, increased marketplace sales, and sustainable revenue growth.',
  },
  {
    number: '07',
    slug: 'influencer-marketing',
    name: 'Influencer Marketing',
    heading: 'Influencer Marketing Agency in Delhi NCR',
    summary: 'Reach the right audience through trusted creators who drive real engagement and sales.',
    headline: 'Let Trusted Voices Grow Your Brand',
    description: [
      "Today's customers trust creators more than ads. The right influencer can introduce your brand to an engaged audience that is ready to listen.",
      'We connect your brand with the right creators, manage campaigns end to end, and measure every collaboration so your influencer spend drives real business results.',
    ],
    offerings: ['Influencer Discovery', 'Creator Partnerships', 'Instagram & YouTube Campaigns', 'LinkedIn Influencer Marketing', 'Micro-Influencer Campaigns', 'UGC Content Creation', 'Campaign Management', 'Performance Tracking & Reporting'],
    result: 'Wider brand reach, stronger audience trust, and more qualified leads and sales.',
  },
]

function ServiceCards() {
  return (
    <div className="service-grid">
      {services.map(({ slug, name, summary }) => (
        <a href={`/services/${slug}`} key={slug} aria-label={`Learn more about ${name}`}>
          <article><h3>{name}</h3><p>{summary}</p><span className="service-card-link">Explore service <b aria-hidden="true">↗</b></span></article>
        </a>
      ))}
    </div>
  )
}

function FaqList({ faqs }) {
  if (!faqs?.length) return null
  return (
    <div className="faq">
      <span className="eyebrow">FAQ</span>
      <h2>Frequently Asked Questions</h2>
      {faqs.map(([question, answer]) => (
        <details key={question}>
          <summary>{question}</summary>
          <p><RichText text={answer} /></p>
        </details>
      ))}
    </div>
  )
}

const homeInsights =posts.slice(0, 3).map(({ slug, cover, title, category }) => ({ href: `/blog/${slug}`, image: cover, title, category }))

// Web3Forms emails each lead to the inbox this key was created for. The key is public by design.
const WEB3FORMS_ACCESS_KEY = '106ddd05-abdd-4cf6-ad52-270df67f5c96'

// Every "Schedule a call" / "Start a project" button opens the lead form rendered by <Root>.
const openLeadForm = () => window.dispatchEvent(new Event('open-lead-form'))

function LeadForm() {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState('idle')
  const firstField = useRef(null)

  useEffect(() => {
    const show = () => { setStatus('idle'); setOpen(true) }
    window.addEventListener('open-lead-form', show)
    return () => window.removeEventListener('open-lead-form', show)
  }, [])

  useEffect(() => {
    if (!open) return
    firstField.current?.focus()
    const closeOnEscape = (event) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  if (!open) return null

  const submit = async (event) => {
    event.preventDefault()
    const { name, phone, email, botcheck } = Object.fromEntries(new FormData(event.currentTarget))
    setStatus('sending')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New lead from revenuegrowth.in: ${name}`,
          from_name: 'Revenue Growth website',
          name, phone, email, botcheck,
          page: window.location.href,
        }),
      })
      const result = await response.json()
      setStatus(result.success ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="lead-overlay" onClick={(event) => { if (event.target === event.currentTarget) setOpen(false) }}>
      {status === 'sent' ? (
        <div className="lead-form" role="dialog" aria-modal="true" aria-labelledby="lead-form-title">
          <button type="button" className="lead-close" onClick={() => setOpen(false)} aria-label="Close">×</button>
          <span className="eyebrow">Thank you</span>
          <h2 id="lead-form-title">We’ve got your details</h2>
          <p>Our team will call you shortly.</p>
          <button type="button" className="pill" onClick={() => setOpen(false)}>Close</button>
        </div>
      ) : (
        <form className="lead-form" onSubmit={submit} role="dialog" aria-modal="true" aria-labelledby="lead-form-title">
          <button type="button" className="lead-close" onClick={() => setOpen(false)} aria-label="Close">×</button>
          <span className="eyebrow">Schedule a call</span>
          <h2 id="lead-form-title">Let’s grow your business</h2>
          <p>Share your details and our team will call you.</p>
          <label>Name<input ref={firstField} name="name" autoComplete="name" required /></label>
          <label>Phone<input name="phone" type="tel" autoComplete="tel" inputMode="tel" pattern="[0-9+\s\-]{8,15}" title="Enter a valid phone number" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          <input type="checkbox" name="botcheck" className="lead-honeypot" tabIndex="-1" autoComplete="off" aria-hidden="true" />
          {status === 'error' && <p className="lead-error" role="alert">Something went wrong. Please try again or email nandni@revenuegrowth.in.</p>}
          <button type="submit" className="pill" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Schedule a call'}</button>
        </form>
      )}
    </div>
  )
}

const testimonials = [
  {
    name: 'Amit Kharbanda',
    designation: 'Founder & CEO, Global Infra Solutions',
    quote: "Revenue Growth has been a reliable marketing partner for our business. Their team understands our goals, communicates clearly, and consistently delivers quality work. We've seen better online visibility and a noticeable increase in genuine business inquiries.",
  },
  {
    name: 'Deepak Kohli',
    designation: 'CEO, Panlex LLP',
    quote: "Revenue Growth helped us establish a strong digital presence from the ground up. From designing our print materials to building our social media presence, their team delivered everything with professionalism and attention to detail. They've been a dependable partner throughout our branding journey.",
  },
]

function Testimonials() {
  return (
    <div className="quote-grid">
      {testimonials.map(({ name, designation, quote }) => (
        <blockquote key={name}>
          <span>“</span>
          <p>{quote}</p>
          <footer><strong>{name}</strong><small>{designation}</small></footer>
        </blockquote>
      ))}
    </div>
  )
}

function Logo() {
  return <a className="logo" href="/" aria-label="Revenue Growth home"><img src={revenueGrowthLogo} alt="Revenue Growth" /></a>
}

function SiteHeader({ onStartProject }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="nav-shell">
      <Logo />
      <button className="menu-button" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>☰</button>
      <nav className={menuOpen ? 'open' : ''} onClick={() => setMenuOpen(false)}>
        <a href="/#clients">Clients</a><a href="/services">Services</a><a href="/about">About</a><a href="/blog">Blog</a>
        <button className="pill" onClick={onStartProject}>Start a project</button>
      </nav>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="footer" id="contact">
      <div className="wrap footer-grid"><div><h2>Let’s Talk</h2><a href="mailto:nandni@revenuegrowth.in">nandni@revenuegrowth.in</a><a href="tel:+919999005697">+91 99990 05697</a><div className="socials">{socialLinks.map(({ label, text, href }) => <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer">{text}</a>)}</div></div>
        <div className="footer-links"><a href="/#work">Work</a><a href="/about">About</a><a href="/#clients">Clients</a><a href="/blog">Blog</a><a href="/services">Services</a><a href="mailto:nandni@revenuegrowth.in">Contact</a><a href="/services">Industries</a>{landings.map(({ slug, name }) => <a key={slug} href={`/${slug}`}>{name}</a>)}</div>
      </div><div className="wrap copyright">© 2026 Revenue Growth <span>Built for what’s next.</span></div>
    </footer>
  )
}

function HeroSection({ onScheduleCall, about = false }) {
  return (
      <section className={`hero-section ${about ? 'about-page-hero' : 'home-hero'}`}>
        <picture className="hero-banner">
          <img src={about ? aboutBanner : bannerMobileTablet} srcSet={about ? undefined : `${bannerMobile800} 800w, ${bannerMobileTablet} 1900w`} sizes="100vw" alt="" aria-hidden="true" fetchPriority="high" />
        </picture>
      {about ? (
        <div className="hero-copy about-hero-copy">
          <p className="about-hero-label">About Us</p>
          <h1>Driving Measurable Success in the Digital Economy.</h1>
          <h2>We do not just market. We scale businesses.</h2>
        </div>
      ) : (
        <div className="hero-copy">
          <h1>B2B Growth Marketing Agency in Faridabad, Delhi NCR</h1>
          <p className="hero-tagline">Your next stage of growth starts here.</p>
          <button className="pill" onClick={onScheduleCall}>Schedule a call</button>
        </div>
      )}
      <img className="growth-arrow" src={growthArrow} alt="" aria-hidden="true" />
    </section>
  )
}

function MakeItHappen({ onScheduleCall }) {
  const ctaRef = useRef(null)

  useEffect(() => {
    const section = ctaRef.current
    if (!section) return

    const topText = section.querySelector('.marquee-top')
    const bottomText = section.querySelector('.marquee-bottom')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let animationFrame

    const updateMarquees = () => {
      const rect = section.getBoundingClientRect()
      const travelArea = window.innerHeight + rect.height
      const progress = Math.min(Math.max((window.innerHeight - rect.top) / travelArea, 0), 1)
      const offset = reduceMotion ? 0 : (progress - 0.5) * 360

      topText.style.setProperty('--marquee-shift', `${offset}px`)
      bottomText.style.setProperty('--marquee-shift', `${-offset}px`)
      animationFrame = undefined
    }

    const requestUpdate = () => {
      if (!animationFrame) animationFrame = requestAnimationFrame(updateMarquees)
    }

    updateMarquees()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      if (animationFrame) cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <section className="cta" ref={ctaRef}>
      <div className="marquee marquee-top" aria-hidden="true">Make It Happen Make It Happen Make It Happen Make It Happen</div>
      <div className="marquee marquee-bottom" aria-hidden="true">Make It Happen Make It Happen Make It Happen Make It Happen</div>
      <h2>Make It <em>Happen</em></h2>
      <button className="pill" onClick={onScheduleCall}>Schedule a call</button>
    </section>
  )
}

function App() {

  return (
    <main id="top">
      <SiteHeader onStartProject={openLeadForm} />

      <HeroSection onScheduleCall={openLeadForm} />

      <section className="about wrap" id="about">
        <div className="about-image">
          <img loading="lazy" decoding="async" src={transformativeWork} alt="Creative professional working at a laptop" />
        </div>
        <div className="about-copy">
          <p>We believe marketing should create measurable business outcomes—not just impressions, clicks, or followers.</p>
          <p>Every campaign, every strategy, and every decision is designed to generate qualified leads, increase conversions, and drive sustainable revenue growth.</p>
          <p>From AI-powered automation to performance marketing and conversion optimization, we build systems that help businesses scale with confidence.</p>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="wrap">
          <h2 className="section-title">Our Services</h2>
          <ServiceCards />
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="wrap">
          <h2 className="section-title light">See Our Work</h2>
          <div className="work-grid">
            <a href="#contact" className="project" aria-label="View the Global Infra Solutions project"><img loading="lazy" decoding="async" src={gisProject} alt="Global Infra Solutions interior project" /></a>
            <a href="#contact" className="project" aria-label="View the Panlex LLP project"><img loading="lazy" decoding="async" src={panlexProject} alt="Panlex LLP law firm project" /></a>
          </div>
        </div>
      </section>

      <section className="testimonials wrap" id="clients">
        <h2 className="section-title">Our Clients Say</h2>
        <Testimonials />
      </section>

      <section className="wrap home-faq"><FaqList faqs={homeFaqs} /></section>

      <MakeItHappen onScheduleCall={openLeadForm} />

      <section className="insights" id="insights">
        <div className="wrap"><h2 className="section-title light centered">News + Insights</h2><div className="article-grid">
          {homeInsights.map(({ href, image, title, category }) => <a href={href} key={title}><img loading="lazy" decoding="async" src={image} alt={title} /><span>{category}</span><h3>{title}</h3><b>Read insight ↗</b></a>)}
        </div></div>
      </section>

      <SiteFooter />
    </main>
  )
}

const team = [
  [nandaniPortrait, 'Nandani', 'Company Director'],
  [shripatiPortrait, 'Shripati Avasthi', 'CTO'],
]

const studioImages = [
  'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=700&q=85',
]

function AboutPage() {

  return (
    <main id="top" className="about-page">
      <SiteHeader onStartProject={openLeadForm} />

      <HeroSection onScheduleCall={openLeadForm} about />

      <section className="team-section">
        <div className="wrap">
          <div className="about-introduction">
            <p className="team-intro-copy">Revenue Growth is a premium digital strategy agency built for the modern B2B and corporate landscape. We turn complex market dynamics into streamlined, scalable revenue pipelines.</p>
          </div>

          <div className="about-philosophy">
            <span className="eyebrow">Our Core Philosophy</span>
            <h2 className="about-heading">Your growth is our business.</h2>
            <p>We align every strategy with your corporate objectives, ensuring each digital initiative is accountable to a measurable return on investment.</p>
          </div>

          <div className="about-advantage">
            <span className="eyebrow">The Revenue Growth Advantage</span>
            <h2 className="about-heading">Technology meets business economics.</h2>
            <div className="advantage-grid">
              <article>
                <h3>Data-Driven Architectures</h3>
                <p>We build marketing ecosystems grounded in empirical data, focusing on high-conversion activity and lead velocity.</p>
              </article>
              <article>
                <h3>AI-Powered Execution</h3>
                <p>We use advanced AI frameworks to improve search visibility, automate CRM workflows, and accelerate market penetration.</p>
              </article>
              <article>
                <h3>Holistic Growth Alignment</h3>
                <p>From digital authority to final funnel conversion, every touchpoint is optimized to drive bottom-line revenue.</p>
              </article>
            </div>
          </div>

          <div className="about-commitment">
            <span className="eyebrow">Our Commitment</span>
            <h2 className="about-heading">An extension of your business.</h2>
            <p>We operate with transparency and a rigorous focus on scalability, helping established enterprises and high-growth brands build authority, strengthen their digital presence, and earn market share.</p>
          </div>

          <div className="about-team">
            <h2 className="about-heading">Meet the team</h2>
            <div className="team-grid">{team.map(([image, name, designation]) => <article key={name}><img loading="lazy" decoding="async" src={image} alt={`${name}, ${designation} at Revenue Growth`} /><div><h3>{name}</h3><p>{designation}</p></div></article>)}</div>
          </div>
        </div>
      </section>

      <MakeItHappen onScheduleCall={openLeadForm} />

      <section className="studio wrap"><div className="studio-gallery">{studioImages.map((image, index) => <a key={image} href={image} target="_blank" rel="noreferrer" aria-label={`View workspace image ${index + 1}`}><img loading="lazy" decoding="async" src={image} alt={`Revenue Growth team workspace ${index + 1}`} /></a>)}</div></section>

      <SiteFooter />
    </main>
  )
}

function ServicesPage() {

  return (
    <main id="top" className="services-page">
      <SiteHeader onStartProject={openLeadForm} />

      <section className="hero-section about-page-hero services-page-hero">
        <picture className="hero-banner"><img src={aboutBanner} alt="" aria-hidden="true" /></picture>
        <div className="hero-copy about-hero-copy">
          <h1>Services</h1>
          <h2>A full-service digital innovation partner</h2>
        </div>
        <img className="growth-arrow" src={growthArrow} alt="" aria-hidden="true" />
      </section>

      <div className="services-page-gradient">
        <section className="services-overview wrap">
          <p className="services-intro">Our digital marketing services combine strategy, technology, and performance-driven execution to strengthen your online presence and create meaningful business results.</p>
          <ServiceCards />
        </section>
        <MakeItHappen onScheduleCall={openLeadForm} />
      </div>

      <SiteFooter />
    </main>
  )
}

function ServiceDetailPage({ service }) {

  return (
    <main id="top" className="service-detail-page">
      <SiteHeader onStartProject={openLeadForm} />

      <section className="service-detail-hero">
        <div className="service-detail-hero-shape" aria-hidden="true" />
        <div className="wrap service-detail-heading">
          <div className="service-detail-kicker"><span>Service</span><strong>{service.number}</strong></div>
          <h1 className={service.heading ? 'long-heading' : undefined}>{service.heading ?? service.name}</h1>
          <p>{service.headline}</p>
        </div>
        <img className="growth-arrow" src={growthArrow} alt="" aria-hidden="true" />
      </section>

      <section className="service-detail-content">
        <div className="wrap">
          <a className="back-to-services" href="/services">← All services</a>
          <div className="service-description-grid">
            <span className="eyebrow">What we do</span>
            <div>{service.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </div>

          <div className="service-offerings">
            <div className="service-offerings-heading">
              <span className="eyebrow">Capabilities</span>
              <h2>What We Offer</h2>
            </div>
            <ol>{service.offerings.map((offering, index) => <li key={offering}><span>{String(index + 1).padStart(2, '0')}</span>{offering}</li>)}</ol>
          </div>

          <div className="service-result">
            <span className="eyebrow">Expected result</span>
            <p>{service.result}</p>
          </div>

          <FaqList faqs={serviceFaqs[service.slug]} />

          <nav className="service-pagination" aria-label="Other services">
            {services.map(({ number, slug, name }) => (
              <a className={slug === service.slug ? 'active' : ''} href={`/services/${slug}`} key={slug} aria-current={slug === service.slug ? 'page' : undefined}>
                <span>{number}</span>{name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <MakeItHappen onScheduleCall={openLeadForm} />
      <SiteFooter />
    </main>
  )
}

function LandingPage({ landing }) {

  return (
    <main id="top" className="service-detail-page">
      <SiteHeader onStartProject={openLeadForm} />

      <section className="service-detail-hero">
        <div className="service-detail-hero-shape" aria-hidden="true" />
        <div className="wrap service-detail-heading">
          <h1 className="long-heading">{landing.name}</h1>
          <p>{landing.headline}</p>
          <button className="pill" onClick={openLeadForm}>Schedule a call</button>
        </div>
        <img className="growth-arrow" src={growthArrow} alt="" aria-hidden="true" />
      </section>

      <section className="service-detail-content">
        <div className="wrap">
          <div className="service-description-grid">
            <span className="eyebrow">Who we are</span>
            <div>{landing.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </div>

          {[[landing.offerTitle, landing.offers], [landing.stepsTitle, landing.steps]].map(([title, items]) => (
            <div className="service-offerings" key={title}>
              <div className="service-offerings-heading"><h2>{title}</h2></div>
              <ol className="landing-list">
                {items.map(([heading, text, href]) => <li key={heading}><h3>{href ? <a href={href}>{heading}</a> : heading}</h3><p>{text}</p></li>)}
              </ol>
            </div>
          ))}

          <div className="testimonials landing-testimonials">
            <h2 className="section-title">Our Clients Say</h2>
            <Testimonials />
          </div>

          <div className="landing-faq"><FaqList faqs={landing.faqs} /></div>
        </div>
      </section>

      <MakeItHappen onScheduleCall={openLeadForm} />
      <SiteFooter />
    </main>
  )
}

const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

// Formatted by hand so the prerendered HTML and the browser always agree.
const formatPostDate = (date) => {
  const [year, month, day] = date.split('-').map(Number)
  return `${day} ${monthNames[month - 1]} ${year}`
}

// Strips the **bold** and [text](url) markup for places that need plain text, such as structured data.
const plainText = (text) => text.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')

// Renders **bold** spans and [text](url) links inside post text.
function RichText({ text }) {
  return text.split(/(\*\*.+?\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const bold = part.match(/^\*\*(.+)\*\*$/)
    if (bold) return <strong key={i}>{bold[1]}</strong>
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      const external = /^https?:/.test(link[2])
      return <a key={i} href={link[2]} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{link[1]}</a>
    }
    return part
  })
}

function PostBlock({ block }) {
  const [type, ...content] = block
  if (type === 'h2') return <h2>{content[0]}</h2>
  if (type === 'faq') return content[0].map(([question, answer]) => <div key={question}><h3>{question}</h3><p><RichText text={answer} /></p></div>)
  if (type === 'p') return <p><RichText text={content[0]} /></p>
  if (type === 'ul' || type === 'ol') {
    const List = type
    return <List>{content[0].map((item) => <li key={item}><RichText text={item} /></li>)}</List>
  }
  if (type === 'img') return <figure><img loading="lazy" decoding="async" src={content[0]} alt={content[1]} width="1200" height="675" /></figure>
  if (type === 'table') {
    const [head, rows] = content
    return (
      <div className="post-table"><table>
        <thead><tr>{head.map((cell) => <th key={cell}>{cell}</th>)}</tr></thead>
        <tbody>{rows.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
      </table></div>
    )
  }
  return null
}

function BlogPage() {

  return (
    <main id="top" className="blog-page">
      <SiteHeader onStartProject={openLeadForm} />
      <section className="blog-hero">
        <div className="wrap">
          <span className="eyebrow">News + Insights</span>
          <h1>Revenue Growth Blog</h1>
          <p>Practical guides on B2B growth, search, AI visibility and marketing automation.</p>
        </div>
      </section>
      <section className="wrap blog-list">
        {posts.map(({ slug, cover, coverAlt, title, description, category, author, date }) => (
          <a href={`/blog/${slug}`} key={slug}>
            <img src={cover} alt={coverAlt} width="1200" height="675" />
            <div>
              <span>{category}</span>
              <h2>{title}</h2>
              <p>{description}</p>
              <small>{author} · <time dateTime={date}>{formatPostDate(date)}</time></small>
            </div>
          </a>
        ))}
      </section>
      <SiteFooter />
    </main>
  )
}

function PostPage({ post }) {

  return (
    <main id="top" className="post-page">
      <SiteHeader onStartProject={openLeadForm} />
      <article className="post">
        <header className="post-header">
          <a className="back-to-services" href="/blog">← All articles</a>
          <span className="post-category">{post.category}</span>
          <h1>{post.title}</h1>
          <p className="post-meta">By <strong>{post.author}</strong> · <time dateTime={post.date}>{formatPostDate(post.date)}</time></p>
        </header>
        <img className="post-cover" src={post.cover} alt={post.coverAlt} width="1200" height="675" fetchPriority="high" />
        <div className="post-body">
          {post.body.map((block, i) => <PostBlock block={block} key={i} />)}
          <button className="pill post-cta" onClick={openLeadForm}>Schedule a call</button>
        </div>
      </article>
      <SiteFooter />
    </main>
  )
}

function ComingSoonPage() {
  return (
    <main className="coming-soon-page">
      <div className="coming-soon-glow coming-soon-glow-one" aria-hidden="true" />
      <div className="coming-soon-glow coming-soon-glow-two" aria-hidden="true" />
      <header className="coming-soon-header">
        <img src={revenueGrowthLogo} alt="Revenue Growth" />
      </header>
      <section className="coming-soon-content">
        <p className="coming-soon-eyebrow">Something exciting is on the way</p>
        <h1>Coming <em>Soon</em></h1>
        <p className="coming-soon-message">We’re creating a new digital experience to help ambitious brands grow. Stay tuned.</p>
        <a className="pill coming-soon-contact" href="mailto:nandni@revenuegrowth.in">Get in touch</a>
      </section>
      <footer className="coming-soon-footer">
        <span>© 2026 Revenue Growth</span>
        <a href="mailto:nandni@revenuegrowth.in">nandni@revenuegrowth.in</a>
      </footer>
    </main>
  )
}

const SITE_URL = 'https://www.revenuegrowth.in'

// One consistent description of the business, reused wherever machines read who we are.
const ENTITY_DESCRIPTION = 'Revenue Growth is a B2B growth marketing agency in Faridabad, Delhi NCR, helping startups and enterprises grow through SEO, AI visibility, performance marketing, automation and influencer marketing.'

// Add the founder's LinkedIn or other profile URLs to sameAs so search and AI engines can link them.
const FOUNDER = { name: 'Nandni Verma', sameAs: [] }

const seoByPath = {
  '/': {
    title: 'B2B Growth Marketing Agency in Faridabad | Revenue Growth',
    description: 'Revenue Growth is a B2B marketing agency in Faridabad, Delhi NCR. SEO, AI visibility, automation and CRO focused on qualified leads. Schedule a call.',
    ogTitle: 'B2B Growth Marketing Agency in Faridabad | Revenue Growth',
    ogDescription: 'We build scalable marketing systems that generate qualified leads and drive sustainable revenue for startups and enterprises.',
    image: '/social-preview.jpg',
  },
  '/about': {
    title: 'About Revenue Growth | B2B Digital Strategy Experts',
    description: 'Meet the Revenue Growth team. We believe marketing should create measurable business outcomes, not just vanity metrics. Learn about our data-driven approach.',
    ogTitle: 'About Revenue Growth | B2B Digital Strategy Experts',
    ogDescription: 'Meet the team building systems that help businesses scale with confidence.',
    image: aboutBanner,
  },
  '/services': {
    title: 'Digital Marketing & AI Growth Services | Revenue Growth',
    description: 'Explore our comprehensive B2B growth services, including AI marketing automation, SEO visibility, conversion optimization, and performance marketing.',
    ogTitle: 'Digital Marketing & AI Growth Services | Revenue Growth',
    ogDescription: 'Explore our comprehensive B2B growth services designed to drive measurable business outcomes.',
    image: aboutBanner,
  },
  '/services/growth-marketing': {
    title: 'B2B Growth Marketing Services | Scale Your Revenue',
    description: "Acquire, engage, and retain more customers with Revenue Growth's data-backed growth marketing and performance strategies. Drive measurable business outcomes.",
    ogTitle: 'B2B Growth Marketing Services | Revenue Growth',
    ogDescription: 'Acquire, engage, and retain more customers with data-backed performance strategies.',
    image: aboutBanner,
  },
  '/services/search-ai-visibility': {
    title: 'AI SEO Services: Google, ChatGPT & Gemini | Revenue Growth',
    description: 'AI SEO services that combine technical SEO, content and GEO, so buyers find your brand on Google, ChatGPT, Gemini and Perplexity.',
    ogTitle: 'AI SEO Services for Google and AI Search',
    ogDescription: 'Technical SEO, content and GEO, so buyers find your brand on Google and in AI answers.',
    image: aboutBanner,
  },
  '/services/conversion-optimization': {
    title: 'Conversion Rate Optimization (CRO) Agency | Revenue Growth',
    description: 'Turn more website visitors into qualified leads and paying customers. Our CRO services optimize your digital touchpoints for maximum ROI.',
    ogTitle: 'Conversion Rate Optimization (CRO) Agency',
    ogDescription: 'Turn more website visitors into qualified leads and paying customers.',
    image: aboutBanner,
  },
  '/services/ai-marketing-automation': {
    title: 'AI Marketing Automation Services | Revenue Growth',
    description: 'Automate repetitive workflows and scale your growth smarter. We implement AI marketing automation systems that improve customer experiences and save time.',
    ogTitle: 'AI Marketing Automation Services',
    ogDescription: 'Automate repetitive workflows and scale your growth smarter with AI.',
    image: aboutBanner,
  },
  '/services/founder-brand-authority': {
    title: 'Founder Personal Branding & Authority Building Services',
    description: 'Build credibility and attract valuable B2B opportunities through strategic thought leadership and personal branding tailored for founders and CEOs.',
    ogTitle: 'Founder Personal Branding Services',
    ogDescription: 'Build credibility and attract valuable B2B opportunities through strategic thought leadership.',
    image: aboutBanner,
  },
  '/services/marketplace-growth': {
    title: 'Marketplace Growth & Optimization Services | Revenue Growth',
    description: 'Improve product visibility, conversions, and sales across leading digital marketplaces with our tailored marketplace growth strategies.',
    ogTitle: 'Marketplace Growth & Optimization Services',
    ogDescription: 'Improve product visibility, conversions, and sales across leading digital marketplaces.',
    image: aboutBanner,
  },
  '/services/influencer-marketing': {
    title: 'Influencer Marketing Agency in Delhi NCR | Revenue Growth',
    description: 'Grow your brand with influencer marketing that delivers results. Creator discovery, Instagram, YouTube & LinkedIn campaigns, and ROI tracking by Revenue Growth.',
    ogTitle: 'Influencer Marketing Agency in Delhi NCR',
    ogDescription: 'Reach the right audience through trusted creators who drive real engagement and sales.',
    image: aboutBanner,
  },
  '/blog': {
    title: 'Blog: B2B Growth, SEO & AI Visibility Insights | Revenue Growth',
    description: 'Practical guides from Revenue Growth on B2B growth marketing, SEO, AI visibility in ChatGPT and Google AI Overviews, and marketing automation.',
    ogTitle: 'Revenue Growth Blog',
    ogDescription: 'Practical guides on B2B growth, search, AI visibility and marketing automation.',
    image: posts[0]?.cover ?? '/social-preview.jpg',
  },
  ...Object.fromEntries(landings.map((landing) => [`/${landing.slug}`, {
    title: landing.title,
    description: landing.description,
    ogTitle: landing.name,
    ogDescription: landing.description,
    image: '/social-preview.jpg',
  }])),
  ...Object.fromEntries(posts.map((post) => [`/blog/${post.slug}`, {
    title: post.seoTitle,
    description: post.description,
    ogTitle: post.title,
    ogDescription: post.description,
    image: post.cover,
  }])),
}

function upsertMeta(selector, attributes) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }
  Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value))
}

function Seo({ path }) {
  useEffect(() => {
    const seo = seoByPath[path]
    const canonicalUrl = `${SITE_URL}${path}`

    if (!seo) {
      document.title = 'Page Not Found | Revenue Growth'
      upsertMeta('meta[name="robots"]', { name: 'robots', content: 'noindex, follow' })
      return
    }

    const imageUrl = new URL(seo.image, SITE_URL).href
    document.title = seo.title
    upsertMeta('meta[name="description"]', { name: 'description', content: seo.description })
    upsertMeta('meta[name="robots"]', { name: 'robots', content: 'index, follow' })
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: seo.ogTitle })
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: seo.ogDescription })
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl })
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: imageUrl })
    upsertMeta('meta[property="og:image:alt"]', { property: 'og:image:alt', content: 'Revenue Growth digital strategy agency' })
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: seo.ogTitle })
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: seo.ogDescription })
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: imageUrl })

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = canonicalUrl

    let structuredDataScript = document.head.querySelector('#revenue-growth-structured-data')
    if (!structuredDataScript) {
      structuredDataScript = document.createElement('script')
      structuredDataScript.id = 'revenue-growth-structured-data'
      structuredDataScript.type = 'application/ld+json'
      document.head.appendChild(structuredDataScript)
    }
    structuredDataScript.textContent = JSON.stringify(structuredDataFor(path))
  }, [path])

  return null
}

const breadcrumbNames = { '/about': 'About', '/services': 'Services', '/blog': 'Blog' }

const landingForPath = (path) => landings.find(({ slug }) => path === `/${slug}`)

const postForPath = (path) => posts.find(({ slug }) => path === `/blog/${slug}`)

function breadcrumbsFor(path) {
  const crumbs = [['Home', '/']]
  const service = services.find(({ slug }) => path === `/services/${slug}`)
  const post = postForPath(path)
  const landing = landingForPath(path)
  if (service) crumbs.push(['Services', '/services'], [service.name, path])
  else if (post) crumbs.push(['Blog', '/blog'], [post.title, path])
  else if (landing) crumbs.push([landing.name, path])
  else if (breadcrumbNames[path]) crumbs.push([breadcrumbNames[path], path])
  return crumbs
}

function structuredDataFor(path) {
  const pageUrl = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
  const graph = [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': `${SITE_URL}/#organization`,
      name: 'Revenue Growth',
      description: ENTITY_DESCRIPTION,
      founder: { '@id': `${SITE_URL}/#founder` },
      sameAs: socialLinks.map(({ href }) => href),
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/favicon.png`,
      image: `${SITE_URL}/social-preview.jpg`,
      email: 'nandni@revenuegrowth.in',
      telephone: '+91 99990 05697',
      areaServed: 'IN',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Tower 4, RPS Infinia, 12th Avenue, 12/6 Milestone, Mathura Road, Sarai Khawaja',
        addressLocality: 'Faridabad',
        addressRegion: 'Haryana',
        postalCode: '121013',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 28.472816,
        longitude: 77.305261,
      },
      hasMap: 'https://www.google.com/maps?q=28.472816,77.305261',
      openingHoursSpecification: [{
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '19:00',
      }],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Revenue Growth',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#founder`,
      name: FOUNDER.name,
      alternateName: 'Nandani',
      jobTitle: 'Founder & Company Director',
      worksFor: { '@id': `${SITE_URL}/#organization` },
      email: 'nandni@revenuegrowth.in',
      url: `${SITE_URL}/about`,
      image: new URL(nandaniPortrait, SITE_URL).href,
      knowsAbout: ['B2B growth marketing', 'Digital strategy', 'SEO', 'AI visibility', 'Generative Engine Optimization', 'Marketing automation', 'Founder branding', 'Influencer marketing'],
      ...(FOUNDER.sameAs.length ? { sameAs: FOUNDER.sameAs } : {}),
    },
  ]

  const landing = landingForPath(path)
  const faqs = landing?.faqs ?? (path === '/' ? homeFaqs : serviceFaqs[path.replace('/services/', '')])
  if (faqs && (landing || path === '/' || path.startsWith('/services/'))) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: faqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: plainText(answer) } })),
    })
  }

  const crumbs = breadcrumbsFor(path)
  if (crumbs.length > 1) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map(([name, href], index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name,
        item: href === '/' ? `${SITE_URL}/` : `${SITE_URL}${href}`,
      })),
    })
  }

  const service = services.find(({ slug }) => path === `/services/${slug}`)
  if (service) {
    graph.push({
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: service.name,
      serviceType: service.name,
      description: service.summary,
      url: pageUrl,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: 'IN',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `${service.name} services`,
        itemListElement: service.offerings.map((offering) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: offering } })),
      },
    })
  }

  if (landing) {
    graph.push({
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: landing.name,
      serviceType: landing.serviceType,
      description: landing.description,
      url: pageUrl,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: { '@type': 'City', name: 'Faridabad' },
    })
  }

  const post = postForPath(path)
  if (post) {
    graph.push({
      '@type': 'BlogPosting',
      '@id': `${pageUrl}#article`,
      headline: post.title,
      description: post.description,
      image: new URL(post.cover, SITE_URL).href,
      datePublished: post.date,
      dateModified: post.date,
      author: post.author === FOUNDER.name ? { '@id': `${SITE_URL}/#founder` } : { '@type': 'Person', name: post.author },
      publisher: { '@id': `${SITE_URL}/#organization` },
      mainEntityOfPage: pageUrl,
      articleSection: post.category,
    })
    const postFaqs = post.body.filter(([type]) => type === 'faq').flatMap(([, items]) => items)
    if (postFaqs.length) {
      graph.push({
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: postFaqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: plainText(answer) } })),
      })
    }
  }

  if (path === '/services') {
    graph.push({
      '@type': 'ItemList',
      name: 'Revenue Growth services',
      itemListElement: services.map(({ name, slug }, index) => ({ '@type': 'ListItem', position: index + 1, name, url: `${SITE_URL}/services/${slug}` })),
    })
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}

const escapeHtml = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Head tags for the build-time prerender; mirrors what <Seo> sets in the browser.
export function renderSeoHead(path) {
  const seo = seoByPath[path]
  if (!seo) {
    return '<title>Page Not Found | Revenue Growth</title>\n    <meta name="robots" content="noindex, follow" />'
  }
  const canonicalUrl = `${SITE_URL}${path}`
  const imageUrl = new URL(seo.image, SITE_URL).href
  return [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
    '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />',
    `<link rel="canonical" href="${canonicalUrl}" />`,
    `<meta property="og:url" content="${canonicalUrl}" />`,
    `<meta property="og:title" content="${escapeHtml(seo.ogTitle)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.ogDescription)}" />`,
    `<meta property="og:image" content="${imageUrl}" />`,
    `<meta name="twitter:title" content="${escapeHtml(seo.ogTitle)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.ogDescription)}" />`,
    `<meta name="twitter:image" content="${imageUrl}" />`,
    `<script type="application/ld+json" id="revenue-growth-structured-data">${JSON.stringify(structuredDataFor(path)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}

export const prerenderPaths = Object.keys(seoByPath)

function Root({ path: pathProp }) {
  const path = pathProp ?? (window.location.pathname.replace(/\/+$/, '') || '/')
  const service = services.find(({ slug }) => path === `/services/${slug}`)

  if (path === '/home') {
    window.location.replace(`/${window.location.hash}`)
    return null
  }

  let page
  if (path === '/') page = <App />
  else if (path === '/about') page = <AboutPage />
  else if (path === '/services') page = <ServicesPage />
  else if (service) page = <ServiceDetailPage service={service} />
  else if (landingForPath(path)) page = <LandingPage landing={landingForPath(path)} />
  else if (path === '/blog') page = <BlogPage />
  else if (postForPath(path)) page = <PostPage post={postForPath(path)} />
  else page = <ComingSoonPage />

  return <><Seo path={path} />{page}<LeadForm /></>
}

export default Root
