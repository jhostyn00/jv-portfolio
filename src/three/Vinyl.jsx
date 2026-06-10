import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollState } from '../scrollState'
import { site } from '../data'

// ── Textura procedural del vinilo (surcos + etiqueta central) ──
function makeVinylTexture() {
  const S = 1024
  const c = document.createElement('canvas')
  c.width = c.height = S
  const ctx = c.getContext('2d')
  const cx = S / 2

  // base negra cálida
  ctx.fillStyle = '#141009'
  ctx.beginPath()
  ctx.arc(cx, cx, cx, 0, Math.PI * 2)
  ctx.fill()

  // surcos: cientos de anillos con brillo variable
  for (let r = 150; r < cx - 6; r += 2.2) {
    const tone = 30 + Math.random() * 34
    ctx.strokeStyle = `rgba(${tone + 10}, ${tone + 6}, ${tone}, 0.9)`
    ctx.lineWidth = 0.9
    ctx.beginPath()
    ctx.arc(cx, cx, r, 0, Math.PI * 2)
    ctx.stroke()
  }

  // separadores de "tracks"
  ;[210, 290, 370, 440].forEach((r) => {
    ctx.strokeStyle = 'rgba(8,6,4,1)'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.arc(cx, cx, r, 0, Math.PI * 2)
    ctx.stroke()
  })

  // etiqueta central
  ctx.fillStyle = '#e9e4d8'
  ctx.beginPath()
  ctx.arc(cx, cx, 142, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = '#211c18'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.arc(cx, cx, 142, 0, Math.PI * 2)
  ctx.stroke()

  // anillo de señal
  ctx.strokeStyle = '#ff4101'
  ctx.lineWidth = 8
  ctx.beginPath()
  ctx.arc(cx, cx, 120, 0, Math.PI * 2)
  ctx.stroke()

  // tipografía de la etiqueta
  ctx.fillStyle = '#211c18'
  ctx.textAlign = 'center'
  ctx.font = '900 44px Archivo, sans-serif'
  ctx.fillText('VILLATY', cx, cx - 26)
  ctx.font = '700 19px "Space Mono", monospace'
  ctx.fillText('FULL STACK LP', cx, cx + 8)
  ctx.font = '400 15px "Space Mono", monospace'
  ctx.fillText(`${site.catalog} · ${site.rpm}`, cx, cx + 52)
  ctx.fillText('SIDE A — LIMA, PE', cx, cx + 76)

  // agujero central
  ctx.fillStyle = '#d6d1c4'
  ctx.beginPath()
  ctx.arc(cx, cx, 13, 0, Math.PI * 2)
  ctx.fill()

  const tex = new THREE.CanvasTexture(c)
  tex.anisotropy = 8
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function Record() {
  const disc = useRef()
  const group = useRef()
  const speed = useRef(0.6)
  const texture = useMemo(() => makeVinylTexture(), [])

  const materials = useMemo(() => {
    const edge = new THREE.MeshStandardMaterial({ color: '#0e0b08', roughness: 0.5, metalness: 0.2 })
    const face = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.34,
      metalness: 0.42,
    })
    return [edge, face, face]
  }, [texture])

  useFrame((state, dt) => {
    // velocidad base 33⅓ rpm "a escala" + empuje por velocidad de scroll
    const target = 0.6 + Math.min(Math.abs(scrollState.velocity) * 0.08, 6)
    speed.current = THREE.MathUtils.lerp(speed.current, target, 0.06)
    if (disc.current) disc.current.rotation.y += speed.current * dt

    // tilt sutil con el mouse
    if (group.current) {
      const { x, y } = state.pointer
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -0.95 + y * 0.1, 0.04)
      group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -0.12 + x * 0.1, 0.04)
    }
  })

  return (
    <group ref={group} position={[1.9, 0.15, 0]} rotation={[-0.95, 0, -0.12]}>
      <mesh ref={disc} material={materials}>
        <cylinderGeometry args={[1.65, 1.65, 0.04, 96]} />
      </mesh>
    </group>
  )
}

export default function Vinyl() {
  return (
    <Canvas
      className="vinyl-canvas"
      dpr={[1, 1.8]}
      camera={{ position: [0, 0.4, 7.2], fov: 33 }}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 5]} intensity={2.1} color="#fff4e6" />
      <directionalLight position={[-6, -2, 3]} intensity={0.5} color="#ff4101" />
      <Record />
    </Canvas>
  )
}
