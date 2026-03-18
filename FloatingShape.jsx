import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

function FloatingShape({ position, color, delay }) {
  const meshRef = useRef()

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime() + delay
    meshRef.current.position.y = position[1] + Math.sin(time) * 0.5
    meshRef.current.rotation.x = time * 0.2
    meshRef.current.rotation.y = time * 0.3
  })

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[0.5, 32, 32]} />
      <meshStandardMaterial color={color} wireframe />
    </mesh>
  )
}

export default function FloatingShapes() {
  return (
    <Canvas camera={{ position: [0, 0, 8] }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <FloatingShape position={[2, 1, -2]} color="#6c5ce7" delay={0} />
      <FloatingShape position={[-2, -1, -1]} color="#a29bfe" delay={2} />
      <FloatingShape position={[1, -2, -3]} color="#4a3f9e" delay={1} />
    </Canvas>
  )
}