import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Float, Line, Html } from '@react-three/drei';
import * as THREE from 'three';
import { Suspense } from 'react';

// Convert lat/lng to 3D position on sphere
function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

// MENA region cities
const menaLocations = [
  { name: 'Riyadh', lat: 24.7136, lng: 46.6753, country: 'KSA' },
  { name: 'Dubai', lat: 25.2048, lng: 55.2708, country: 'UAE' },
  { name: 'Cairo', lat: 30.0444, lng: 31.2357, country: 'Egypt' },
  { name: 'Jeddah', lat: 21.4858, lng: 39.1925, country: 'KSA' },
  { name: 'Doha', lat: 25.2854, lng: 51.5310, country: 'Qatar' },
  { name: 'Kuwait City', lat: 29.3759, lng: 47.9774, country: 'Kuwait' },
  { name: 'Manama', lat: 26.2285, lng: 50.5860, country: 'Bahrain' },
  { name: 'Muscat', lat: 23.5880, lng: 58.3829, country: 'Oman' },
  { name: 'Amman', lat: 31.9454, lng: 35.9284, country: 'Jordan' },
  { name: 'Beirut', lat: 33.8938, lng: 35.5018, country: 'Lebanon' },
];

function Globe() {
  const globeRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (globeRef.current) {
      globeRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  // Create connection lines between cities
  const connections = useMemo(() => {
    const lines: { start: THREE.Vector3; end: THREE.Vector3 }[] = [];
    const riyadh = menaLocations[0];
    const riyadhPos = latLngToVector3(riyadh.lat, riyadh.lng, 2);
    
    menaLocations.slice(1).forEach((city) => {
      const cityPos = latLngToVector3(city.lat, city.lng, 2);
      lines.push({ start: riyadhPos, end: cityPos });
    });
    
    return lines;
  }, []);

  return (
    <Float speed={1} rotationIntensity={0.1} floatIntensity={0.3}>
      <group ref={globeRef}>
        {/* Main globe */}
        <Sphere args={[2, 64, 64]}>
          <meshStandardMaterial
            color="#0a1628"
            transparent
            opacity={0.9}
            roughness={0.8}
            metalness={0.2}
          />
        </Sphere>
        
        {/* Globe wireframe */}
        <Sphere args={[2.01, 32, 32]}>
          <meshBasicMaterial
            color="#1e3a5f"
            wireframe
            transparent
            opacity={0.3}
          />
        </Sphere>
        
        {/* Atmosphere glow */}
        <Sphere args={[2.15, 32, 32]}>
          <meshBasicMaterial
            color="#3b82f6"
            transparent
            opacity={0.1}
            side={THREE.BackSide}
          />
        </Sphere>
        
        {/* City points */}
        <group ref={pointsRef}>
          {menaLocations.map((city, i) => {
            const pos = latLngToVector3(city.lat, city.lng, 2.02);
            return (
              <group key={city.name} position={pos}>
                <mesh>
                  <sphereGeometry args={[0.04, 16, 16]} />
                  <meshStandardMaterial
                    color={i === 0 ? '#22c55e' : '#3b82f6'}
                    emissive={i === 0 ? '#22c55e' : '#3b82f6'}
                    emissiveIntensity={2}
                  />
                </mesh>
                {/* Pulse effect for Riyadh */}
                {i === 0 && (
                  <mesh>
                    <ringGeometry args={[0.06, 0.08, 32]} />
                    <meshBasicMaterial color="#22c55e" transparent opacity={0.5} />
                  </mesh>
                )}
              </group>
            );
          })}
        </group>
        
        {/* Connection arcs */}
        {connections.map((conn, i) => {
          const midPoint = new THREE.Vector3()
            .addVectors(conn.start, conn.end)
            .multiplyScalar(0.5)
            .normalize()
            .multiplyScalar(2.5);
          
          const curve = new THREE.QuadraticBezierCurve3(conn.start, midPoint, conn.end);
          const points = curve.getPoints(50);
          
          return (
            <Line
              key={i}
              points={points}
              color="#3b82f6"
              lineWidth={1}
              transparent
              opacity={0.4}
            />
          );
        })}
      </group>
    </Float>
  );
}

// Orbiting data particles
function DataParticles() {
  const particlesRef = useRef<THREE.Points>(null);
  const count = 200;
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.5 + Math.random() * 0.5;
      
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, []);
  
  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#60a5fa"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export function Globe3DScene() {
  return (
    <div className="w-full h-[600px]">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.2} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#3b82f6" />
          <pointLight position={[-10, -10, -10]} intensity={0.3} color="#8b5cf6" />
          
          <Globe />
          <DataParticles />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default Globe3DScene;
