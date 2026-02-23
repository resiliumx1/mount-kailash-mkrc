/**
 * Hero 3D Background — rotating black rounded cube with sphere cutout + white glowing inner sphere.
 * Use as full-bleed background; content sits on top with relative z-10.
 */

"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Geometry, Base, Subtraction } from "@react-three/csg";
import {
  Bloom,
  N8AO,
  SMAA,
  EffectComposer,
} from "@react-three/postprocessing";
import { Mesh } from "three";
import { KernelSize } from "postprocessing";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

function Shape() {
  const meshRef = useRef<Mesh>(null);
  const innerSphereRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5;
      meshRef.current.rotation.y += delta * 0.3;
      meshRef.current.rotation.z += delta * 0.2;
    }
    if (innerSphereRef.current) {
      innerSphereRef.current.rotation.x += delta * 0.3;
      innerSphereRef.current.rotation.y += delta * 0.5;
      innerSphereRef.current.rotation.z += delta * 0.1;
    }
  });

  return (
    <>
      <mesh ref={meshRef}>
        <meshPhysicalMaterial
          roughness={0}
          metalness={0.95}
          clearcoat={1}
          clearcoatRoughness={0.1}
          color="#000000"
        />
        <Geometry>
          <Base>
            <primitive
              object={new RoundedBoxGeometry(2, 2, 2, 7, 0.2)}
            />
          </Base>
          <Subtraction>
            <sphereGeometry args={[1.25, 64, 64]} />
          </Subtraction>
        </Geometry>
      </mesh>
      <mesh ref={innerSphereRef}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshPhysicalMaterial
          color="#ffffff"
          emissive="white"
          emissiveIntensity={1}
        />
      </mesh>
    </>
  );
}

function Environment() {
  return (
    <>
      <directionalLight
        position={[-5, 5, -5]}
        intensity={0.2}
        color="#e6f3ff"
      />
      <directionalLight
        position={[0, -5, 10]}
        intensity={0.4}
        color="#fff5e6"
      />
      <ambientLight intensity={0.8} color="#404040" />
      <pointLight
        position={[8, 3, 8]}
        intensity={0.2}
        color="#ffeecc"
        distance={20}
      />
      <pointLight
        position={[-8, 3, -8]}
        intensity={0.2}
        color="#ccf0ff"
        distance={20}
      />
      <directionalLight
        position={[0, -10, 0]}
        intensity={0.2}
        color="#f0f0f0"
      />
    </>
  );
}

export function Hero3DBackground({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      className={className}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", minHeight: "100vh" }}
    >
      <Canvas
        style={{ width: "100%", height: "100%", display: "block" }}
        camera={{ position: [5, 5, 5], fov: 50 }}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]}
      >
        <color attach="background" args={["#0A0A0D"]} />
        <Suspense fallback={null}>
          <Environment />
          <Shape />
          <EffectComposer multisampling={0}>
            <N8AO
              halfRes
              color="black"
              aoRadius={2}
              intensity={1}
              aoSamples={6}
              denoiseSamples={4}
            />
            <Bloom
              kernelSize={3}
              luminanceThreshold={0}
              luminanceSmoothing={0.4}
              intensity={0.6}
            />
            <Bloom
              kernelSize={KernelSize.HUGE}
              luminanceThreshold={0}
              luminanceSmoothing={0}
              intensity={0.5}
            />
            <SMAA />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
