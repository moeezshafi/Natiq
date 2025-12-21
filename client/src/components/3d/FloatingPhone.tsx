import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, Text, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { Suspense } from 'react';

function Phone() {
  const phoneRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (phoneRef.current) {
      phoneRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      phoneRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={phoneRef} scale={1.5}>
        {/* Phone body */}
        <RoundedBox args={[1.2, 2.4, 0.1]} radius={0.1} smoothness={4}>
          <meshStandardMaterial 
            color="#1a1a2e" 
            metalness={0.9} 
            roughness={0.1}
          />
        </RoundedBox>
        
        {/* Screen */}
        <RoundedBox args={[1.05, 2.2, 0.02]} radius={0.08} smoothness={4} position={[0, 0, 0.06]}>
          <meshStandardMaterial 
            color="#0a0a0f"
            emissive="#1e3a5f"
            emissiveIntensity={0.3}
          />
        </RoundedBox>
        
        {/* Screen content - AI wave visualization */}
        <group position={[0, 0.3, 0.08]}>
          {[...Array(7)].map((_, i) => (
            <mesh key={i} position={[(i - 3) * 0.12, 0, 0]}>
              <boxGeometry args={[0.06, 0.3 + Math.sin(i * 0.8) * 0.2, 0.01]} />
              <meshStandardMaterial 
                color="#3b82f6" 
                emissive="#3b82f6" 
                emissiveIntensity={2}
              />
            </mesh>
          ))}
        </group>
        
        {/* Natiq text */}
        <Text
          position={[0, -0.5, 0.08]}
          fontSize={0.12}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          font="/fonts/inter-bold.woff"
        >
          ناطق AI
        </Text>
        
        {/* Call indicator */}
        <mesh position={[0, 0.9, 0.08]}>
          <circleGeometry args={[0.08, 32]} />
          <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={2} />
        </mesh>
        
        {/* Camera notch */}
        <mesh position={[0, 1.05, 0.06]}>
          <cylinderGeometry args={[0.03, 0.03, 0.02, 16]} rotation={[Math.PI / 2, 0, 0]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
      </group>
    </Float>
  );
}

// Animated sound waves emanating from phone
function PhoneSoundWaves() {
  const wavesRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (wavesRef.current) {
      wavesRef.current.children.forEach((child, i) => {
        const mesh = child as THREE.Mesh;
        const material = mesh.material as THREE.MeshBasicMaterial;
        const scale = 1 + ((state.clock.elapsedTime * 0.5 + i * 0.3) % 2);
        mesh.scale.set(scale, scale, 1);
        material.opacity = Math.max(0, 0.5 - (scale - 1) * 0.3);
      });
    }
  });

  return (
    <group ref={wavesRef} position={[1.5, 0, 0]}>
      {[...Array(4)].map((_, i) => (
        <mesh key={i}>
          <ringGeometry args={[0.3, 0.32, 32, 1, 0, Math.PI]} />
          <meshBasicMaterial 
            color="#3b82f6" 
            transparent 
            opacity={0.5}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

export function FloatingPhoneScene() {
  return (
    <div className="w-full h-[500px]">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} />
          <pointLight position={[5, 5, 5]} intensity={1} color="#3b82f6" />
          <pointLight position={[-5, -5, 5]} intensity={0.5} color="#8b5cf6" />
          
          <Phone />
          <PhoneSoundWaves />
          
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default FloatingPhoneScene;
