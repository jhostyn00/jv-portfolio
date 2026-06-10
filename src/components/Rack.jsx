import { motion } from 'framer-motion'
import Reveal from './Reveal'
import { rack } from '../data'

function Fader({ skill, delay }) {
  const hot = skill.level >= 92
  return (
    <div className={`fader${hot ? ' fader--hot' : ''}`}>
      <div className="fader-label mono">
        <span>{skill.name}</span>
        <span>{skill.level}</span>
      </div>
      <div className="fader-rail">
        <motion.i
          className="fader-fill"
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.i
          className="fader-knob"
          initial={{ left: 0 }}
          whileInView={{ left: `${skill.level}%` }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  )
}

export default function Rack() {
  return (
    <section className="panel panel--dark" id="stack" style={{ marginTop: 0 }}>
      <div className="panel-inner">
        <div className="section-head mono">
          <span><b className="idx">∿</b> — Rack de amplificación</span>
          <span>Stack técnico · niveles de canal 0–100</span>
        </div>

        <div className="rack-grid">
          {rack.map((unit, u) => (
            <Reveal key={unit.unit} delay={u * 0.05}>
              <div className="rack-unit">
                <div className="rack-head mono">
                  <b>{unit.label}</b>
                  <span>{unit.unit}</span>
                </div>
                {unit.skills.map((s, i) => (
                  <Fader skill={s} key={s.name} delay={0.1 + i * 0.05} />
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
