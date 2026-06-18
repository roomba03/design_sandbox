// Three.js sketch rendering a floating torus knot with orbit controls and live material controls.
// -- this sketch shows a spinning 3D shape that you can orbit around with the mouse.
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Float, Environment } from '@react-three/drei'
import { useRef } from 'react'
import { useControls } from 'leva'
import type * as THREE from 'three'

function Knot() {
  const meshRef = useRef<THREE.Mesh>(null)
  const { speed, color, wireframe } = useControls('three-scene', {
    speed: { value: 0.4, min: 0, max: 2, step: 0.05 },
    color: '#bc8cff',
    wireframe: false,
  })

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * speed
      meshRef.current.rotation.y += delta * speed * 0.6
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1, 0.3, 200, 32]} />
        <meshStandardMaterial color={color} wireframe={wireframe} roughness={0.2} metalness={0.6} />
      </mesh>
    </Float>
  )
}

export default function ThreeScene() {
  return (
    <div className="h-full w-full bg-black">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={50} />
        <Knot />
        <Environment preset="city" />
        <OrbitControls enableDamping />
      </Canvas>
    </div>
  )
}
