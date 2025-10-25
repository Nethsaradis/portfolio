'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useRef } from 'react'
import { Group, Mesh } from 'three'

function AdvancedRobot() {
  const robotRef = useRef<Group>(null)
  const leftEyeRef = useRef<Group>(null)
  const rightEyeRef = useRef<Group>(null)
  const scanLineRef = useRef<Group>(null)
  const hologramRef = useRef<Group>(null)
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    
    if (robotRef.current) {
      robotRef.current.rotation.y = Math.sin(time * 0.4) * 0.2
      robotRef.current.position.y = Math.sin(time * 0.6) * 0.15
    }
    
    if (leftEyeRef.current) {
      leftEyeRef.current.scale.x = Math.abs(Math.sin(time * 1.5)) * 0.3 + 0.7
    }
    
    if (rightEyeRef.current) {
      rightEyeRef.current.scale.x = Math.abs(Math.sin(time * 1.5)) * 0.3 + 0.7
    }
    
    if (scanLineRef.current) {
      scanLineRef.current.position.y = Math.sin(time * 3) * 0.8
    }
    
    if (hologramRef.current) {
      hologramRef.current.rotation.y = time * 0.5
    }
  })
  
  return (
    <group ref={robotRef}>
      {/* Main Head Structure */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.2, 2.4, 2]} />
        <meshStandardMaterial 
          color="#1a1a2e"
          metalness={1}
          roughness={0.1}
        />
      </mesh>
      
      {/* Top Head Panel */}
      <mesh position={[0, 1.3, 0]} rotation={[0.2, 0, 0]}>
        <boxGeometry args={[2, 0.3, 1.8]} />
        <meshStandardMaterial 
          color="#6366f1"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>
      
      {/* Forehead Tech Panel */}
      <mesh position={[0, 0.8, 1.01]}>
        <planeGeometry args={[1.8, 0.4]} />
        <meshStandardMaterial 
          color="#00d9ff"
          emissive="#00d9ff"
          emissiveIntensity={1.5}
          transparent
          opacity={0.8}
        />
      </mesh>
      
      {/* Hologram Projector Lines */}
      {[-0.6, -0.2, 0.2, 0.6].map((x, i) => (
        <mesh key={i} position={[x, 0.8, 1.02]}>
          <planeGeometry args={[0.08, 0.3]} />
          <meshStandardMaterial 
            color="#00d9ff"
            emissive="#00d9ff"
            emissiveIntensity={2}
          />
        </mesh>
      ))}
      
      {/* Advanced Visor/Eye Area */}
      <mesh position={[0, 0.2, 1.01]}>
        <planeGeometry args={[1.9, 0.7]} />
        <meshStandardMaterial 
          color="#00d9ff"
          emissive="#00d9ff"
          emissiveIntensity={2}
          transparent
          opacity={0.6}
        />
      </mesh>
      
      {/* Left Eye - Advanced HUD Style */}
      <group ref={leftEyeRef} position={[-0.55, 0.2, 1.03]}>
        <mesh>
          <ringGeometry args={[0.25, 0.3, 32]} />
          <meshStandardMaterial 
            color="#00d9ff"
            emissive="#00d9ff"
            emissiveIntensity={3}
          />
        </mesh>
        <mesh>
          <circleGeometry args={[0.22, 32]} />
          <meshStandardMaterial 
            color="#00d9ff"
            emissive="#00d9ff"
            emissiveIntensity={4}
          />
        </mesh>
        <mesh position={[0, 0, 0.01]}>
          <circleGeometry args={[0.1, 32]} />
          <meshStandardMaterial 
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={6}
          />
        </mesh>
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[0.3, 0.02]} />
          <meshStandardMaterial 
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={4}
          />
        </mesh>
        <mesh position={[0, 0, 0.02]} rotation={[0, 0, Math.PI / 2]}>
          <planeGeometry args={[0.3, 0.02]} />
          <meshStandardMaterial 
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={4}
          />
        </mesh>
      </group>
      
      {/* Right Eye - Advanced HUD Style */}
      <group ref={rightEyeRef} position={[0.55, 0.2, 1.03]}>
        <mesh>
          <ringGeometry args={[0.25, 0.3, 32]} />
          <meshStandardMaterial 
            color="#00d9ff"
            emissive="#00d9ff"
            emissiveIntensity={3}
          />
        </mesh>
        <mesh>
          <circleGeometry args={[0.22, 32]} />
          <meshStandardMaterial 
            color="#00d9ff"
            emissive="#00d9ff"
            emissiveIntensity={4}
          />
        </mesh>
        <mesh position={[0, 0, 0.01]}>
          <circleGeometry args={[0.1, 32]} />
          <meshStandardMaterial 
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={6}
          />
        </mesh>
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[0.3, 0.02]} />
          <meshStandardMaterial 
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={4}
          />
        </mesh>
        <mesh position={[0, 0, 0.02]} rotation={[0, 0, Math.PI / 2]}>
          <planeGeometry args={[0.3, 0.02]} />
          <meshStandardMaterial 
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={4}
          />
        </mesh>
      </group>
      
      {/* Scanning Line */}
      <group ref={scanLineRef}>
        <mesh position={[0, 0.2, 1.04]}>
          <planeGeometry args={[1.8, 0.03]} />
          <meshStandardMaterial 
            color="#00ff88"
            emissive="#00ff88"
            emissiveIntensity={5}
            transparent
            opacity={0.8}
          />
        </mesh>
      </group>
      
      {/* Mouth/Voice Processor */}
      <mesh position={[0, -0.5, 1.02]}>
        <planeGeometry args={[1.2, 0.3]} />
        <meshStandardMaterial 
          color="#1a1a2e"
          metalness={1}
          roughness={0.1}
        />
      </mesh>
      
      {/* Voice Bars */}
      {[-0.4, -0.2, 0, 0.2, 0.4].map((x, i) => (
        <mesh key={i} position={[x, -0.5, 1.03]}>
          <planeGeometry args={[0.06, 0.25]} />
          <meshStandardMaterial 
            color="#00d9ff"
            emissive="#00d9ff"
            emissiveIntensity={2}
          />
        </mesh>
      ))}
      
      {/* Chin Guard */}
      <mesh position={[0, -1, 0.5]} rotation={[0.3, 0, 0]}>
        <boxGeometry args={[1.8, 0.4, 1]} />
        <meshStandardMaterial 
          color="#6366f1"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>
      
      {/* Side Tech Panels */}
      <mesh position={[-1.15, 0, 0]}>
        <boxGeometry args={[0.15, 2, 1.8]} />
        <meshStandardMaterial 
          color="#8b5cf6"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[1.15, 0, 0]}>
        <boxGeometry args={[0.15, 2, 1.8]} />
        <meshStandardMaterial 
          color="#8b5cf6"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>
      
      {/* Side Vents */}
      {[-0.8, -0.4, 0, 0.4, 0.8].map((y, i) => (
        <mesh key={`left-${i}`} position={[-1.16, y, 0.5]}>
          <planeGeometry args={[0.1, 0.2]} />
          <meshStandardMaterial 
            color="#00d9ff"
            emissive="#00d9ff"
            emissiveIntensity={1}
          />
        </mesh>
      ))}
      {[-0.8, -0.4, 0, 0.4, 0.8].map((y, i) => (
        <mesh key={`right-${i}`} position={[1.16, y, 0.5]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.1, 0.2]} />
          <meshStandardMaterial 
            color="#00d9ff"
            emissive="#00d9ff"
            emissiveIntensity={1}
          />
        </mesh>
      ))}
      
      {/* Advanced Antenna Array */}
      <mesh position={[-0.3, 1.5, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.6, 16]} />
        <meshStandardMaterial 
          color="#ec4899"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      <mesh position={[-0.3, 1.9, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial 
          color="#ec4899"
          emissive="#ec4899"
          emissiveIntensity={3}
        />
      </mesh>
      
      <mesh position={[0.3, 1.5, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.6, 16]} />
        <meshStandardMaterial 
          color="#ec4899"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      <mesh position={[0.3, 1.9, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial 
          color="#ec4899"
          emissive="#ec4899"
          emissiveIntensity={3}
        />
      </mesh>
      
      {/* Hologram Display */}
      <group ref={hologramRef} position={[0, 0, 1.5]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[0, 0, i * 0.2]} scale={1 - i * 0.2}>
            <ringGeometry args={[0.3, 0.35, 32]} />
            <meshStandardMaterial 
              color="#00d9ff"
              emissive="#00d9ff"
              emissiveIntensity={2}
              transparent
              opacity={0.4 - i * 0.1}
            />
          </mesh>
        ))}
      </group>
      
      {/* Ear Sensors - Advanced */}
      <mesh position={[-1.3, 0.5, 0]}>
        <boxGeometry args={[0.25, 0.6, 0.6]} />
        <meshStandardMaterial 
          color="#1a1a2e"
          metalness={1}
          roughness={0.1}
        />
      </mesh>
      <mesh position={[-1.35, 0.5, 0.1]}>
        <circleGeometry args={[0.2, 32]} />
        <meshStandardMaterial 
          color="#00d9ff"
          emissive="#00d9ff"
          emissiveIntensity={2}
        />
      </mesh>
      
      <mesh position={[1.3, 0.5, 0]}>
        <boxGeometry args={[0.25, 0.6, 0.6]} />
        <meshStandardMaterial 
          color="#1a1a2e"
          metalness={1}
          roughness={0.1}
        />
      </mesh>
      <mesh position={[1.35, 0.5, 0.1]} rotation={[0, Math.PI, 0]}>
        <circleGeometry args={[0.2, 32]} />
        <meshStandardMaterial 
          color="#00d9ff"
          emissive="#00d9ff"
          emissiveIntensity={2}
        />
      </mesh>
    </group>
  )
}

export default function RobotFace3D() {
  return (
    <div className="fixed top-20 right-10 w-[250px] h-[250px] z-50">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={1.2} />
          <pointLight position={[0, 0, 6]} intensity={2.5} color="#00d9ff" />
          <pointLight position={[-3, 3, 3]} intensity={1.5} color="#ec4899" />
          <pointLight position={[3, -2, 3]} intensity={1} color="#8b5cf6" />
          <spotLight position={[0, 5, 5]} angle={0.5} penumbra={1} intensity={2} color="#00d9ff" />
          
          <AdvancedRobot />
        </Suspense>
      </Canvas>
    </div>
  )
}
