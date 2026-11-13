import { useState } from 'react'

const projects = [
  {
    id: 1,
    title: 'The Sustainable Residence',
    category: 'Residential',
    location: 'Concept project',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85',
    description:
      'Exploring natural light, thoughtful material choices, and a closer connection to the outdoors.',
  },
  {
    id: 2,
    title: 'The Modern Workspace',
    category: 'Commercial',
    location: 'Concept project',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85',
    description:
      'A contemporary workplace concept focused on comfort, daylight, and adaptable spaces.',
  },
  {
    id: 3,
    title: 'Living With Nature',
    category: 'Residential',
    location: 'Concept project',
    image:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85',
    description:
      'An architectural concept bringing greenery, natural textures, and outdoor living together.',
  },
  {
    id: 4,
    title: 'Spaces for Tomorrow',
    category: 'Commercial',
    location: 'Concept project',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85',
    description:
      'A contemporary commercial architecture concept exploring efficient use of urban space.',
  },
  {
    id: 5,
    title: 'The Conscious Retreat',
    category: 'Hospitality',
    location: 'Concept project',
    image:
      'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1000&q=85',
    description:
      'A retreat concept inspired by calm spaces and a closer relationship with nature.',
  },
  {
    id: 6,
    title: 'A Greener Community',
    category: 'Institutional',
    location: 'Concept project',
    image:
      'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1000&q=85',
    description:
      'A built-environment concept considering shared spaces and the surrounding landscape.',
  },
]

const categories = [
  'All Projects',
  'Residential',
  'Commercial',
  'Hospitality',
  'Institutional',
]

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All Projects')

  const filteredProjects =
    activeCategory === 'All Projects'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  return (
    <main className="projects-page">
      <section className="projects-hero">
        <p className="eyebrow">OUR WORK · OUR PERSPECTIVE</p>
        <h1>
          Ideas that shape
          <br />
          <span>better spaces.</span>
        </h1>
        <p>
          Explore architectural concepts that demonstrate how thoughtful
          design can contribute to a more sustainable built environment.
        </p>
        <a href="#project-gallery" className="primary-btn">
          Explore the gallery ↓
        </a>
      </section>

      <section className="project-gallery-section" id="project-gallery">
        <div className="project-gallery-heading">
          <div>
            <p className="eyebrow">THE GALLERY</p>
            <h2>Spaces. Ideas. Possibilities.</h2>
          </div>
          <span>{filteredProjects.length} concepts</span>
        </div>

        <div className="project-filters" aria-label="Filter projects">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? 'filter-btn active' : 'filter-btn'
              }
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="project-grid">
          {filteredProjects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-image-wrap">
                <img src={project.image} alt={project.title} loading="lazy" />
                <span className="project-category">{project.category}</span>
                <span className="project-image-arrow">↗</span>
              </div>

              <div className="project-card-info">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <span className="project-location">{project.location}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="project-disclaimer">
          These images and project descriptions are illustrative concepts,
          not representations of completed Envocred projects.
        </p>
      </section>

      <section className="projects-cta">
        <p className="eyebrow">YOUR PROJECT COULD BE NEXT</p>
        <h2>Have a vision for a better built environment?</h2>
        <a href="/contact" className="primary-btn">
          Let's talk about it ↗
        </a>
      </section>
    </main>
  )
}