import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { createPlates } from './plates'

const { damp } = THREE.MathUtils

export default function Sculpture({ open, still, lite, pointer }) {
  const group = useRef()
  const spinner = useRef()
  const plateRefs = useRef([])
  const spread = useRef(open ? 1 : 0)
  const clock = useRef(0)
  const { invalidate, viewport } = useThree()
  const plates = useMemo(() => createPlates(lite ? 72 : 128), [lite])

  const materials = useMemo(() => {
    const metal = (color, roughness) =>
      new THREE.MeshPhysicalMaterial({
        color,
        roughness,
        metalness: 1,
        // Turned-metal highlights. Skipped on phones, where they cost too much.
        anisotropy: lite ? 0 : 0.55,
        side: THREE.DoubleSide,
      })
    return { steel: metal('#aab0a9', 0.3), graphite: metal('#4d534e', 0.36) }
  }, [lite])

  useEffect(() => () => plates.forEach((p) => p.geometry.dispose()), [plates])
  useEffect(() => () => Object.values(materials).forEach((m) => m.dispose()), [materials])
  useEffect(() => invalidate(), [open, invalidate])

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    // How far the page has moved past the hero, 0 to 1.
    const scroll = still ? 0 : Math.min(window.scrollY / window.innerHeight, 1)
    const target = Math.min((open ? 1 : 0) + pointer.current.near * 0.16 + scroll * 0.7, 1.2)
    spread.current = still ? target : damp(spread.current, target, 3.2, delta)
    if (!still) clock.current += delta

    const s = spread.current
    plateRefs.current.forEach((mesh, i) => {
      if (!mesh) return
      const { y, step, twist } = plates[i]
      mesh.position.y = y * (1 + s * 0.62)
      // Opening it also lines the wedges up, which uncovers the core.
      mesh.rotation.y = twist - step * s * 0.24
    })
    // It sways instead of spinning, so the opening always faces the viewer.
    spinner.current.rotation.y = 5.3 + Math.sin(clock.current * 0.3) * 0.3 + pointer.current.x * 0.12 + scroll * 0.7

    const tiltX = 0.36 + (still ? 0 : pointer.current.y * 0.12)
    const tiltZ = -0.36 + (still ? 0 : pointer.current.x * -0.1)
    group.current.rotation.x = still ? tiltX : damp(group.current.rotation.x, tiltX, 3, delta)
    group.current.rotation.z = still ? tiltZ : damp(group.current.rotation.z, tiltZ, 3, delta)
  })

  // Leaves room for the taller, opened state.
  const scale = Math.min(viewport.height / (lite ? 4.7 : 5.3), viewport.width / (lite ? 3.7 : 4.8))

  return (
    <group ref={group} rotation={[0.36, 0, -0.36]} scale={scale}>
      <group ref={spinner}>
        {plates.map((plate, i) => (
          <mesh
            key={i}
            ref={(mesh) => (plateRefs.current[i] = mesh)}
            geometry={plate.geometry}
            material={i % 3 === 1 ? materials.graphite : materials.steel}
          />
        ))}
        <mesh>
          <sphereGeometry args={[0.56, 48, 32]} />
          <meshPhysicalMaterial color="#B7F36B" roughness={0.42} emissive="#B7F36B" emissiveIntensity={0.3} envMapIntensity={0.45} />
        </mesh>
      </group>
    </group>
  )
}
