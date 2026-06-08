"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, Line, Points, PointMaterial } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function BrainParticles() {
  const group = useRef<THREE.Group>(null);
  const points = useMemo(() => {
    const vertices: number[] = [];
    for (let i = 0; i < 310; i += 1) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 1.42 + Math.sin(theta * 3) * 0.12 + Math.cos(phi * 5) * 0.08;
      const x = radius * Math.sin(phi) * Math.cos(theta) * 1.18;
      const y = radius * Math.cos(phi) * 0.86;
      const z = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
      vertices.push(x, y, z);
    }
    return new Float32Array(vertices);
  }, []);

  const arcs = useMemo(() => {
    const paths: THREE.Vector3[][] = [];
    for (let i = 0; i < 26; i += 1) {
      const a = new THREE.Vector3(points[i * 6], points[i * 6 + 1], points[i * 6 + 2]);
      const b = new THREE.Vector3(points[i * 8 + 180], points[i * 8 + 181], points[i * 8 + 182]);
      const mid = a.clone().lerp(b, 0.5).multiplyScalar(1.16);
      paths.push([a, mid, b]);
    }
    return paths;
  }, [points]);

  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    group.current.rotation.y = clock.elapsedTime * 0.16 + pointer.x * 0.16;
    group.current.rotation.x = Math.sin(clock.elapsedTime * 0.35) * 0.08 + pointer.y * 0.1;
  });

  return (
    <group ref={group}>
      <Points positions={points} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#0284C7"
          size={0.028}
          sizeAttenuation
          depthWrite={false}
          opacity={0.92}
        />
      </Points>
      {arcs.map((path, index) => (
        <Line
          key={index}
          points={path}
          color={index % 3 === 0 ? "#059669" : "#7C3AED"}
          lineWidth={0.8}
          transparent
          opacity={0.26}
        />
      ))}
      <mesh>
        <sphereGeometry args={[1.55, 48, 48]} />
        <meshStandardMaterial
          color="#0284C7"
          emissive="#0284C7"
          emissiveIntensity={0.1}
          transparent
          opacity={0.055}
          wireframe
        />
      </mesh>
    </group>
  );
}

type ResearchBrainProps = {
  onReady?: () => void;
};

export function ResearchBrain({ onReady }: ResearchBrainProps) {
  return (
    <div className="relative h-[360px] w-full sm:h-[480px] lg:h-[620px]" aria-label="Animated AI brain visualization">
      <Canvas
        camera={{ position: [0, 0, 5.3], fov: 42 }}
        dpr={[1, 1.7]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={() => onReady?.()}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.45} />
          <pointLight position={[3, 3, 4]} color="#0284C7" intensity={25} />
          <pointLight position={[-3, -1, 3]} color="#7C3AED" intensity={18} />
          <Float speed={1.4} rotationIntensity={0.14} floatIntensity={0.42}>
            <BrainParticles />
          </Float>
          <Html position={[0, -2.1, 0]} center className="pointer-events-none select-none">
            <div className="rounded-full border border-lab-border bg-lab-surface/90 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.28em] text-lab-muted shadow-soft backdrop-blur-md">
              Neural inference core
            </div>
          </Html>
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute inset-x-12 bottom-8 h-px bg-gradient-to-r from-transparent via-lab-cyan/60 to-transparent" />
      <div className="pointer-events-none absolute inset-0 rounded-full bg-lab-cyan/[0.06] blur-[90px]" />
    </div>
  );
}
