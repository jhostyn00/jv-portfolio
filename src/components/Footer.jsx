import { site } from '../data'

export default function Footer() {
  return (
    <footer className="footer mono">
      <span>© {new Date().getFullYear()} {site.name} {site.lastName} — Grabado en {site.location.replace(' · ', ', ')}</span>
      <span className="barcode" aria-hidden="true">
        {Array.from({ length: 26 }).map((_, i) => <i key={i} />)}
      </span>
      <span>{site.catalog} · {site.rpm} · {site.coords}</span>
    </footer>
  )
}
