"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** Height of the ridge at x: a few overlapping peaks, like the Dhauladhar skyline. */
function ridge(x: number) {
  return (
    1.15 * Math.exp(-((x - 0.6) ** 2) / 1.1) +
    0.8 * Math.exp(-((x + 1.9) ** 2) / 0.7) +
    0.65 * Math.exp(-((x - 2.7) ** 2) / 0.5) +
    0.25 * Math.sin(x * 2.3) * 0.5
  );
}

/** Deterministic pseudo-random, so server and client agree and the shape never jumps. */
function rand(i: number) {
  const s = Math.sin(i * 127.1) * 43758.5453;
  return s - Math.floor(s);
}

function buildNetwork() {
  const nodes: THREE.Vector3[] = [];
  // Nodes along the ridge line
  for (let i = 0; i <= 34; i++) {
    const x = -4.2 + (i / 34) * 8.4;
    nodes.push(new THREE.Vector3(x, ridge(x) - 0.4, (rand(i) - 0.5) * 0.6));
  }
  // Nodes scattered on the mountain face below the ridge
  for (let i = 0; i < 70; i++) {
    const x = -4.2 + rand(i + 100) * 8.4;
    const top = ridge(x) - 0.4;
    const y = top - 0.25 - rand(i + 200) * (top + 1.6);
    nodes.push(new THREE.Vector3(x, y, (rand(i + 300) - 0.5) * 1.6));
  }

  const seg: number[] = [];
  for (let a = 0; a < nodes.length; a++) {
    for (let b = a + 1; b < nodes.length; b++) {
      const d = nodes[a].distanceTo(nodes[b]);
      if (d < 0.62) seg.push(nodes[a].x, nodes[a].y, nodes[a].z, nodes[b].x, nodes[b].y, nodes[b].z);
    }
  }

  // Red nodes: the highest points of the ridge
  const peaks = nodes
    .slice(0, 35)
    .map((v, i) => ({ v, i }))
    .filter(({ i }, k, arr) => i > 0 && i < 34 && arr[k].v.y > nodes[i - 1].y && arr[k].v.y > nodes[i + 1].y)
    .map(({ v }) => v);

  return {
    points: new Float32Array(nodes.flatMap((v) => [v.x, v.y, v.z])),
    lines: new Float32Array(seg),
    peaks,
  };
}

function Network({ pointer, reduce }: { pointer: React.RefObject<{ x: number; y: number }>; reduce: boolean }) {
  const group = useRef<THREE.Group>(null);
  const peakMats = useRef<THREE.MeshBasicMaterial[]>([]);
  const { points, lines, peaks } = useMemo(() => buildNetwork(), []);

  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const p = pointer.current ?? { x: 0, y: 0 };
    const targetY = reduce ? 0 : p.x * 0.35 + Math.sin(t * 0.15) * 0.08;
    const targetX = reduce ? 0 : -p.y * 0.18;
    g.rotation.y += (targetY - g.rotation.y) * 0.05;
    g.rotation.x += (targetX - g.rotation.x) * 0.05;
    if (!reduce) {
      peakMats.current.forEach((m, i) => {
        m.opacity = 0.55 + 0.45 * Math.sin(t * 1.6 + i * 1.3);
      });
    }
  });

  return (
    <group ref={group} position={[0.4, -0.2, 0]}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#f5f5f4" transparent opacity={0.22} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[points, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#f5f5f4" size={0.045} sizeAttenuation transparent opacity={0.85} />
      </points>
      {peaks.map((v, i) => (
        <mesh key={i} position={v}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial
            ref={(m) => {
              if (m) peakMats.current[i] = m;
            }}
            color="#ff2e2e"
            transparent
          />
        </mesh>
      ))}
    </group>
  );
}

export default function RidgeScene() {
  const pointer = useRef({ x: 0, y: 0 });
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0.3, 6.2], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      frameloop={reduce ? "demand" : "always"}
      aria-hidden="true"
    >
      <fog attach="fog" args={["#0a0a0b", 5.5, 9.5]} />
      <Network pointer={pointer} reduce={reduce} />
    </Canvas>
  );
}
