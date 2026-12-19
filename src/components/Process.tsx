import { steps } from '../data'

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container">
        <h2 className="section-title">How I work</h2>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
