import { projects } from '../data'

export default function Projects() {
  return (
    <section id="work" className="section section-alt">
      <div className="container">
        <h2 className="section-title">Selected work</h2>
        <div className="grid-2">
          {projects.map((p) => (
            <article key={p.title} className="card project">
              {p.image ? (
                <img className="shot" src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" />
              ) : (
                <div className="shot shot-placeholder" aria-hidden="true">
                  <span>{p.title}</span>
                </div>
              )}
              <div className="project-body">
                <p className="tag">{p.tag}</p>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <ul className="chips chips-sm">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <div className="project-foot">
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noreferrer">
                      Visit site →
                    </a>
                  )}
                  {p.status && <span className="status">{p.status}</span>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
