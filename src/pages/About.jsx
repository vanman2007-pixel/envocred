export default function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-content">
          <p className="eyebrow">GET TO KNOW ENVOCRED</p>
          <h1>Rethinking how<br />we <span>build our future.</span></h1>
          <p>
            We believe the buildings we create today should contribute to a
            healthier, more sustainable tomorrow. Envocred brings together
            thoughtful strategy and green building expertise to help make that possible.
          </p>
          <a href="/contact" className="primary-btn">Let's work together ↗</a>
        </div>

        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=85"
            alt="Contemporary architecture surrounded by natural light"
          />
          <div className="about-image-note">
            <span>OUR BELIEF</span>
            <p>Better spaces begin with better decisions.</p>
          </div>
        </div>
      </section>

      <section className="about-mission">
        <div className="about-mission-label">
          <p className="eyebrow">OUR PURPOSE</p>
          <span>01 — OUR WHY</span>
        </div>

        <div className="about-mission-content">
          <h2>Sustainability shouldn't be an afterthought. <span>It should shape the way we build.</span></h2>
          <p>
            From early planning to building performance, sustainability is
            most effective when it is considered from the start. Our aim is
            to help project teams understand their options and make informed,
            practical decisions that support long-term environmental goals.
          </p>
        </div>
      </section>

      <section className="about-values">
        <div className="about-values-heading">
          <p className="eyebrow">WHAT GUIDES US</p>
          <h2>Our approach, <span>in principle.</span></h2>
        </div>

        <div className="about-values-grid">
          <article>
            <span>01</span>
            <h3>Purpose over trends</h3>
            <p>We focus on meaningful sustainability choices rather than passing trends.</p>
          </article>

          <article>
            <span>02</span>
            <h3>Clarity in complexity</h3>
            <p>We make green building frameworks and decisions easier to understand.</p>
          </article>

          <article>
            <span>03</span>
            <h3>Progress through collaboration</h3>
            <p>We value collaboration and practical solutions tailored to each project.</p>
          </article>
        </div>
      </section>

      <section className="about-cta">
        <p className="eyebrow">LET'S BUILD WITH PURPOSE</p>
        <h2>Have a vision for a greener future?</h2>
        <a href="/contact" className="primary-btn">Start a conversation ↗</a>
      </section>
    </main>
  )
}