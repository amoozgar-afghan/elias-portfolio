import { links } from '../data'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container contact-inner">
        <h2>Have a system to build or fix?</h2>
        <p>Find me on these platforms. I usually reply within a day.</p>
        <div className="contact-links">
          {links.map((l) => (
            <a key={l.label} className="btn btn-light" href={l.url} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
