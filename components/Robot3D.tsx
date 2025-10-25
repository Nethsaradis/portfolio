'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Mesh } from 'three'

export default function Robot3D() {
  const robotRef = useRef<Group>(null)
  const headRef = useRef<Mesh>(null)
  const leftArmRef = useRef<Group>(null)
  const rightArmRef = useRef<Group>(null)

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    
    // Floating animation
    if (robotRef.current) {
      robotRef.current.position.y = Math.sin(time * 0.5) * 0.2
      robotRef.current.rotation.y = Math.sin(time * 0.3) * 0.2
    }

    // Head rotation
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(time * 0.8) * 0.3
    }

    // Arms waving
    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = Math.sin(time * 2) * 0.3 + 0.3
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.z = Math.sin(time * 2) * 0.3 - 0.3
    }
  })

  return (
    <group ref={robotRef} position={[0, 0, 0]}>
      {/* Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1, 1.5, 0.8]} />
        <meshStandardMaterial color="#6366f1" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Head */}
      <mesh ref={headRef} position={[0, 1.2, 0]}>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Jarvis-style Face Panel */}
      <mesh position={[0, 1.2, 0.41]}>
        <planeGeometry args={[0.7, 0.7]} />
        <meshStandardMaterial 
          color="#000000" 
          metalness={1} 
          roughness={0.1}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Left Eye - Jarvis Style */}
      <group position={[-0.2, 1.3, 0.42]}>
        {/* Outer ring */}
        <mesh>
          <torusGeometry args={[0.12, 0.02, 16, 32]} />
          <meshStandardMaterial color="#00d9ff" emissive="#00d9ff" emissiveIntensity={2} />
        </mesh>
        {/* Inner circle */}
        <mesh>
          <circleGeometry args={[0.08, 32]} />
          <meshStandardMaterial color="#00d9ff" emissive="#00d9ff" emissiveIntensity={3} />
        </mesh>
        {/* Center dot */}
        <mesh position={[0, 0, 0.01]}>
          <circleGeometry args={[0.03, 32]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={4} />
        </mesh>
      </group>

      {/* Right Eye - Jarvis Style */}
      <group position={[0.2, 1.3, 0.42]}>
        {/* Outer ring */}
        <mesh>
          <torusGeometry args={[0.12, 0.02, 16, 32]} />
          <meshStandardMaterial color="#00d9ff" emissive="#00d9ff" emissiveIntensity={2} />
        </mesh>
        {/* Inner circle */}
        <mesh>
          <circleGeometry args={[0.08, 32]} />
          <meshStandardMaterial color="#00d9ff" emissive="#00d9ff" emissiveIntensity={3} />
        </mesh>
        {/* Center dot */}
        <mesh position={[0, 0, 0.01]}>
          <circleGeometry args={[0.03, 32]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={4} />
        </mesh>
      </group>

      {/* Mouth/Voice Indicator - Jarvis Style */}
      <group position={[0, 1.0, 0.42]}>
        <mesh>
          <torusGeometry args={[0.15, 0.015, 16, 32, Math.PI]} />
          <meshStandardMaterial color="#00d9ff" emissive="#00d9ff" emissiveIntensity={1.5} />
        </mesh>
      </group>

      {/* Side HUD Elements */}
      <mesh position={[-0.35, 1.2, 0.42]} rotation={[0, 0, Math.PI / 4]}>
        <torusGeometry args={[0.05, 0.01, 8, 16]} />
        <meshStandardMaterial color="#00d9ff" emissive="#00d9ff" emissiveIntensity={1} />
      </mesh>
      <mesh position={[0.35, 1.2, 0.42]} rotation={[0, 0, -Math.PI / 4]}>
        <torusGeometry args={[0.05, 0.01, 8, 16]} />
        <meshStandardMaterial color="#00d9ff" emissive="#00d9ff" emissiveIntensity={1} />
      </mesh>

      {/* Antenna */}
      <mesh position={[0, 1.8, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.4, 8]} />
        <meshStandardMaterial color="#ec4899" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 2.1, 0]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={1} />
      </mesh>

      {/* Left Arm */}
      <group ref={leftArmRef} position={[-0.7, 0.3, 0]}>
        <mesh position={[0, -0.4, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 0.8, 8]} />
          <meshStandardMaterial color="#6366f1" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.9, 0]}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial color="#8b5cf6" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* Right Arm */}
      <group ref={rightArmRef} position={[0.7, 0.3, 0]}>
        <mesh position={[0, -0.4, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 0.8, 8]} />
          <meshStandardMaterial color="#6366f1" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.9, 0]}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial color="#8b5cf6" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* Left Leg */}
      <mesh position={[-0.3, -1.2, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.8, 8]} />
        <meshStandardMaterial color="#6366f1" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[-0.3, -1.7, 0]}>
        <boxGeometry args={[0.3, 0.2, 0.5]} />
        <meshStandardMaterial color="#8b5cf6" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Right Leg */}
      <mesh position={[0.3, -1.2, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.8, 8]} />
        <meshStandardMaterial color="#6366f1" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0.3, -1.7, 0]}>
        <boxGeometry args={[0.3, 0.2, 0.5]} />
        <meshStandardMaterial color="#8b5cf6" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Chest Light */}
      <mesh position={[0, 0.2, 0.41]}>
        <circleGeometry args={[0.15, 32]} />
        <meshStandardMaterial color="#00ff88" emissive="#00ff88" emissiveIntensity={1.5} />
      </mesh>
    </group>
  )
}
