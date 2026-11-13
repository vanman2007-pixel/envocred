const focusAreas = [
  {
    number: '01',
    title: 'Energy efficiency',
    description:
      'Explore strategies that reduce energy demand and support more efficient building operations.',
    icon: '☼',
  },
  {
    number: '02',
    title: 'Water conservation',
    description:
      'Consider responsible water use through efficient fixtures, planning, and conservation measures.',
    icon: '≈',
  },
  {
    number: '03',
    title: 'Responsible materials',
    description:
      'Make informed material choices with durability, resource use, and environmental impact in mind.',
    icon: '◇',
  },
  {
    number: '04',
    title: 'Healthier spaces',
    description:
      'Prioritise indoor environmental quality, natural light, ventilation, and occupant comfort.',
    icon: '✳',
  },
]

export default function Sustainability() {
  return (
    <main className="sustainability-page">
      <section className="sustainability-hero">
        <div className="sustainability-hero-content">
          <p className="eyebrow">A BETTER WAY TO BUILD</p>
          <h1>Progress that respects <span>our planet.</span></h1>
          <p>
            Sustainable buildings begin with thoughtful decisions. We help
            projects explore practical ways to reduce environmental impact
            while creating spaces that work better for people.
          </p>
          <a href="#sustainability-focus" className="primary-btn">
            Explore our priorities ↓
          </a>
        </div>

        <div className="sustainability-hero-image">
          <img
            src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1400&q=85"
            alt="Modern architecture with geometric forms"
          />
          <div className="sustainability-image-label">
            <span>DESIGNED FOR TOMORROW</span>
            <p>Small decisions. Long-term impact.</p>
          </div>
        </div>
      </section>

      <section className="sustainability-statement">
        <p className="eyebrow">OUR PERSPECTIVE</p>
        <h2>
          Sustainability is not just about building less impact.
          <span> It is about building with greater intention.</span>
        </h2>
      </section>

      <section
        className="sustainability-focus"
        id="sustainability-focus"
      >
        <div className="sustainability-section-heading">
          <div>
            <p className="eyebrow">WHERE WE FOCUS</p>
            <h2>Better choices, built into every detail.</h2>
          </div>
          <p>
            A considered approach looks beyond a building's appearance to
            the resources it uses and the experience it creates.
          </p>
        </div>

        <div className="sustainability-focus-grid">
          {focusAreas.map((area) => (
            <article className="sustainability-focus-card" key={area.number}>
              <div className="sustainability-card-top">
                <span>{area.number}</span>
                <span className="sustainability-icon">{area.icon}</span>
              </div>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
              <span className="sustainability-card-line" />
            </article>
          ))}
        </div>
      </section>

      <section className="sustainability-approach">
        <div className="sustainability-approach-image">
          <img
            src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=85"
            alt="Contemporary building design"
          />
        </div>

        <div className="sustainability-approach-content">
          <p className="eyebrow">A THOUGHTFUL APPROACH</p>
          <h2>From good intentions to <span>informed decisions.</span></h2>
          <p>
            Every project has its own requirements, constraints, and
            opportunities. A structured sustainability approach helps teams
            understand their options and identify priorities suited to
            their project.
          </p>

          <div className="approach-steps">
            <div>
              <span>01</span>
              <p><strong>Understand</strong> the project's goals and context.</p>
            </div>
            <div>
              <span>02</span>
              <p><strong>Identify</strong> relevant sustainability opportunities.</p>
            </div>
            <div>
              <span>03</span>
              <p><strong>Plan</strong> practical next steps and priorities.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sustainability-cta">
        <p className="eyebrow">YOUR PROJECT, YOUR NEXT STEP</p>
        <h2>Let's make sustainability part of the plan.</h2>
        <p>Have a project in mind? Let's explore the possibilities together.</p>
        <a href="/contact" className="primary-btn">
          Talk to Envocred ↗
        </a>
      </section>
    </main>
  )
}