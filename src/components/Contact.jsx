import { useState } from 'react'
import Reveal from './Reveal'
import { site, contact } from '../data'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', msg: '' })

  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Nuevo proyecto web — ${form.name || 'Sin nombre'}`)
    const body = encodeURIComponent(`Nombre: ${form.name}\nCorreo: ${form.email}\n\n${form.msg}`)
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  return (
    <section className="panel panel--dark" id="contacto">
      <div className="panel-inner">
        <div className="section-head mono">
          <span><b className="idx">{contact.index}</b> — Booking</span>
          <span>Respuesta en {contact.response.toLowerCase()}</span>
        </div>

        <div className="contact-grid">
          <div>
            <Reveal>
              <h2 className="contact-title display">
                Graba<br />
                <span className="em-outline">conmigo</span>
              </h2>
              <a className="contact-mail" href={`mailto:${site.email}`}>{site.email}</a>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="contact-meta mono">
                <div><span>Disponible para</span><b>{contact.availability}</b></div>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                  <div><span>WhatsApp</span><b>{site.phone} ↗</b></div>
                </a>
                <div><span>Ubicación</span><b>Lima, Perú — {site.coords}</b></div>
                <div><span>Estado</span><b>{site.availability}</b></div>
              </div>

              <div className="vu" aria-hidden="true">
                {Array.from({ length: 28 }).map((_, i) => (
                  <i key={i} style={{ animationDuration: `${0.55 + ((i * 37) % 70) / 100}s` }} />
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <form className="cform" onSubmit={submit}>
              <label className="mono">
                Nombre
                <input
                  type="text"
                  value={form.name}
                  onChange={set('name')}
                  placeholder="¿Cómo te llamas?"
                  required
                />
              </label>
              <label className="mono">
                Correo
                <input
                  type="email"
                  value={form.email}
                  onChange={set('email')}
                  placeholder="tu@correo.com"
                  required
                />
              </label>
              <label className="mono">
                Tu consulta
                <textarea
                  value={form.msg}
                  onChange={set('msg')}
                  placeholder="Cuéntame del proyecto: qué necesitas, plazos, referencias…"
                  required
                />
              </label>
              <button className="cform-send" type="submit">
                Enviar demo →
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
