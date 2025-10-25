'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useRef } from 'react'
import { Group } from 'three'

function IronManJarvis() {
  const groupRef = useRef<Group>(null)
  const outerRingRef = useRef<Group>(null)
  const middleRingRef = useRef<Group>(null)
  const innerRingRef = useRef<Group>(null)
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    
    if (groupRef.current) {
      groupRef.current.rotation.z = time * 0.2
    }
    
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = time * 0.5
    }
    
    if (middleRingRef.current) {
      middleRingRef.current.rotation.z = -time * 0.7
    }
    
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = time * 0.9
    }
  })
  
  return (
    <group ref={groupRef} scale={2}>
      {/* Central Arc Reactor Core - Bright Blue Glow */}
      <mesh position={[0, 0, 0.1]}>
        <circleGeometry args={[0.4, 64]} />
        <meshStandardMaterial 
          color="#00d9ff"
          emissive="#00d9ff"
          emissiveIntensity={5}
        />
      </mesh>
      
      {/* Core center bright spot */}
      <mesh position={[0, 0, 0.15]}>
        <circleGeometry args={[0.2, 32]} />
        <meshStandardMaterial 
          color="#ffffff"
          emissive="#ffffff"
          emissiveIntensity={8}
        />
      </mesh>
      
      {/* Inner triangular segments - Arc Reactor style */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
        const angle = (i / 12) * Math.PI * 2
        const innerRadius = 0.5
        const outerRadius = 0.8
        return (
          <mesh 
            key={i}
            position={[0, 0, 0.08]}
            rotation={[0, 0, angle]}
          >
            <planeGeometry args={[0.15, 0.3]} />
            <meshStandardMaterial 
              color="#00d9ff"
              emissive="#00d9ff"
              emissiveIntensity={3}
              transparent
              opacity={0.8}
            />
          </mesh>
        )
      })}
      
      {/* Outer Ring - Rotating */}
      <group ref={outerRingRef}>
        <mesh>
          <torusGeometry args={[2, 0.04, 16, 64]} />
          <meshStandardMaterial 
            color="#00d9ff"
            emissive="#00d9ff"
            emissiveIntensity={3}
          />
        </mesh>
        
        {/* Segmented arcs on outer ring */}
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} rotation={[0, 0, (Math.PI / 2) * i]}>
            <torusGeometry args={[2, 0.06, 16, 64, Math.PI / 4]} />
            <meshStandardMaterial 
              color="#ffffff"
              emissive="#ffffff"
              emissiveIntensity={4}
            />
          </mesh>
        ))}
      </group>
      
      {/* Middle Ring - Counter rotating */}
      <group ref={middleRingRef}>
        <mesh>
          <torusGeometry args={[1.5, 0.03, 16, 64]} />
          <meshStandardMaterial 
            color="#00d9ff"
            emissive="#00d9ff"
            emissiveIntensity={2.5}
          />
        </mesh>
        
        {/* Tech details on middle ring */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const angle = (i / 6) * Math.PI * 2
          return (
            <mesh 
              key={i}
              position={[
                Math.cos(angle) * 1.5,
                Math.sin(angle) * 1.5,
                0
              ]}
            >
              <boxGeometry args={[0.08, 0.08, 0.08]} />
              <meshStandardMaterial 
                color="#00d9ff"
                emissive="#00d9ff"
                emissiveIntensity={3}
              />
            </mesh>
          )
        })}
      </group>
      
      {/* Inner Ring - Fast rotating */}
      <group ref={innerRingRef}>
        <mesh>
          <torusGeometry args={[1, 0.025, 16, 64]} />
          <meshStandardMaterial 
            color="#00d9ff"
            emissive="#00d9ff"
            emissiveIntensity={2}
          />
        </mesh>
      </group>
      
      {/* HUD Lines extending from center */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
        const rad = (angle * Math.PI) / 180
        return (
          <mesh 
            key={i}
            position={[Math.cos(rad) * 1.2, Math.sin(rad) * 1.2, 0.05]}
            rotation={[0, 0, rad]}
          >
            <planeGeometry args={[0.4, 0.02]} />
            <meshStandardMaterial 
              color="#00d9ff"
              emissive="#00d9ff"
              emissiveIntensity={2}
              transparent
              opacity={0.6}
            />
          </mesh>
        )
      })}
      
      {/* Corner brackets - HUD style */}
      {[0, 90, 180, 270].map((angle, i) => {
        const rad = (angle * Math.PI) / 180
        return (
          <group key={i} rotation={[0, 0, rad]}>
            <mesh position={[2.3, 0.3, 0]}>
              <planeGeometry args={[0.15, 0.02]} />
              <meshStandardMaterial 
                color="#00d9ff"
                emissive="#00d9ff"
                emissiveIntensity={3}
              />
            </mesh>
            <mesh position={[2.5, 0.15, 0]} rotation={[0, 0, Math.PI / 2]}>
              <planeGeometry args={[0.15, 0.02]} />
              <meshStandardMaterial 
                color="#00d9ff"
                emissive="#00d9ff"
                emissiveIntensity={3}
              />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

export default function Scene3D() {
  return (
    <div className="fixed top-0 right-0 w-full md:w-1/2 h-screen z-[5] pointer-events-none flex items-center justify-center">
      <Canvas 
        camera={{ position: [0, 0, 8], fov: 60 }}
        style={{ width: '100%', height: '100%' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={1} />
          <pointLight position={[0, 0, 8]} intensity={4} color="#00d9ff" />
          <pointLight position={[5, 5, 5]} intensity={2} color="#0099ff" />
          
          <IronManJarvis />
        </Suspense>
      </Canvas>
    </div>
  )
}
