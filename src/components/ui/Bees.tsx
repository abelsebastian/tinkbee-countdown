import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { useTexture } from '@react-three/drei';

interface BeeProps {
  position: [number, number, number];
  speed: number;
}

function Bee({ position, speed }: BeeProps) {
  const meshRef = useRef<THREE.Group>(null);

  // Load the GLB model
  const { scene } = useGLTF('/bee/source/bee.glb');

  // Load textures from bee folder
  const textureMap = useTexture('/bee/textures/gltf_embedded_0.png');
  const normalMap = useTexture('/bee/textures/gltf_embedded_2.png');

  // Apply textures to all meshes
  useEffect(() => {
    scene.traverse((child: any) => {
      if (child.isMesh) {
        child.material = new THREE.MeshStandardMaterial({ 
          map: textureMap,
          normalMap: normalMap,
          color: 0xffffff
        });
      }
    });
  }, [scene, textureMap, normalMap]);

  useFrame((state) => {
    if (meshRef.current) {
      // 3D circular flying motion around the text with depth effect
      const time = state.clock.elapsedTime * speed;
      
      // Create circular motion in 3D space with more depth
      const radius = 1.2;
      const height = Math.sin(time * 2) * 0.6;
      const depth = Math.sin(time) * 1.2; // Z-axis movement for back/front
      
      meshRef.current.position.x = position[0] + Math.cos(time) * radius;
      meshRef.current.position.y = position[1] + height;
      meshRef.current.position.z = position[2] + depth;
      
      // Scale based on depth - smaller when far back, larger when front
      const scale = 0.08 + (depth + 1.2) * 0.02; // Scale between 0.056 and 0.104
      meshRef.current.scale.set(scale, scale, scale);
      
      // Make bee face the direction of movement with ultra-realistic turning
      const nextX = Math.cos(time + 0.05) * radius; // Look ahead less
      const currentX = Math.cos(time) * radius;
      const direction = nextX > currentX ? 1 : -1;
      
      // Ultra smooth rotation - bees turn their bodies gradually
      const targetRotation = direction > 0 ? 0 : Math.PI;
      const rotationDiff = targetRotation - meshRef.current.rotation.y;
      
      // Handle wrap-around for smooth rotation
      let adjustedDiff = rotationDiff;
      if (Math.abs(rotationDiff) > Math.PI) {
        adjustedDiff = rotationDiff > 0 ? rotationDiff - 2 * Math.PI : rotationDiff + 2 * Math.PI;
      }
      
      meshRef.current.rotation.y += adjustedDiff * 0.01; // Extremely slow turning
      
      // Realistic banking - bees bank into turns gradually
      const bankingAngle = Math.sin(time * 1.5) * 0.03 + adjustedDiff * 0.05;
      meshRef.current.rotation.z += (bankingAngle - meshRef.current.rotation.z) * 0.1;
      
      // Try to animate skeleton bones
      scene.traverse((child: any) => {
        if (child.isBone && child.name) {
          // Animate bones that might be wings with 30 degree movement
          if (child.name.toLowerCase().includes('wing') || 
              child.name.toLowerCase().includes('fin') ||
              child.name.toLowerCase().includes('arm')) {
            child.rotation.x = Math.sin(time * 80) * 0.5; // ~30 degrees (0.5 radians)
          }
        }
      });
    }
  });

  return (
    <group ref={meshRef} position={position}>
      <primitive object={scene} />
    </group>
  );
}

export function Bees() {
  // Create multiple bees with different positions and speeds
  const bees = [
    { position: [-3, 2, -1] as [number, number, number], speed: 1 },
    { position: [3, 1, -1.5] as [number, number, number], speed: 1.2 },
    { position: [-1.5, -1, 0] as [number, number, number], speed: 0.8 },
    { position: [1.5, 0.5, -2] as [number, number, number], speed: 1.5 },
    { position: [0, 3, -1.5] as [number, number, number], speed: 0.9 },
  ];

  return (
    <>
      {bees.map((bee, index) => (
        <Bee key={index} position={bee.position} speed={bee.speed} />
      ))}
    </>
  );
}

// Preload the GLTF model
useGLTF.preload('/bee.glb');
