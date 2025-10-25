'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'

export default function JarvisHead() {
  const jarvisRef = useRef<Group>(null)
  const ring1Ref = useRef<Group>(null)
  const ring2Ref = useRef<Group>(null)
  const ring3Ref = useRef<Group>(null)
  const ring4Ref = useRef<Group>(null)
  const coreRef = useRef<Group>(null)

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    
    // Main rotation and floating
    if (jarvisRef.current) {
      jarvisRef.current.position.y = Math.sin(time * 0.6) * 0.2
      jarvisRef.current.rotation.y = time * 0.3
    }

    // Core pulsing rotation
    if (coreRef.current) {
      coreRef.current.rotation.z = time * 0.5
    }

    // Ring 1 - Outer horizontal
    if (ring1Ref.current) {
      ring1Ref.current.rotation.y = time * 0.8
    }

    // Ring 2 - Vertical
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = time * 0.6
    }

    // Ring 3 - Diagonal
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z = -time * 0.7
    }

    // Ring 4 - Counter diagonal
    if (ring4Ref.current) {
      ring4Ref.current.rotation.x = -time * 0.5
      ring4Ref.current.rotation.z = time * 0.4
    }
  })

  return (
    <group ref={jarvisRef} position={[0, 0, 0]}>
      {/* Central Core Sphere */}
      <group ref={coreRef}>
        <mesh>
          <sphereGeometry args={[0.6, 64, 64]} />
          <meshStandardMaterial 
            color="#001a33"
            metalness={1}
            roughness={0}
            emissive="#0066cc"
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* Inner glow */}
        <mesh>
          <sphereGeometry args={[0.65, 32, 32]} />
          <meshStandardMaterial 
            color="#00d9ff"
            transparent
            opacity={0.2}
            emissive="#00d9ff"
            emissiveIntensity={1}
          />
        </mesh>

        {/* Core details - hexagonal pattern */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const angle = (i / 6) * Math.PI * 2
          return (
            <mesh 
              key={i} 
              position={[
                Math.cos(angle) * 0.4,
                Math.sin(angle) * 0.4,
                0.5
              ]}
            >
              <circleGeometry args={[0.08, 6]} />
              <meshStandardMaterial 
                color="#00d9ff"
                emissive="#00d9ff"
                emissiveIntensity={2}
              />
            </mesh>
          )
        })}
      </group>

      {/* Ring 1 - Outer Horizontal Orbit */}
      <group ref={ring1Ref}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2, 0.04, 16, 100]} />
          <meshStandardMaterial 
            color="#00d9ff"
            emissive="#00d9ff"
            emissiveIntensity={2.5}
            metalness={0.8}
            transparent
            opacity={0.9}
          />
        </mesh>
        {/* Bright segments on ring */}
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} rotation={[Math.PI / 2, (Math.PI / 2) * i, 0]}>
            <torusGeometry args={[2, 0.06, 16, 100, Math.PI / 8]} />
            <meshStandardMaterial 
              color="#ffffff"
              emissive="#ffffff"
              emissiveIntensity={4}
            />
          </mesh>
        ))}
      </group>

      {/* Ring 2 - Vertical Orbit */}
      <group ref={ring2Ref}>
        <mesh>
          <torusGeometry args={[1.7, 0.035, 16, 100]} />
          <meshStandardMaterial 
            color="#00d9ff"
            emissive="#00d9ff"
            emissiveIntensity={2}
            metalness={0.8}
            transparent
            opacity={0.85}
          />
        </mesh>
        {/* Nodes on ring */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const angle = (i / 8) * Math.PI * 2
          return (
            <mesh 
              key={i} 
              position={[
                Math.cos(angle) * 1.7,
                Math.sin(angle) * 1.7,
                0
              ]}
            >
              <sphereGeometry args={[0.06, 16, 16]} />
              <meshStandardMaterial 
                color="#00d9ff"
                emissive="#00d9ff"
                emissiveIntensity={3}
              />
            </mesh>
          )
        })}
      </group>

      {/* Ring 3 - Diagonal Orbit 1 */}
      <group ref={ring3Ref}>
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[1.4, 0.03, 16, 100]} />
          <meshStandardMaterial 
            color="#00d9ff"
            emissive="#00d9ff"
            emissiveIntensity={2}
            metalness={0.8}
            transparent
            opacity={0.8}
          />
        </mesh>
      </group>

      {/* Ring 4 - Diagonal Orbit 2 */}
      <group ref={ring4Ref}>
        <mesh rotation={[0, Math.PI / 3, 0]}>
          <torusGeometry args={[1.5, 0.03, 16, 100]} />
          <meshStandardMaterial 
            color="#00d9ff"
            emissive="#00d9ff"
            emissiveIntensity={2}
            metalness={0.8}
            transparent
            opacity={0.8}
          />
        </mesh>
      </group>

      {/* Outer particle orbit */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
        const angle = (i / 12) * Math.PI * 2
        const radius = 2.3
        return (
          <mesh 
            key={i} 
            position={[
              Math.cos(angle) * radius,
              Math.sin(angle) * radius * 0.3,
              Math.sin(angle) * radius * 0.5
            ]}
          >
            <sphereGeometry args={[0.04, 16, 16]} />
            <meshStandardMaterial 
              color="#00d9ff"
              emissive="#00d9ff"
              emissiveIntensity={3}
            />
          </mesh>
        )
      })}

      {/* Energy beams from core */}
      {[0, 1, 2, 3].map((i) => {
        const angle = (i / 4) * Math.PI * 2
        return (
          <mesh 
            key={i} 
            position={[
              Math.cos(angle) * 0.3,
              Math.sin(angle) * 0.3,
              0
            ]}
            rotation={[0, 0, angle]}
          >
            <cylinderGeometry args={[0.02, 0.02, 1.5, 8]} />
            <meshStandardMaterial 
              color="#00d9ff"
              emissive="#00d9ff"
              emissiveIntensity={2}
              transparent
              opacity={0.4}
            />
          </mesh>
        )
      })}
    </group>
  )
}
