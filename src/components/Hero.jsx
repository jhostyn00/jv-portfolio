import { motion } from 'framer-motion'
import Vinyl from '../three/Vinyl'
import Eq from './Eq'
import { site, hero } from '../data'

const row = {
  hidden: { y: '110%' },
  show: (i) => ({
    y: 0,
    transition: { duration: 1, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero({ ready }) {
  return (
    <section className="panel panel--dark hero" id="top">
      <div className="hero-canvas" aria-hidden="true">
        <Vinyl />
      </div>

      <div className="hero-inner">
        <div className="hero-top mono">
          <span>{hero.index} — {site.role}</span>
          <span className="reg">{site.catalog} → {site.rpm}</span>
          <span>{site.location} · {site.coords}</span>
        </div>

        <h1 className="hero-title display" aria-label={`${site.name} ${site.lastName}, ${site.role}`}>
          <span className="row reveal-clip">
            <motion.span
              custom={0}
              variants={row}
              initial="hidden"
              animate={ready ? 'show' : 'hidden'}
            >
              Jhostyn<sup>®</sup>
            </motion.span>
          </span>
          <span className="row row--2 reveal-clip">
            <motion.span
              custom={1}
              variants={row}
              initial="hidden"
              animate={ready ? 'show' : 'hidden'}
              className="em-outline"
            >
              Villaty
            </motion.span>
          </span>
        </h1>

        <div className="hero-mid">
          <motion.p
            className="hero-lead"
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="mono">Now playing — {site.tagline}</span>
            Construyo productos web con <em>código limpio</em> y <em>diseño cuidado</em>.
            E-commerce, e-learning, integraciones con IA y sistemas a medida desde Lima.
          </motion.p>

          <span aria-hidden="true" />

          <motion.div
            className="hero-stat"
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="big">{hero.stat.value}</div>
            <span className="mono">{hero.stat.label}</span>
          </motion.div>
        </div>

        <motion.ul
          className="hero-pills mono"
          style={{ listStyle: 'none' }}
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.85 }}
        >
          {hero.pills.map((p) => (
            <li className="pill" key={p}>{p}</li>
          ))}
        </motion.ul>
      </div>

      <div className="hero-bottom mono">
        <span>Since {site.since} — Available</span>
        <a className="needle-btn" href="#trabajo">
          <Eq signal={false} />
          Soltar la aguja → Lado A
        </a>
        <span>Stereo · 12" · Hi-Fi</span>
      </div>
    </section>
  )
}
