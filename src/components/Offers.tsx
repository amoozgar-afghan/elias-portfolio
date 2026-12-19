import { offers } from '../data'

export default function Offers() {
  return (
    <section id="offers" className="section">
      <div className="container">
        <h2 className="section-title">What I can do for you</h2>
        <div className="grid-3">
          {offers.map((o) => (
            <article key={o.title} className="card offer">
              <div className="offer-head">
                <h3>{o.title}</h3>
                <span className="price">{o.price}</span>
              </div>
              <p>{o.summary}</p>
              <ul className="ticks">
                {o.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
