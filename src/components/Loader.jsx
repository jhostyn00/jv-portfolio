import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { site } from '../data'

export default function Loader({ onDone }) {
  const [p, setP] = useState(0)

  useEffect(() => {
    let v = 0
    const id = setInterval(() => {
      v += Math.random() * 14 + 4
      if (v >= 100) {
        v = 100
        clearInterval(id)
        setTimeout(onDone, 420)
      }
      setP(Math.floor(v))
    }, 110)
    return () => clearInterval(id)
  }, [onDone])

  return (
    <motion.div
      className="loader"
      exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
      aria-label="Cargando"
    >
      <div className="loader-disc" />
      <div className="loader-row mono">
        <span><strong>{site.catalog}</strong></span>
        <span>{site.rpm}</span>
        <span>colocando la aguja… {p}%</span>
      </div>
      <div className="loader-bar">
        <i style={{ width: `${p}%` }} />
      </div>
    </motion.div>
  )
}
