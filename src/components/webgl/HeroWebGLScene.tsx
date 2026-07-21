'use client';

import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { cappedDpr } from '@/lib/webgl-capability';

type HeroSceneProps = {
  isRTL?: boolean;
};

function GoldParticles({ isRTL = false }: HeroSceneProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const pointer = useRef({ x: 0, y: 0 });

  const geometry = useMemo(() => {
    const count = 420;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const gold = new THREE.Color('#C9A84C');
    const soft = new THREE.Color('#E2C263');

    // Deterministic pseudo-random so particle layout is stable and lint-pure.
    let seed = 0x9e3779b9;
    const next = () => {
      seed = (Math.imul(seed ^ (seed >>> 15), 1 | seed) + Math.imul(seed ^ (seed >>> 7), 61 | seed)) >>> 0;
      return seed / 4294967296;
    };

    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3;
      positions[i3] = (next() - 0.5) * 18;
      positions[i3 + 1] = (next() - 0.5) * 10;
      positions[i3 + 2] = (next() - 0.5) * 8;

      const mix = next();
      const color = gold.clone().lerp(soft, mix);
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geo;
  }, []);

  useFrame((state) => {
    const points = pointsRef.current;
    if (!points) return;

    const targetX = state.pointer.x * (isRTL ? -0.35 : 0.35);
    const targetY = state.pointer.y * 0.2;
    pointer.current.x += (targetX - pointer.current.x) * 0.04;
    pointer.current.y += (targetY - pointer.current.y) * 0.04;

    points.rotation.y = state.clock.elapsedTime * 0.03 + pointer.current.x * 0.25;
    points.rotation.x = pointer.current.y * 0.18;
    points.position.x = pointer.current.x * 0.4;
    points.position.y = pointer.current.y * 0.25;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.045}
        vertexColors
        transparent
        opacity={0.55}
        depthWrite={false}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function DepthPlanes({ isRTL = false }: HeroSceneProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;
    const dir = isRTL ? -1 : 1;
    group.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.08 * dir;
    group.position.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.15 * dir;
  });

  return (
    <group ref={groupRef}>
      <mesh position={[isRTL ? 2.4 : -2.4, 0.2, -1.5]} rotation={[0.2, 0.4 * (isRTL ? -1 : 1), 0.1]}>
        <planeGeometry args={[4.5, 6.2]} />
        <meshBasicMaterial color="#C9A84C" transparent opacity={0.045} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[isRTL ? -1.8 : 1.8, -0.4, -2.4]} rotation={[-0.15, -0.35 * (isRTL ? -1 : 1), -0.08]}>
        <planeGeometry args={[3.6, 5]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.03} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function HeroScene({ isRTL = false }: HeroSceneProps) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <GoldParticles isRTL={isRTL} />
      <DepthPlanes isRTL={isRTL} />
    </>
  );
}

export default function HeroWebGLScene({ isRTL = false }: HeroSceneProps) {
  return (
    <Canvas
      className="!absolute inset-0 h-full w-full"
      dpr={cappedDpr()}
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: 'high-performance',
        failIfMajorPerformanceCaveat: true,
      }}
      camera={{ position: [0, 0, 6.5], fov: 45 }}
      style={{ pointerEvents: 'none' }}
      frameloop="always"
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        const canvas = gl.domElement;
        const handleContextLost = (event: Event) => {
          event.preventDefault();
        };
        canvas.addEventListener('webglcontextlost', handleContextLost, false);
      }}
    >
      <HeroScene isRTL={isRTL} />
    </Canvas>
  );
}
