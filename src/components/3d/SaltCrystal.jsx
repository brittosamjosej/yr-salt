import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial } from '@react-three/drei';

export function SaltCrystal(props) {
    const groupRef = useRef();

    useFrame((state, delta) => {
        groupRef.current.rotation.x += delta * 0.1;
        groupRef.current.rotation.y += delta * 0.05;
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1} floatingRange={[-0.1, 0.1]}>
            <group {...props} ref={groupRef}>
                {/* Main large crystal */}
                <mesh>
                    <octahedronGeometry args={[1.5, 0]} />
                    <CrystalMaterial />
                </mesh>

                {/* Attached smaller crystals for "raw" look */}
                <mesh position={[0.8, 0.5, 0.5]} rotation={[0.5, 0.5, 0]} scale={0.4}>
                    <octahedronGeometry args={[1, 0]} />
                    <CrystalMaterial />
                </mesh>
                <mesh position={[-0.6, -0.8, 0.2]} rotation={[0.2, -0.4, 0.4]} scale={0.3}>
                    <octahedronGeometry args={[1, 0]} />
                    <CrystalMaterial />
                </mesh>
                <mesh position={[0, -0.5, -0.8]} rotation={[-0.2, 0, -0.5]} scale={0.5}>
                    <octahedronGeometry args={[1, 0]} />
                    <CrystalMaterial />
                </mesh>
            </group>
        </Float>
    );
}

import useMobile from '../../hooks/useMobile';

const CrystalMaterial = () => {
    const isMobile = useMobile();

    if (isMobile) {
        // High-performance shiny material for mobile
        return (
            <meshStandardMaterial
                color="#f0f8ff"
                roughness={0.1}
                metalness={0.8}
                emissive="#ffffff"
                emissiveIntensity={0.2}
            />
        );
    }

    return (
        <MeshTransmissionMaterial
            backside
            samples={16}
            thickness={2}
            chromaticAberration={0.4}
            anisotropy={0.5}
            distortion={0.5}
            distortionScale={0.5}
            temporalDistortion={0.1}
            ior={1.5}
            transmission={1}
            background={'#000000'}
            color="#e6f1ff"
            roughness={0.1}
            clearcoat={1}
            clearcoatRoughness={0}
        />
    );
};
