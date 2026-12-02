"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useEffect, useRef } from "react";
import type { Group } from "three";
function Model({ host }: { host: HTMLElement }) {
  const ref = useRef<Group>(null);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    const draw = () => invalidate();
    host.addEventListener("draw", draw);
    return () => host.removeEventListener("draw", draw);
  }, [host, invalidate]);
  useFrame(({ camera }) => {
    const p = Number(host.dataset.progress || 0);
    if (!ref.current) return;
    ref.current.rotation.set(0.15, p * 2.8 + 0.65, -0.08);
    ref.current.children.forEach((g, i) => {
      g.position.y = (2 - i) * (0.4 + Math.sin(p * Math.PI) * 0.67);
      g.rotation.y = Math.sin(p * Math.PI + i * 0.3) * 0.22;
    });
    camera.position.set(p * 0.8, 3 + p, 6 - p);
    camera.lookAt(0, 0, 0);
  });
  return (
    <group ref={ref}>
      {[0, 1, 2, 3, 4].map((i) => (
        <group key={i}>
          <RoundedBox
            args={[2.65, i === 2 ? 0.4 : 0.14, 2.65]}
            radius={0.07}
            smoothness={2}
          >
            <meshStandardMaterial
              color={i === 1 ? "#c6fe46" : i === 0 ? "#939994" : "#434843"}
              metalness={0.65}
              roughness={0.28}
            />
          </RoundedBox>
          {i === 0 ? (
            <mesh position-y={0.1}>
              <cylinderGeometry args={[0.96, 0.96, 0.1, 64]} />
              <meshStandardMaterial
                color="#383c38"
                metalness={0.8}
                roughness={0.36}
              />
            </mesh>
          ) : null}
          {i === 2 &&
            Array.from({ length: 16 }, (_, k) => (
              <mesh key={k} position={[(k - 7.5) * 0.15, 0.19, 0]}>
                <boxGeometry args={[0.055, 0.3, 2.5]} />
                <meshStandardMaterial color="#929692" metalness={0.65} />
              </mesh>
            ))}
        </group>
      ))}
    </group>
  );
}
export default function Core({ host }: { host: HTMLElement }) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.4]}
      camera={{ position: [0, 3, 6], fov: 41 }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={1.4} />
      <directionalLight position={[-4, 5, 4]} intensity={4} />
      <directionalLight position={[4, 2, -4]} intensity={6} />
      <Model host={host} />
    </Canvas>
  );
}
