import React from 'react'
import { Canvas } from '@react-three/fiber'

export default function Minimal3D() {
  return (
    <div style={{ width: '100%', height: '400px' }}>
      <Canvas>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <mesh>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#6c5ce7" />
        </mesh>
      </Canvas>
    </div>
  )
}