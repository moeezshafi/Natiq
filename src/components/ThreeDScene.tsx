'use client'

import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere, Box, Float, Text, Cylinder, Torus } from '@react-three/drei'
import * as THREE from 'three'

// Animated floating sphere
function FloatingSphere({ position, color }: { position: [number, number, number], color: string }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.3
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.2
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.5
    }
  })

  return (
    <Float speed={1.4} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} position={position} args={[0.5, 32, 32]}>
        <meshStandardMaterial color={color} metalness={0.7} roughness={0.2} />
      </Sphere>
    </Float>
  )
}

// Animated cube
function AnimatedCube({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01
      meshRef.current.rotation.y += 0.01
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.3
    }
  })

  return (
    <Box ref={meshRef} position={position} args={[1, 1, 1]}>
      <meshStandardMaterial color="#8b5cf6" metalness={0.8} roughness={0.1} />
    </Box>
  )
}

// Phone mockup
function PhoneMockup({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.5) * 0.2
    }
  })

  return (
    <group ref={groupRef} position={position}>
      {/* Phone body */}
      <Box args={[0.3, 0.6, 0.05]}>
        <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
      </Box>
      {/* Screen */}
      <Box position={[0, 0, 0.026]} args={[0.25, 0.5, 0.01]}>
        <meshStandardMaterial color="#0f0f0f" emissive="#001122" emissiveIntensity={0.2} />
      </Box>
      {/* Home button */}
      <Cylinder position={[0, -0.25, 0.03]} args={[0.02, 0.02, 0.01]}>
        <meshStandardMaterial color="#333" />
      </Cylinder>
    </group>
  )
}

// AI Brain visualization
function AIBrain({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2
      groupRef.current.rotation.y += 0.005
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.3
    }
  })

  return (
    <group ref={groupRef} position={position}>
      {/* Main brain sphere */}
      <Sphere args={[0.4, 32, 32]}>
        <meshStandardMaterial color="#8b5cf6" metalness={0.3} roughness={0.7} />
      </Sphere>
      {/* Neural connections */}
      {Array.from({ length: 8 }, (_, i) => (
        <Torus
          key={i}
          args={[0.5, 0.02, 8, 16]}
          rotation={[Math.PI / 2, 0, (i * Math.PI) / 4]}
        >
          <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.1} />
        </Torus>
      ))}
      {/* Floating data points */}
      {Array.from({ length: 12 }, (_, i) => (
        <Sphere
          key={`point-${i}`}
          position={[
            Math.cos((i * Math.PI * 2) / 12) * 0.6,
            Math.sin((i * Math.PI * 2) / 12) * 0.6,
            Math.sin(i) * 0.3
          ]}
          args={[0.03, 8, 8]}
        >
          <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.3} />
        </Sphere>
      ))}
    </group>
  )
}

// Voice wave visualization
function VoiceWave({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 2) * 0.1
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.2) * 0.1
    }
  })

  return (
    <group ref={groupRef} position={position}>
      {Array.from({ length: 5 }, (_, i) => (
        <Cylinder
          key={i}
          position={[i * 0.15 - 0.3, 0, 0]}
          args={[0.02 + Math.sin(state.clock.elapsedTime * 3 + i) * 0.01, 0.02 + Math.sin(state.clock.elapsedTime * 3 + i) * 0.01, 0.8 + Math.sin(state.clock.elapsedTime * 2 + i) * 0.2]}
        >
          <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.2} transparent opacity={0.7} />
        </Cylinder>
      ))}
    </group>
  )
}

// Main 3D scene component
function Scene() {
  const lightRef = useRef<THREE.DirectionalLight>(null)

  useFrame((state) => {
    if (lightRef.current) {
      lightRef.current.position.x = Math.sin(state.clock.elapsedTime) * 5
      lightRef.current.position.z = Math.cos(state.clock.elapsedTime) * 5
    }
  })

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight ref={lightRef} position={[5, 5, 5]} intensity={1} castShadow />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#ff6b6b" />

      {/* 3D Objects */}
      <FloatingSphere position={[-2, 0, 0]} color="#667eea" />
      <FloatingSphere position={[2, 1, -1]} color="#764ba2" />
      <FloatingSphere position={[0, -1, 1]} color="#f093fb" />
      <AnimatedCube position={[1, -2, -2]} />

      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#f8f9fa" transparent opacity={0.3} />
      </mesh>
    </>
  )
}

// Main component
export default function ThreeDScene({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full h-96 md:h-[500px] lg:h-[600px] ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        shadows
        gl={{ antialias: true }}
      >
        <Scene />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          enableRotate={true}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  )
}
