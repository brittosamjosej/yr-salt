import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, useTexture, OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';

export function SaltBag({ position = [0, 0, 0], scale = 1, texturePath, rotation = [0, 0, 0], ratio = [1, 1.5] }) {
    const meshRef = useRef();
    const texture = useTexture(texturePath);

    // Enhance texture
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 16;
    // texture.minFilter = THREE.LinearFilter; // Smoother scaling

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        meshRef.current.rotation.y = rotation[1] + Math.sin(t * 0.5) * 0.05;
    });

    return (
        <group position={position} scale={scale}>
            <mesh ref={meshRef} rotation={rotation} castShadow>
                {/* 
            Simpler, cleaner geometry: A curved plane.
            Radius: 2, Height: matches image roughly, Open ended.
            This avoids the "box" look and prevents weird backing artifacts.
        */}
                <cylinderGeometry args={[2, 2, ratio[1] * 2, 64, 1, true, -0.4, 0.8]} />
                <meshStandardMaterial
                    map={texture}
                    side={THREE.DoubleSide}
                    transparent={true}
                    alphaTest={0.1} // Helps with cutout edges if present
                    roughness={0.3}
                    metalness={0.0}
                    envMapIntensity={1}
                />
            </mesh>
        </group>
    );
}

export const SaltBagGallery = () => {
    // Determine ratios based on image types roughly (standard bag vs wide pack)
    return (
        <div style={{ height: '500px', width: '100%', borderRadius: '20px', overflow: 'hidden', background: 'radial-gradient(circle at center, #1a2a3a 0%, #0a111a 100%)' }}>
            <Canvas camera={{ position: [0, 0, 6], fov: 40 }} shadows>
                <ambientLight intensity={0.6} />
                <spotLight position={[5, 10, 5]} angle={0.2} penumbra={1} intensity={2} castShadow />
                <pointLight position={[-5, 0, 5]} intensity={0.5} color="#aaddff" />

                {/* Left Bag: Yellow (Standard) */}
                <SaltBag
                    position={[-1.6, -0.2, 0]}
                    scale={1}
                    texturePath="/textures/bag_yellow.png"
                    rotation={[0, 0.2, 0]}
                    ratio={[1, 1.4]} // Aspect ratio width:height
                />

                {/* Center Bag: Crystal (Hero) */}
                <SaltBag
                    position={[0, -0.2, 0.5]}
                    scale={1.1}
                    texturePath="/textures/bag_crystal.png"
                    rotation={[0, 0, 0]}
                    ratio={[1, 1.4]}
                />

                {/* Right Bag: Powder (Wide bunch) */}
                <SaltBag
                    position={[1.6, -0.2, 0]}
                    scale={1}
                    texturePath="/textures/bag_powder.png"
                    rotation={[0, -0.2, 0]}
                    ratio={[1.2, 1.2]} // Wider
                />

                <ContactShadows position={[0, -1.8, 0]} opacity={0.6} scale={15} blur={2.5} far={4} color="#000" />
                <Environment preset="night" />
                <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 3} />
            </Canvas>
        </div>
    );
};
