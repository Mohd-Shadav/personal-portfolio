import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function Dust({ count, still }) {
  const points = useRef()
  const positions = useMemo(() => {
    const array = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      array[i * 3] = (Math.random() - 0.5) * 9
      array[i * 3 + 1] = (Math.random() - 0.5) * 7
      array[i * 3 + 2] = (Math.random() - 0.5) * 5
    }
    return array
  }, [count])

  useFrame((_, delta) => {
    if (!still) points.current.rotation.y += Math.min(delta, 0.05) * 0.015
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#A0A69F" size={0.016} transparent opacity={0.55} depthWrite={false} />
    </points>
  )
}
