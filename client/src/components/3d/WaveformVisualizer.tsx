import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Suspense } from 'react';

function AudioWaveform() {
  const meshRef = useRef<THREE.Mesh>(null);
  const barsCount = 64;
  
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions: number[] = [];
    const colors: number[] = [];
    
    for (let i = 0; i < barsCount; i++) {
      const x = (i - barsCount / 2) * 0.15;
      positions.push(x, 0, 0);
      positions.push(x, 1, 0);
      positions.push(x + 0.08, 1, 0);
      positions.push(x + 0.08, 0, 0);
      
      // Gradient colors
      const t = i / barsCount;
      const color = new THREE.Color().setHSL(0.6 - t * 0.1, 0.8, 0.5);
      for (let j = 0; j < 4; j++) {
        colors.push(color.r, color.g, color.b);
      }
    }
    
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    
    return geo;
  }, []);
  
  useFrame((state) => {
    if (meshRef.current) {
      const positions = meshRef.current.geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < barsCount; i++) {
        const baseIndex = i * 12;
        const height = 0.3 + Math.sin(state.clock.elapsedTime * 3 + i * 0.3) * 0.5 +
                       Math.sin(state.clock.elapsedTime * 5 + i * 0.5) * 0.3;
        
        // Update top vertices
        positions[baseIndex + 4] = height;
        positions[baseIndex + 7] = height;
      }
      
      meshRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <meshBasicMaterial vertexColors transparent opacity={0.9} />
    </mesh>
  );
}

function CircularWaveform() {
  const groupRef = useRef<THREE.Group>(null);
  const barsCount = 48;
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        const mesh = child as THREE.Mesh;
        const height = 0.5 + Math.sin(state.clock.elapsedTime * 4 + i * 0.2) * 0.4 +
                       Math.cos(state.clock.elapsedTime * 2 + i * 0.3) * 0.2;
        mesh.scale.y = height;
      });
      groupRef.current.rotation.z = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {[...Array(barsCount)].map((_, i) => {
        const angle = (i / barsCount) * Math.PI * 2;
        const radius = 1.5;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        
        return (
          <mesh
            key={i}
            position={[x, y, 0]}
            rotation={[0, 0, angle + Math.PI / 2]}
          >
            <boxGeometry args={[0.08, 0.5, 0.02]} />
            <meshStandardMaterial
              color={new THREE.Color().setHSL(0.55 + (i / barsCount) * 0.15, 0.8, 0.5)}
              emissive={new THREE.Color().setHSL(0.55 + (i / barsCount) * 0.15, 0.8, 0.3)}
              emissiveIntensity={1}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function PulsingCore() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
      meshRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.8, 32, 32]} />
      <meshStandardMaterial
        color="#3b82f6"
        emissive="#1d4ed8"
        emissiveIntensity={2}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}

export function WaveformVisualizerScene() {
  return (
    <div className="w-full h-[400px]">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} />
          <pointLight position={[5, 5, 5]} intensity={1} color="#3b82f6" />
          
          <CircularWaveform />
          <PulsingCore />
        </Suspense>
      </Canvas>
    </div>
  );
}

export function LinearWaveformScene() {
  return (
    <div className="w-full h-[200px]">
      <Canvas
        camera={{ position: [0, 0.5, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <AudioWaveform />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default WaveformVisualizerScene;
