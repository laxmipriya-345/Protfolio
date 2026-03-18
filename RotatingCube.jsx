import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function RotatingCube({ position, color }) {
  const meshRef = useRef()

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime()
    meshRef.current.rotation.x = time * 0.5
    meshRef.current.rotation.y = time * 0.5
  })

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial color={color} wireframe />
    </mesh>
  )
}