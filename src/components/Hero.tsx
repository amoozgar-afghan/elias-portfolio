import { profile } from '../data'

export default function Hero() {
  const initials = profile.name.slice(0, 1).toUpperCase()
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">
            {profile.role} · {profile.location}
          </p>
          <h1>{profile.headline}</h1>
          <p className="lead">{profile.intro}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#work">
              See my work
            </a>
            <a className="btn btn-ghost" href="#contact">
              Hire me
            </a>
          </div>
          <ul className="chips" aria-label="Technologies">
            {profile.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div className="avatar-wrap">
          {profile.photo ? (
            <img className="avatar" src={profile.photo} alt={`Photo of ${profile.name}`} />
          ) : (
            <div className="avatar avatar-initials" aria-hidden="true">
              {initials}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
