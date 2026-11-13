const services = [
  {
    number: '01',
    title: 'Green Building Certifications',
    description:
      'Navigate green building rating systems with guidance tailored to your project, its goals, and its stage of development.',
    tags: ['LEED', 'IGBC', 'GRIHA'],
  },
  {
    number: '02',
    title: 'Sustainability Consulting',
    description:
      'Identify practical opportunities to integrate sustainability into building design, planning, and decision-making.',
    tags: ['Strategy', 'Planning', 'Advisory'],
  },
  {
    number: '03',
    title: 'Building Performance',
    description:
      'Explore approaches to energy efficiency, water conservation, and improved environmental performance.',
    tags: ['Energy', 'Water', 'Efficiency'],
  },
  {
    number: '04',
    title: 'Environmental Strategy',
    description:
      'Connect environmental priorities with project objectives through a clear, considered sustainability strategy.',
    tags: ['Impact', 'Assessment', 'Roadmap'],
  },
]

export default function Services() {
  return (
    <main className="services-page">
      <section className="services-hero">
        <div className="services-hero-content">
          <p className="eyebrow">WHAT WE DO · HOW WE HELP</p>

          <h1>
            Better buildings.
            <br />
            <span>Thoughtful solutions.</span>
          </h1>

          <p className="services-intro">
            From certification pathways to sustainability strategy,
            we help projects take meaningful steps towards a better
            built environment.
          </p>

          <a className="primary-btn" href="#service-list">
            Explore our services ↓
          </a>
        </div>

        <div className="services-hero-image">
          <img
            src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=85"
            alt="Contemporary building with clean architectural lines"
          />
          <span>DESIGN WITH PURPOSE.</span>
        </div>
      </section>

      <section className="service-list-section" id="service-list">
        <div className="service-list-heading">
          <div>
            <p className="eyebrow">OUR EXPERTISE</p>
            <h2>Solutions for a changing world.</h2>
          </div>
          <p>
            Every project is different. Our approach starts with
            understanding yours.
          </p>
        </div>

        <div className="detailed-service-grid">
          {services.map((service) => (
            <article className="detailed-service-card" key={service.number}>
              <div className="detailed-service-top">
                <span>{service.number}</span>
                <span className="service-arrow">↗</span>
              </div>

              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <div className="service-tags">
                {service.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="certification-section">
        <div>
          <p className="eyebrow">GREEN BUILDING FRAMEWORKS</p>
          <h2>A clearer path to certification.</h2>
          <p>
            Different projects call for different rating systems.
            Understanding the options is the first step towards
            choosing a suitable pathway.
          </p>
        </div>

        <div className="certification-list">
          <article>
            <span>01</span>
            <div>
              <h3>LEED</h3>
              <p>Leadership in Energy and Environmental Design</p>
            </div>
            <span className="cert-arrow">↗</span>
          </article>

          <article>
            <span>02</span>
            <div>
              <h3>IGBC</h3>
              <p>Indian Green Building Council rating systems</p>
            </div>
            <span className="cert-arrow">↗</span>
          </article>

          <article>
            <span>03</span>
            <div>
              <h3>GRIHA</h3>
              <p>Green Rating for Integrated Habitat Assessment</p>
            </div>
            <span className="cert-arrow">↗</span>
          </article>
        </div>
      </section>

      <section className="services-cta">
        <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
        <h2>Let's make your next project more sustainable.</h2>
        <a className="primary-btn" href="/contact">
          Talk to our team ↗
        </a>
      </section>
    </main>
  )
}