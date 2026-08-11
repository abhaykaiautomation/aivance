"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const count = 2200;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const radius = 2.2 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi);
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geometry;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.08;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.12;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.01}
        color="#6ee7b7"
        sizeAttenuation
        transparent
        opacity={0.9}
        depthWrite={false}
      />
    </points>
  );
}

function Mesh({ pointer }: { pointer: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null);

  const geometry = useMemo(() => new THREE.TorusKnotGeometry(1.0, 0.28, 220, 24), []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.28 + (pointer.x - 0.5) * 0.35;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.18 + (pointer.y - 0.5) * 0.2;
    }
    if (materialRef.current) {
      materialRef.current.clearcoat = 0.95;
      materialRef.current.roughness = 0.14;
      materialRef.current.iridescence = 0.5;
      materialRef.current.iridescenceIOR = 1.15;
      materialRef.current.color.setHSL(0.38 + Math.sin(state.clock.elapsedTime * 0.2) * 0.02, 0.65, 0.56);
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.15} rotationIntensity={0.35} floatIntensity={0.7}>
        <mesh castShadow receiveShadow geometry={geometry}>
          <meshPhysicalMaterial
            ref={materialRef}
            transparent
            transmission={0.18}
            thickness={0.8}
            attenuationColor="#6ee7b7"
            attenuationDistance={1.2}
            metalness={0.04}
            roughness={0.14}
            clearcoat={0.95}
            color="#4ade80"
          />
        </mesh>
      </Float>
      <mesh rotation={[Math.PI / 2, 0, 0]} scale={4.8}>
        <torusGeometry args={[1.08, 0.012, 16, 220]} />
        <meshBasicMaterial color="#f8fafc" transparent opacity={0.22} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]} scale={3.9}>
        <torusGeometry args={[1.0, 0.01, 16, 180]} />
        <meshBasicMaterial color="#6ee7b7" transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

function OrbitingRings({ pointer }: { pointer: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.18 + (pointer.x - 0.5) * 0.22;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.12 + (pointer.y - 0.5) * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.62, 0.0035, 18, 220]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.28} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[1.34, 0.004, 18, 220]} />
        <meshBasicMaterial color="#34d399" transparent opacity={0.37} />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[0, 0.6, 0.5]}>
        <torusGeometry args={[1.98, 0.0018, 18, 160]} />
        <meshBasicMaterial color="#f8fafc" transparent opacity={0.16} />
      </mesh>
    </group>
  );
}

function FloatingOrbs({ pointer }: { pointer: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = -state.clock.elapsedTime * 0.22 + (pointer.x - 0.5) * 0.16;
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.35) * 0.16 + (pointer.y - 0.5) * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[1.8, 0.8, -0.4]} scale={0.55}>
        <icosahedronGeometry args={[0.95, 1]} />
        <meshPhysicalMaterial
          color="#4ade80"
          emissive="#0f172a"
          emissiveIntensity={0.5}
          roughness={0.15}
          metalness={0.25}
          clearcoat={0.7}
          transparent
          opacity={0.84}
        />
      </mesh>
      <mesh position={[-1.7, -0.9, 0.6]} scale={0.38}>
        <octahedronGeometry args={[0.95, 0]} />
        <meshPhysicalMaterial
          color="#f8fafc"
          emissive="#34d399"
          emissiveIntensity={0.35}
          roughness={0.12}
          metalness={0.15}
          transparent
          opacity={0.75}
        />
      </mesh>
    </group>
  );
}

export default function HeroScene({ pointer = { x: 0.5, y: 0.5 } }: { pointer?: { x: number; y: number } }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.8], fov: 38 }}
      dpr={[1, 2]}
      frameloop="always"
      className="h-full w-full"
    >
      <color attach="background" args={["#05070b"]} />
      <fog attach="fog" args={["#05070b", 4, 10]} />
      <ambientLight intensity={0.75} />
      <directionalLight position={[3, 3, 4]} intensity={1.35} color="#f0fdf4" />
      <pointLight position={[-2, 2, 2]} intensity={1.35} color="#34d399" />
      <pointLight position={[2, -1.2, 1.8]} intensity={0.8} color="#60a5fa" />
      <ParticleField />
      <Mesh pointer={pointer} />
      <OrbitingRings pointer={pointer} />
      <FloatingOrbs pointer={pointer} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
    </Canvas>
  );
}
