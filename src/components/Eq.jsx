// Ecualizador en miniatura — detalle de marca reutilizable
export default function Eq({ signal = true }) {
  return (
    <span className={`eq${signal ? ' eq--signal' : ''}`} aria-hidden="true">
      <i /><i /><i /><i /><i />
    </span>
  )
}
