import Eq from './Eq'
import { site } from '../data'

export default function Nav() {
  return (
    <header className="nav">
      <a className="nav-brand" href="#top" aria-label="Inicio">
        <span className="dot" aria-hidden="true" />
        <span className="mono">JV — LP.2026</span>
      </a>

      <nav className="nav-links mono" aria-label="Secciones">
        <a href="#trabajo">Trabajo</a>
        <a href="#sobre-mi">Sobre mí</a>
        <a href="#stack">Stack</a>
        <a href="#trayectoria">Trayectoria</a>
        <a href="#contacto">Contacto</a>
      </nav>

      <div className="nav-status mono">
        <span className="rec" aria-hidden="true" />
        <span>{site.availability}</span>
        <Eq signal={false} />
      </div>
    </header>
  )
}
