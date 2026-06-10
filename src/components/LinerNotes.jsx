import Reveal from './Reveal'
import { timeline } from '../data'

export default function LinerNotes() {
  return (
    <section className="panel panel--light" id="trayectoria">
      <div className="panel-inner">
        <div className="section-head mono">
          <span><b className="idx">REC</b> — Trayectoria</span>
          <span>Sesiones de grabación · 2022 — presente</span>
        </div>

        <div className="liner">
          {timeline.map((t, i) => (
            <Reveal key={t.when} delay={i * 0.04}>
              <article className="liner-row">
                <div className="liner-when mono">
                  {t.when}
                  <span className="reel" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="liner-role">
                    {t.role}{' '}
                    {t.url ? (
                      <a href={t.url} target="_blank" rel="noopener noreferrer">@ {t.org} ↗</a>
                    ) : (
                      <span style={{ color: 'var(--mud)' }}>@ {t.org}</span>
                    )}
                  </h3>
                  <p className="liner-desc">{t.desc}</p>
                  <div className="liner-tags">
                    {t.tags.map((tag) => (
                      <span className="tag" key={tag}>{tag}</span>
                    ))}
                    <span className="tag" style={{ borderColor: 'var(--signal)', color: 'var(--signal)', background: 'transparent' }}>
                      {t.where}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
