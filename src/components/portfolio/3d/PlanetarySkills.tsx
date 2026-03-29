import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

const SkillOrb = ({ radius, speed, offset, label, color, icon }: any) => {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed + offset;
    meshRef.current.position.x = Math.cos(t) * radius;
    meshRef.current.position.z = Math.sin(t) * radius;
    meshRef.current.rotation.y += 0.01;
  });

  return (
    <group>
      {/* Orbital Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius - 0.02, radius + 0.02, 64]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>

      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <mesh ref={meshRef}>
          <sphereGeometry args={[0.3, 32, 32]} />
          <MeshDistortMaterial
            color={color}
            speed={2}
            distort={0.3}
            radius={0.3}
            emissive={color}
            emissiveIntensity={1}
          />
          <Text
            position={[0, -0.6, 0]}
            fontSize={0.15}
            color={color}
            font="https://fonts.gstatic.com/s/rajdhani/v15/L0x5DF02iFML4hGCyOCz.woff"
          >
            {label}
          </Text>
        </mesh>
      </Float>
    </group>
  );
};

const PlanetarySkills = () => {
  const skills = [
    { label: "Python", color: "#00F0FF", radius: 2.5, speed: 0.3, offset: 0 },
    {
      label: "React",
      color: "#00F0FF",
      radius: 2.5,
      speed: 0.3,
      offset: Math.PI / 3,
    },
    {
      label: "Next.js",
      color: "#00F0FF",
      radius: 2.5,
      speed: 0.3,
      offset: (Math.PI * 2) / 3,
    },
    { label: "Node.js", color: "#39FF14", radius: 4, speed: 0.2, offset: 0 },
    {
      label: "TensorFlow",
      color: "#39FF14",
      radius: 4,
      speed: 0.2,
      offset: Math.PI / 2,
    },
    {
      label: "LangChain",
      color: "#39FF14",
      radius: 4,
      speed: 0.2,
      offset: Math.PI,
    },
    { label: "MQL5", color: "#FF6B35", radius: 5.5, speed: 0.15, offset: 0 },
    {
      label: "AWS",
      color: "#FF6B35",
      radius: 5.5,
      speed: 0.15,
      offset: Math.PI,
    },
    { label: "Security", color: "#9D4EDD", radius: 7, speed: 0.1, offset: 0 },
  ];

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00F0FF" />

      {/* Center Sun - My Tech Soul */}
      <mesh>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#00F0FF" wireframe />
      </mesh>

      {skills.map((skill, idx) => (
        <SkillOrb key={idx} {...skill} />
      ))}
    </>
  );
};

export default PlanetarySkills;
