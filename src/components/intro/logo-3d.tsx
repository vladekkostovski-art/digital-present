"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Environment, Lightformer, Center } from "@react-three/drei";
import { SVGLoader } from "three-stdlib";
import * as THREE from "three";

/**
 * The brand mark, extruded from /logo/logo-color.svg into a physical
 * 3D object. Proportions are preserved exactly (geometry is generated
 * from the SVG paths themselves). Reflections only — no shadows, per
 * brand direction. Swap the SVG file to swap the 3D logo.
 */

const BRAND_COLORS = ["#6366f1", "#8b5cf6"] as const;

function ExtrudedLogo({ spinSpeed = 0.35 }: { spinSpeed?: number }) {
  const group = useRef<THREE.Group>(null);
  const svg = useLoader(SVGLoader, "/logo/logo-color.svg");

  const meshes = useMemo(() => {
    const items: { geometry: THREE.ExtrudeGeometry; color: string }[] = [];
    svg.paths.forEach((path, i) => {
      const shapes = SVGLoader.createShapes(path);
      shapes.forEach((shape) => {
        const geometry = new THREE.ExtrudeGeometry(shape, {
          depth: 56,
          bevelEnabled: true,
          bevelThickness: 6,
          bevelSize: 5,
          bevelSegments: 5,
          curveSegments: 24,
        });
        items.push({
          geometry,
          color: BRAND_COLORS[i % BRAND_COLORS.length],
        });
      });
    });
    return items;
  }, [svg]);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * spinSpeed;
  });

  return (
    <group ref={group}>
      {/* SVG space is y-down and 512 units wide — normalize to ~2.4 world units, centered */}
      <Center>
        <group scale={[0.0047, -0.0047, 0.0047]}>
          {meshes.map((m, i) => (
            <mesh key={i} geometry={m.geometry}>
              <meshPhysicalMaterial
                color={m.color}
                metalness={0.35}
                roughness={0.12}
                clearcoat={1}
                clearcoatRoughness={0.08}
                envMapIntensity={1.6}
              />
            </mesh>
          ))}
        </group>
      </Center>
    </group>
  );
}

/** Studio-style reflections built from Lightformers — no external HDR assets. */
function StudioEnvironment() {
  return (
    <Environment resolution={256}>
      <Lightformer
        intensity={4}
        position={[0, 4, -6]}
        scale={[12, 4, 1]}
        color="#3b82f6"
      />
      <Lightformer
        intensity={3}
        position={[-6, 0, 2]}
        rotation-y={Math.PI / 2}
        scale={[8, 3, 1]}
        color="#8b5cf6"
      />
      <Lightformer
        intensity={2.5}
        position={[6, -1, 2]}
        rotation-y={-Math.PI / 2}
        scale={[8, 3, 1]}
        color="#ffffff"
      />
      <Lightformer
        intensity={1.5}
        position={[0, -4, 4]}
        scale={[10, 2, 1]}
        color="#ec4899"
      />
    </Environment>
  );
}

export function Logo3D({ spinSpeed }: { spinSpeed?: number }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.4} />
      <Suspense fallback={null}>
        <ExtrudedLogo spinSpeed={spinSpeed} />
        <StudioEnvironment />
      </Suspense>
    </Canvas>
  );
}
