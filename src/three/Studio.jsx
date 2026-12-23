import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'

// A small photo studio made of light panels, baked once into a reflection map.
// It replaces an HDR download.
const PANELS = [
  { at: [-5, 4, 3], size: [3, 6], power: 9 },
  { at: [5, 1, -3], size: [1.2, 8], power: 12 },
  { at: [1, 7, 0], size: [7, 2.2], power: 6 },
  { at: [4, -4, 4], size: [4, 1.2], power: 1.6, color: '#d7f5b0' },
  { at: [-7, -2, 3], size: [3, 5], power: 1.5 },
  { at: [-1, 1, 8], size: [1.2, 4], power: 1.6 },
]

export default function Studio() {
  const { gl, scene, invalidate } = useThree()

  useEffect(() => {
    const room = new THREE.Scene()
    room.background = new THREE.Color('#0b0d0c')
    const plane = new THREE.PlaneGeometry(1, 1)
    const materials = PANELS.map(({ at, size, power, color = '#ffffff' }) => {
      const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide })
      const panel = new THREE.Mesh(plane, material)
      panel.position.set(...at)
      panel.scale.set(...size, 1)
      panel.lookAt(0, 0, 0)
      room.add(panel)
      return material
    })
    const generator = new THREE.PMREMGenerator(gl)
    const target = generator.fromScene(room, 0.03)
    scene.environment = target.texture
    invalidate()
    return () => {
      scene.environment = null
      target.dispose()
      generator.dispose()
      plane.dispose()
      materials.forEach((m) => m.dispose())
    }
  }, [gl, scene, invalidate])

  return null
}
