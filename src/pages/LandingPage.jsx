import { useState } from 'react'
import {
  Activity,
  ArrowRight,
  ChevronRight,
  CircleGauge,
  FileBarChart,
  Image,
  Map,
  Menu,
  Mountain,
  Route,
  ScanLine,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Card from '../components/ui/Card.jsx'
import './LandingPage.css'

const features = [
  {
    icon: ScanLine,
    title: 'Road Damage Detection',
    description: 'Identify visible cracks, potholes, and surface deformation from road imagery.',
  },
  {
    icon: Mountain,
    title: 'Landslide-Affected Area Identification',
    description: 'Highlight terrain areas that may require closer landslide-risk inspection.',
  },
  {
    icon: Activity,
    title: 'Environmental Risk Assessment',
    description: 'Bring terrain and environmental context together for informed risk review.',
  },
  {
    icon: Map,
    title: 'Interactive Risk Map',
    description: 'Explore monitored locations through a future spatial risk-viewing experience.',
  },
  {
    icon: FileBarChart,
    title: 'Analysis Reports',
    description: 'Organize findings into clear, reviewable records for operational planning.',
  },
  {
    icon: Image,
    title: 'Image-Based Monitoring',
    description: 'Use road and satellite imagery as a practical input for remote monitoring.',
  },
]

const workflowSteps = [
  {
    number: '01',
    title: 'Upload imagery',
    description: 'Submit road or satellite imagery from a monitored location.',
  },
  {
    number: '02',
    title: 'Process the image',
    description: 'AI models will examine visual patterns and terrain-related indicators.',
  },
  {
    number: '03',
    title: 'Analyze conditions',
    description: 'Visible damage and relevant environmental context are assessed together.',
  },
  {
    number: '04',
    title: 'Review results',
    description: 'Findings are organized for review in the monitoring dashboard.',
  },
]

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
]

function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <div className="landing-page">
      <header className="landing-header">
        <div className="landing-container landing-nav">
          <a className="landing-brand" href="#home" onClick={closeMenu}>
            <span className="landing-brand-mark" aria-hidden="true">
              <Mountain size={22} />
            </span>
            <span>
              <strong>HillSafe</strong>
              <small>Environmental Intelligence</small>
            </span>
          </a>

          <button
            type="button"
            className="landing-menu-button"
            onClick={() => setIsMenuOpen((current) => !current)}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

          <nav
            className={`landing-nav-links ${isMenuOpen ? 'is-open' : ''}`}
            aria-label="Landing page navigation"
          >
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <Link className="landing-dashboard-link" to="/dashboard" onClick={closeMenu}>
              Dashboard
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-overlay" aria-hidden="true" />
          <div className="landing-container hero-content">
            <div className="hero-copy">
              <span className="hero-eyebrow">
                <Sparkles size={16} aria-hidden="true" />
                Environmental intelligence for resilient roads
              </span>
              <h1>Intelligent Monitoring for Safer Hill Roads</h1>
              <p>
                An AI-powered platform designed to monitor hill road conditions,
                identify visible road damage and assess potential landslide risk using
                image analysis and environmental information.
              </p>
              <div className="hero-actions">
                <Link to="/dashboard" className="landing-primary-action">
                  Explore Dashboard
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <a href="#features" className="landing-secondary-action">
                  Discover Features
                  <ChevronRight size={18} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="hero-status" aria-label="Platform focus areas">
              <div>
                <ShieldCheck size={20} aria-hidden="true" />
                <span>
                  <strong>Road safety</strong>
                  Condition awareness
                </span>
              </div>
              <div>
                <CircleGauge size={20} aria-hidden="true" />
                <span>
                  <strong>Risk insight</strong>
                  Environmental context
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="landing-section problem-section">
          <div className="landing-container problem-grid">
            <div className="landing-section-heading">
              <span className="landing-eyebrow">The challenge</span>
              <h2>Hill roads need faster, more consistent monitoring.</h2>
            </div>
            <div className="problem-content">
              <p>
                Hill road deterioration can accelerate quickly, while cracks, potholes,
                unstable slopes, and landslide-prone terrain are difficult to monitor
                across remote corridors.
              </p>
              <div className="problem-list">
                <div>
                  <Route size={20} aria-hidden="true" />
                  <span>Progressive road deterioration</span>
                </div>
                <div>
                  <ScanLine size={20} aria-hidden="true" />
                  <span>Cracks and potholes hidden by long inspection intervals</span>
                </div>
                <div>
                  <Mountain size={20} aria-hidden="true" />
                  <span>Landslide-prone terrain and limited field visibility</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="landing-section features-section">
          <div className="landing-container">
            <div className="landing-section-heading centered">
              <span className="landing-eyebrow">Core capabilities</span>
              <h2>One platform for road and terrain intelligence</h2>
              <p>
                A focused set of capabilities designed to support monitoring,
                assessment, and review workflows.
              </p>
            </div>

            <div className="features-grid">
              {features.map(({ icon: Icon, title, description }) => (
                <Card key={title} variant="standard" padding="large" className="feature-card">
                  <span className="feature-icon" aria-hidden="true">
                    <Icon size={23} />
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="landing-section workflow-section">
          <div className="landing-container">
            <div className="landing-section-heading centered light">
              <span className="landing-eyebrow">How it works</span>
              <h2>From imagery to actionable review</h2>
              <p>A clear workflow for future image-based road condition assessment.</p>
            </div>

            <div className="workflow-grid">
              {workflowSteps.map((step, index) => (
                <article className="workflow-step" key={step.number}>
                  <span className="workflow-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  {index < workflowSteps.length - 1 && (
                    <ArrowRight className="workflow-arrow" size={22} aria-hidden="true" />
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="landing-section about-section">
          <div className="landing-container about-grid">
            <div className="about-visual" aria-hidden="true">
              <Mountain size={72} />
              <span>Built for difficult terrain</span>
            </div>
            <div>
              <span className="landing-eyebrow">About the project</span>
              <h2>Supporting safer decisions in challenging environments.</h2>
              <p>
                HillSafe is intended to help infrastructure teams, researchers, and
                local responders organize road imagery and environmental context for
                condition monitoring and landslide-risk awareness.
              </p>
              <p>
                The platform is designed for early-stage screening and decision support,
                not as a substitute for field inspection or official emergency guidance.
              </p>
              <Link className="landing-text-link" to="/dashboard">
                View the monitoring workspace
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="landing-container footer-grid">
          <div>
            <div className="landing-brand footer-brand">
              <span className="landing-brand-mark" aria-hidden="true">
                <Mountain size={22} />
              </span>
              <span>
                <strong>HillSafe</strong>
                <small>Environmental Intelligence</small>
              </span>
            </div>
            <p>
              AI-based hill road condition monitoring and landslide risk assessment.
            </p>
          </div>

          <div>
            <h2>Navigate</h2>
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <Link to="/dashboard">Dashboard</Link>
          </div>

          <div>
            <h2>Technology</h2>
            <p>React, Vite, Tailwind CSS, and modern browser-based image workflows.</p>
          </div>
        </div>
        <div className="landing-container footer-bottom">
          <span>&copy; {new Date().getFullYear()} HillSafe. All rights reserved.</span>
          <span>Decision-support prototype</span>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
