import { workProjects } from '../data/siteData.js'

export default function Work() {
  return (
    <section className="section work" id="work">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">SELECTED WORK</span>
          <h2>Recent Projects</h2>
          <p>A few things we've built for clients.</p>
        </div>

        <div className="card-grid work-grid">
          {workProjects.slice(0, 3).map((project) => (
            <article className="card project-card" key={project.id}>
              <div className="project-top">
                <span className="card-tag">{project.category}</span>
                <span className="project-year">{project.year}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.subtitle}</p>
            </article>
          ))}
        </div>

        <div className="center-action">
          <a href="#contact" className="btn btn-pink">START YOUR PROJECT</a>
        </div>
      </div>
    </section>
  )
}
