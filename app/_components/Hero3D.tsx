"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Html, Stars, useCursor } from "@react-three/drei";
import { useRef, useState } from "react";
import * as THREE from "three";

// 1. Define the TypeScript interfaces
interface TechNodeProps {
  position: [number, number, number];
  color: string;
  name: string;
}

// 2. Data array for our floating tech stacks
const techNodes: (TechNodeProps & { id: number })[] = [
  { id: 1, name: "React", color: "#06b6d4", position: [3.5, 1, 0] },
  { id: 2, name: "Python", color: "#3b82f6", position: [-3.5, -1, 1] },
  { id: 3, name: "Generative AI", color: "#a855f7", position: [0, 2.5, 3] },
  { id: 4, name: "Machine Learning", color: "#ec4899", position: [1, -3, -2.5] },
  { id: 5, name: "JavaScript", color: "#eab308", position: [-2, 2, -3] },
];

// 3. Component for the individual orbiting technologies
function TechNode({ position, color, name }: TechNodeProps) {
  const [hovered, setHovered] = useState(false);

  // This Drei hook automatically changes the mouse cursor to a pointer when hovered is true
  useCursor(hovered);

  return (
    <Float speed={2} rotationIntensity={2} floatIntensity={2} position={position}>
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation(); // Prevents hovering objects behind this one
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        {/* Diamond shape */}
        <octahedronGeometry args={[0.7]} />
        <meshStandardMaterial
          color={color}
          wireframe={!hovered}
          emissive={hovered ? color : "#000000"}
          emissiveIntensity={hovered ? 0.6 : 0}
        />
        
        {/* HTML Annotation that pins standard React UI to the 3D mesh */}
        <Html distanceFactor={12} position={[0, -1.2, 0]} center zIndexRange={[100, 0]}>
          <div
            className={`font-game text-xs sm:text-sm px-3 py-1.5 rounded-md border-2 border-black bg-white text-black transition-all duration-300 pointer-events-none shadow-[2px_2px_0px_#000] ${
              hovered ? "opacity-100 scale-110" : "opacity-50 scale-100"
            }`}
            style={{ whiteSpace: "nowrap" }}
          >
            {name}
          </div>
        </Html>
      </mesh>
    </Float>
  );
}

// 4. The Central Core Component
function Core() {
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_state, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.4;
      coreRef.current.rotation.x += delta * 0.2;
    }
  });

  return (
    <mesh ref={coreRef}>
      <icosahedronGeometry args={[1.5, 0]} />
      <meshStandardMaterial color="#18181b" wireframe={true} />
      {/* Inner solid gold core */}
      <mesh>
        <icosahedronGeometry args={[1.3, 0]} />
        <meshStandardMaterial color="#eab308" />
      </mesh>
    </mesh>
  );
}

// 5. The Scene Wrapper (Rotates the whole group slowly)
function Scene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y -= delta * 0.1; // Slow clockwise rotation
    }
  });

  return (
    <group ref={groupRef}>
      <Core />
      {techNodes.map((node) => (
        <TechNode key={node.id} position={node.position} color={node.color} name={node.name} />
      ))}
    </group>
  );
}

// 6. Main Exported Section
export default function TechUniverse() {
  return (
    <section className="w-full py-24 bg-zinc-950 relative overflow-hidden border-y-4 border-black">
      
      {/* Text Overlay */}
      <div className="absolute top-12 left-0 w-full z-10 text-center pointer-events-none px-4">
        <h2 className="font-game text-4xl md:text-5xl text-white mb-4">
          Explore The <span className="text-yellow-400">Tech Universe</span>
        </h2>
        <p className="text-zinc-400 font-game text-sm tracking-widest uppercase">
          Drag to rotate • Hover to inspect
        </p>
      </div>

      {/* 3D Canvas */}
      <div className="h-[600px] md:h-[800px] w-full cursor-grab active:cursor-grabbing">
        <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
          {/* Lighting setup */}
          <ambientLight intensity={0.4} />
          <directionalLight position={[10, 10, 5]} intensity={2} />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#eab308" />

          {/* Render the 3D objects */}
          <Scene />

          {/* Immersive Background */}
          <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
          
          {/* Controls */}
          <OrbitControls 
            enableZoom={false} 
            enablePan={false}
            autoRotate={false} 
          />
        </Canvas>
      </div>
    </section>
  );
}