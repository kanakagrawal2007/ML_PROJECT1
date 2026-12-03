
import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, OrbitControls } from "@react-three/drei";

function Brain() {
  const brainRef = useRef();

  const { scene } = useGLTF("/brain.glb");

  useFrame((state, delta) => {
    if (brainRef.current) {
      brainRef.current.rotation.y += delta * 0.12;
    }
  });

  return (
    <primitive
      ref={brainRef}
      object={scene}
      scale={2}
      position={[0, 0, 0]}
    />
  );
}

export default function BrainModel() {
  return (
    <div style={{ width: "100%", height: "400px" }}>
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={1.5} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={2}
        />
        <Brain />
      </Canvas>
    </div>
  );
}
