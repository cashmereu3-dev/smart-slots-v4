import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float, MeshWobbleMaterial, Stars } from '@react-three/drei';
import * as THREE from 'three';

const Shape = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.15;
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef}>
        <octahedronGeometry args={[2, 0]} />
        <MeshDistortMaterial
          color="#00F0FF"
          speed={3}
          distort={0.4}
          radius={1}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    </Float>
  );
};

const PurpleShape = () => {
  return (
    <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5} position={[4, 2, -3]}>
      <mesh>
        <torusKnotGeometry args={[0.8, 0.2, 128, 16]} />
        <MeshWobbleMaterial
          color="#B026FF"
          speed={2}
          factor={0.4}
          metalness={0.9}
        />
      </mesh>
    </Float>
  );
};

const FloatingCores = () => {
  const count = 40;
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 40;
      const y = (Math.random() - 0.5) * 40;
      const z = (Math.random() - 0.5) * 20;
      temp.push({ x, y, z });
    }
    return temp;
  }, []);

  return (
    <>
      {particles.map((p, i) => (
        <Float key={i} speed={1} rotationIntensity={0.5} floatIntensity={0.5} position={[p.x, p.y, p.z]}>
          <mesh>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={2} />
          </mesh>
        </Float>
      ))}
    </>
  );
};

export default function ThreeScene() {
  return (
    <div className="absolute inset-0 z-0 opacity-40">
      <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
        <color attach="background" args={["#02040A"]} />
        <ambientLight intensity={0.2} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        <pointLight position={[-10, -10, -10]} color="#B026FF" intensity={0.5} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <Shape />
        <PurpleShape />
        <FloatingCores />
      </Canvas>
    </div>
  );
}
