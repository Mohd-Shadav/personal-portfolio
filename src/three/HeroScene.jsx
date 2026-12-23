import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import Studio from './Studio'
import Sculpture from './Sculpture'
import Dust from './Dust'

export default function HeroScene({ open, still, lite, onReady }) {
  const wrapper = useRef()
  const pointer = useRef({ x: 0, y: 0, near: 0 })
  const [visible, setVisible] = useState(true)

  // Stop drawing once the hero is off screen.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(wrapper.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (still) return
    const move = (event) => {
      if (event.pointerType === 'touch') return
      const box = wrapper.current.getBoundingClientRect()
      const x = (event.clientX - box.left) / box.width - 0.5
      const y = (event.clientY - box.top) / box.height - 0.5
      pointer.current = {
        x: (event.clientX / window.innerWidth - 0.5) * 2,
        y: (event.clientY / window.innerHeight - 0.5) * 2,
        near: Math.max(0, 1 - Math.hypot(x, y) * 2.4),
      }
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [still])

  return (
    <div ref={wrapper} className="h-full w-full">
      <Canvas
        frameloop={still ? 'demand' : visible ? 'always' : 'never'}
        dpr={[1, lite ? 1.5 : 1.75]}
        camera={{ position: [0, 0, 9], fov: 30 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ pointerEvents: 'none' }}
        onCreated={onReady}
      >
        <Studio />
        <directionalLight position={[-4, 5, 5]} intensity={1.4} />
        <Sculpture open={open} still={still} lite={lite} pointer={pointer} />
        <Dust count={lite ? 50 : 130} still={still} />
      </Canvas>
    </div>
  )
}
