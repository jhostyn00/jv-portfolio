import Reveal from './Reveal'
import { tracks } from '../data'

export default function Tracklist() {
  return (
    <section className="panel panel--light" id="trabajo">
      <div className="panel-inner">
        <div className="section-head mono">
          <span><b className="idx">002</b> — Trabajo reciente</span>
          <span>Lado A · {tracks.length} tracks · 2024—2025</span>
        </div>

        <div className="tracklist">
          {tracks.map((t, i) => (
            <Reveal key={t.n} delay={i * 0.05}>
              <article className="track">
                <div className="track-n mono">
                  TR.<b>{t.n}</b>
                </div>

                <div className="track-main">
                  <h2 className="track-title">
                    {t.title}
                    <span className="sub">{t.sub}</span>
                  </h2>
                  <p className="track-desc">{t.desc}</p>
                  <ul className="track-meta" style={{ listStyle: 'none' }}>
                    {t.tags.map((tag) => (
                      <li className="tag" key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>

                <div className="track-side mono">
                  <span className="track-year">{t.year}</span>
                  <span>{t.client}</span>
                  <span>{t.role}</span>
                  <a
                    className="track-link"
                    href={t.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Reproducir ↗
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
