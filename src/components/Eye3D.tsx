"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

export default function Eye3D() {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHover] = useState(false);

  useFrame((state) => {
    if (!meshRef.current) return;
    
    // Follow cursor slightly
    const targetX = (state.pointer.x * Math.PI) / 4;
    const targetY = (state.pointer.y * Math.PI) / 4;
    
    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, -targetY, 0.1);
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetX, 0.1);
    
    // Idle floating
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
  });

  return (
    <group>
      {/* Glow Layer */}
      <Sphere args={[2.2, 64, 64]} visible={true}>
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.1} wireframe />
      </Sphere>
      
      {/* Main Cornea / Retina */}
      <Sphere 
        ref={meshRef}
        args={[2, 64, 64]}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
      >
        <MeshDistortMaterial
          color={hovered ? "#00e676" : "#00d4ff"}
          attach="material"
          distort={0.3}
          speed={hovered ? 2 : 1}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.8}
        />
      </Sphere>
      
      {/* Inner Pupil (Dark) */}
      <Sphere args={[1, 32, 32]}>
        <meshStandardMaterial color="#020b14" roughness={0.1} metalness={0.9} />
      </Sphere>
      
      <ambientLight intensity={1} />
      <directionalLight position={[5, 5, 5]} intensity={2} color="#ffffff" />
      <pointLight position={[-5, -5, -5]} intensity={1} color="#00d4ff" />
    </group>
  );
}
