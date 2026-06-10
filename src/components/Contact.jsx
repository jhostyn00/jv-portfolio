import { useState } from 'react'
import Reveal from './Reveal'
import { site, contact } from '../data'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', msg: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, message: form.msg }),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', msg: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  return (
    <section className="panel panel--dark" id="contacto">
      <div className="panel-inner">
        <div className="section-head mono">
          <span><b className="idx">{contact.index}</b> — Contacto</span>
          <span>Respuesta en {contact.response.toLowerCase()}</span>
        </div>

        <div className="contact-grid">
          <div>
            <Reveal>
              <h2 className="contact-title display">
                Hablemos.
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
            {status === 'success' ? (
              <div className="cform-success mono">
                <span className="cform-check">✓</span>
                <p>Mensaje recibido. Te respondo en menos de 24 h.</p>
                <button className="cform-send" type="button" onClick={() => setStatus('idle')}>
                  Enviar otro →
                </button>
              </div>
            ) : (
              <form className="cform" onSubmit={submit}>
                <label className="mono">
                  Nombre
                  <input
                    type="text"
                    value={form.name}
                    onChange={set('name')}
                    placeholder="¿Cómo te llamas?"
                    required
                    disabled={status === 'sending'}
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
                    disabled={status === 'sending'}
                  />
                </label>
                <label className="mono">
                  Mensaje
                  <textarea
                    value={form.msg}
                    onChange={set('msg')}
                    placeholder="Cuéntame del proyecto: qué necesitas, plazos, referencias…"
                    required
                    disabled={status === 'sending'}
                  />
                </label>
                {status === 'error' && (
                  <p className="cform-error mono">
                    Error al enviar. Escríbeme directamente a {site.email}
                  </p>
                )}
                <button className="cform-send" type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Enviando…' : 'Enviar mensaje →'}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
