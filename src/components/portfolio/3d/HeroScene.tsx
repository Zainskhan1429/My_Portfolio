import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Text,
  Float,
  MeshDistortMaterial,
  OrbitControls,
  Environment,
  ContactShadows,
} from "@react-three/drei";
import * as THREE from "three";

const HeroCube = () => {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    meshRef.current.rotation.x += delta * 0.2;
    meshRef.current.rotation.y += delta * 0.3;
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[3, 3, 3]} />
      <meshStandardMaterial wireframe color="#00F0FF" />

      {/* Cube Faces Text - MUDASSIR ALLADATKHAN */}
      <Text
        position={[0, 0, 1.51]}
        fontSize={0.3}
        color="#00F0FF"
        font="https://fonts.gstatic.com/s/orbitron/v25/yYqxR9S2FhNoS-N9e9D0N1TzH9i.woff"
      >
        MUDASSIR
      </Text>
      <Text
        position={[0, 0, -1.51]}
        rotation={[0, Math.PI, 0]}
        fontSize={0.3}
        color="#00F0FF"
        font="https://fonts.gstatic.com/s/orbitron/v25/yYqxR9S2FhNoS-N9e9D0N1TzH9i.woff"
      >
        ALLADATKHAN
      </Text>
      <Text
        position={[1.51, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        fontSize={0.3}
        color="#00F0FF"
        font="https://fonts.gstatic.com/s/orbitron/v25/yYqxR9S2FhNoS-N9e9D0N1TzH9i.woff"
      >
        MUDASSIR
      </Text>
      <Text
        position={[-1.51, 0, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        fontSize={0.3}
        color="#00F0FF"
        font="https://fonts.gstatic.com/s/orbitron/v25/yYqxR9S2FhNoS-N9e9D0N1TzH9i.woff"
      >
        ALLADATKHAN
      </Text>
    </mesh>
  );
};

const FloatingBadge = ({ position, color, label, icon }: any) => {
  return (
    <Float
      speed={2}
      rotationIntensity={0.5}
      floatIntensity={1}
      position={position}
    >
      <mesh>
        <octahedronGeometry args={[0.4]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={2}
          wireframe
        />
        <Text
          position={[0, -0.6, 0]}
          fontSize={0.1}
          color={color}
          font="https://fonts.gstatic.com/s/rajdhani/v15/L0x5DF02iFML4hGCyOCz.woff"
        >
          {label}
        </Text>
      </mesh>
    </Float>
  );
};

const Scene = () => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00F0FF" />
      <HeroCube />

      {/* 4 certification badges in orbit */}
      <FloatingBadge position={[4, 2, -2]} color="#00F0FF" label="AWS Cloud" />
      <FloatingBadge
        position={[-4, -2, -1]}
        color="#39FF14"
        label="Azure AI/ML"
      />
      <FloatingBadge
        position={[3, -3, 0]}
        color="#FF6B35"
        label="Google Prompt Eng"
      />
      <FloatingBadge
        position={[-3, 3, 1]}
        color="#9D4EDD"
        label="IBM Agentic AI"
      />

      <Environment preset="city" />
      <ContactShadows
        position={[0, -4.5, 0]}
        opacity={0.4}
        scale={20}
        blur={2}
        far={4.5}
      />
    </>
  );
};

export default Scene;
