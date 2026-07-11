"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/**
 * The hero atmosphere: two floating glass objects with real transmission
 * and ~40 GPU-instanced particles drifting upward. Deliberately capped —
 * atmosphere, not spectacle. The soft gradient waves are DOM auras
 * (cheaper than shaders) rendered by the Hero component itself.
 */

function GlassShape({
  position,
  geometry,
  speed,
}: {
  position: [number, number, number];
  geometry: "torus" | "icosahedron";
  speed: number;
}) {
  return (
    <Float speed={speed} rotationIntensity={0.6} floatIntensity={1.4}>
      <mesh position={position}>
        {geometry === "torus" ? (
          <torusGeometry args={[0.85, 0.3, 48, 96]} />
        ) : (
          <icosahedronGeometry args={[0.9, 1]} />
        )}
        <meshPhysicalMaterial
          transmission={0.92}
          thickness={1.4}
          roughness={0.08}
          ior={1.4}
          clearcoat={1}
          color="#a5b4fc"
          attenuationColor="#6366f1"
          attenuationDistance={2.5}
        />
      </mesh>
    </Float>
  );
}

const PARTICLE_COUNT = 40;

function Particles() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(
    () =>
      Array.from({ length: PARTICLE_COUNT }, () => ({
        x: (Math.random() - 0.5) * 14,
        y: (Math.random() - 0.5) * 8,
        z: -2 - Math.random() * 4,
        speed: 0.1 + Math.random() * 0.25,
        scale: 0.015 + Math.random() * 0.03,
      })),
    [],
  );

  useFrame((state) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime;
    seeds.forEach((s, i) => {
      const y = ((s.y + t * s.speed + 4) % 8) - 4;
      dummy.position.set(s.x + Math.sin(t * 0.3 + i) * 0.3, y, s.z);
      dummy.scale.setScalar(s.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, PARTICLE_COUNT]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#93c5fd" transparent opacity={0.5} />
    </instancedMesh>
  );
}

export function HeroBackground() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.5} />
      <GlassShape position={[-3.6, 1.2, -1]} geometry="torus" speed={1.1} />
      <GlassShape
        position={[3.8, -1.4, -1.5]}
        geometry="icosahedron"
        speed={0.8}
      />
      <Particles />
      <Environment resolution={128}>
        <Lightformer
          intensity={3}
          position={[0, 3, -5]}
          scale={[10, 3, 1]}
          color="#3b82f6"
        />
        <Lightformer
          intensity={2}
          position={[-5, -2, 2]}
          scale={[6, 2, 1]}
          color="#8b5cf6"
        />
      </Environment>
    </Canvas>
  );
}

export default HeroBackground;
