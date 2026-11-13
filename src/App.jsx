import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'

import Reveal from './components/Reveal'
import About from './pages/About'
import Services from './pages/Services'
import Projects from './pages/Projects'
import Sustainability from './pages/Sustainability'
import Contact from './pages/Contact'

function Navbar() {
  return (
    <nav className="navbar">
      <Link className="logo" to="/">
        envocred<span>.</span>
      </Link>

      <div className="nav-links">
        <Link to="/about">About</Link>
        <Link to="/services">Services</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/sustainability">Sustainability</Link>
      </div>

      <Link to="/contact" className="contact-btn">
        Let's Talk ↗
      </Link>
    </nav>
  )
}

function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">SUSTAINABILITY · STRATEGY · IMPACT</p>

          <h1>
            Building a better future, <span>by design.</span>
          </h1>

          <p className="hero-description">
            We help shape buildings that are better for people,
            the planet, and the future.
          </p>

          <div className="hero-buttons">
            <Link to="/services" className="primary-btn">
              Explore our services ↗
            </Link>

            <Link to="/about" className="secondary-btn">
              Discover Envocred
            </Link>
          </div>

          <a href="#home-services" className="scroll-link">
            ↓ &nbsp; Scroll to explore
          </a>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1400&q=85"
            alt="Contemporary architecture"
          />

          <div className="image-caption">
            SUSTAINABLE SPACES.
            <br />
            LASTING IMPACT.
          </div>

          <span className="image-number">01 — 03</span>
        </div>
      </section>

      {/* EDITORIAL STATEMENT STRIP */}
      <Reveal>
      <section className="editorial-strip">
        <div className="editorial-strip-top">
          <span>ENVOCRED — OUR PHILOSOPHY</span>
          <span>DESIGNED WITH PURPOSE · BUILT FOR TOMORROW</span>
        </div>

        <h2>
          The future of building
          <span> starts with the choices we make today.</span>
        </h2>

        <div className="editorial-strip-bottom">
          <span>01 / A MORE CONSIDERED APPROACH</span>
          <span>STRATEGY · SUSTAINABILITY · IMPACT</span>
        </div>
      </section>
      </Reveal>

      {/* SERVICES SECTION */}
      <section className="services" id="home-services">
        <div className="services-heading">
          <div>
            <p className="eyebrow">OUR SERVICES</p>
            <h2>Comprehensive green building solutions</h2>
          </div>

          <Link to="/services">View all services ↗</Link>
        </div>

        <div className="service-grid">
          <article className="service-card">
            <span className="service-icon">↗</span>
            <h3>Green Building Certification</h3>
            <p>
              Support with green building certification pathways.
            </p>
          </article>

          <article className="service-card">
            <span className="service-icon">⌂</span>
            <h3>Sustainability Consulting</h3>
            <p>
              Strategies for more resource-efficient buildings.
            </p>
          </article>

          <article className="service-card">
            <span className="service-icon">◌</span>
            <h3>Building Performance</h3>
            <p>
              Explore energy, water and environmental performance.
            </p>
          </article>

          <article className="service-card">
            <span className="service-icon">✳</span>
            <h3>Environmental Strategy</h3>
            <p>
              Plan projects with sustainability in mind.
            </p>
          </article>
        </div>
      </section>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/sustainability" element={<Sustainability />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <footer>
        <Link className="logo" to="/">
          envocred<span>.</span>
        </Link>

        <p>Building a better future, by design.</p>

        <Link to="/contact">Get in touch ↗</Link>
      </footer>
    </BrowserRouter>
  )
}

export default App