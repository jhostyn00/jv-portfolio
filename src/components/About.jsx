import Reveal from './Reveal'
import { about } from '../data'

export default function About() {
  return (
    <section className="panel panel--dark" id="sobre-mi">
      <div className="panel-inner">
        <div className="section-head mono">
          <span><b className="idx">{about.index}</b> — {about.eyebrow}</span>
          <span>Liner notes · El humano detrás del disco</span>
        </div>

        <div className="about-grid">
          <div>
            <Reveal>
              <h2 className="about-heading display">
                {about.headingA}{' '}
                <span className="em-outline">{about.headingEm}</span>{' '}
                {about.headingB}
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="about-lead">{about.lead}</p>
              {about.paragraphs.map((p) => (
                <p className="about-p" key={p.slice(0, 18)}>{p}</p>
              ))}
            </Reveal>

            <Reveal delay={0.12}>
              <div className="brand-strip">
                <p>{about.brandsIntro}</p>
                <ul>
                  {about.brands.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <div className="about-stats">
                {about.stats.map((s) => (
                  <div className="about-stat" key={s.k}>
                    <div className="v">{s.v}</div>
                    <span className="k mono">{s.k}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              {about.strengths.map((s, i) => (
                <div className="strength" key={s.t}>
                  <span className="m mono">0{i + 1}</span>
                  <div>
                    <h3>{s.t}</h3>
                    <p>{s.d}</p>
                  </div>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.12}>
              <div className="edu">
                <span className="mono" style={{ color: 'var(--signal)' }}>Base técnica</span>
                <h4>{about.education.school}</h4>
                <p>{about.education.desc}</p>
                <div className="tags">
                  {about.education.certs.map((c) => (
                    <span className="tag" key={c}>{c}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
