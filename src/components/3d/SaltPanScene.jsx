import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sky, Environment, BakeShadows, SoftShadows, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function SaltMound({ position, scale = 1 }) {
    return (
        <group position={position} scale={scale}>
            {/* The Salt Pile */}
            <mesh castShadow receiveShadow position={[0, 0.6, 0]}>
                <coneGeometry args={[1.2, 1.2, 64]} />
                <meshStandardMaterial
                    color="#ffffff"
                    roughness={0.2} // Sparkling
                    metalness={0.1}
                    emissive="#ffffff"
                    emissiveIntensity={0.1}
                />
            </mesh>
            {/* Base Spread / skirt */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
                <circleGeometry args={[1.5, 64]} />
                <meshStandardMaterial color="#eeeeee" roughness={0.9} />
            </mesh>
        </group>
    );
}

function BrinePool({ position, size = [5, 8] }) {
    return (
        <group position={position}>
            {/* Water Surface */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.1, 0]}>
                <planeGeometry args={size} />
                <meshStandardMaterial
                    color="#aaeeff" // Light azure for brine
                    roughness={0.0}
                    metalness={0.1}
                    transparent
                    opacity={0.8}
                />
            </mesh>

            {/* Earth Bunds (Borders) */}
            <mesh position={[0, 0.15, -size[1] / 2]} castShadow receiveShadow>
                <boxGeometry args={[size[0] + 0.4, 0.3, 0.4]} />
                <meshStandardMaterial color="#8B4513" roughness={1} />
            </mesh>
            <mesh position={[0, 0.15, size[1] / 2]} castShadow receiveShadow>
                <boxGeometry args={[size[0] + 0.4, 0.3, 0.4]} />
                <meshStandardMaterial color="#8B4513" roughness={1} />
            </mesh>
            <mesh position={[-size[0] / 2, 0.15, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.4, 0.3, size[1]]} />
                <meshStandardMaterial color="#8B4513" roughness={1} />
            </mesh>
            <mesh position={[size[0] / 2, 0.15, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.4, 0.3, size[1]]} />
                <meshStandardMaterial color="#8B4513" roughness={1} />
            </mesh>
        </group>
    );
}

import useMobile from '../../hooks/useMobile';

export const SaltPanScene = () => {
    const isMobile = useMobile();
    return (
        <div style={{ height: '600px', width: '100%', position: 'relative', background: 'radial-gradient(circle at top, #87CEEB 0%, #E0F7FA 100%)' }}>
            <Canvas shadows camera={{ position: [12, 8, 12], fov: 40 }}>
                <fog attach="fog" args={['#E0F7FA', 15, 50]} />

                {/* Sun Lighting */}
                <ambientLight intensity={0.4} />
                <directionalLight
                    position={[20, 30, 10]}
                    intensity={2}
                    castShadow
                    shadow-bias={-0.0001}
                />

                {/* Ground Terrain */}
                <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
                    <planeGeometry args={[100, 100]} />
                    <meshStandardMaterial color="#C2B280" roughness={1} /> {/* Sand color */}
                </mesh>

                {/* Salt Mounds (Heaps) - Strategic placement */}
                <SaltMound position={[2, 0, 2]} scale={1.8} />
                <SaltMound position={[-3, 0, 4]} scale={1.5} />
                <SaltMound position={[-1, 0, -3]} scale={1.2} />

                {/* Brine Pools (Rectangular Ponds) */}
                <BrinePool position={[8, 0, -2]} size={[4, 6]} />
                <BrinePool position={[-8, 0, -2]} size={[4, 6]} />
                <BrinePool position={[0, 0, -8]} size={[6, 4]} />

                {!isMobile && (
                    <ContactShadows resolution={512} scale={50} blur={2} opacity={0.5} far={10} color="#000000" />
                )}

                <Environment preset="park" /> {/* Natural outdoor lighting */}
                <OrbitControls
                    enableZoom={false}
                    maxPolarAngle={Math.PI / 2.1}
                    autoRotate
                    autoRotateSpeed={0.3}
                />
            </Canvas>

            {/* HUD Label */}
            <div style={{
                position: 'absolute',
                bottom: '20px',
                left: '20px',
                background: 'rgba(255,255,255,0.95)',
                padding: '1.2rem',
                borderRadius: '12px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                borderLeft: '4px solid var(--color-primary)',
                maxWidth: '300px'
            }}>
                <h3 style={{ margin: '0 0 5px', color: '#1a1a1a', fontSize: '1.2rem', fontFamily: 'Montserrat' }}>Digital Twin: Field 4</h3>
                <div style={{ display: 'flex', gap: '10px', fontSize: '0.8rem', color: '#666' }}>
                    <span>☀️ 32°C</span>
                    <span>💧 24° Be</span>
                    <span>💨 12 km/h</span>
                </div>
                <div style={{ marginTop: '10px', fontSize: '0.75rem', color: '#2ecc71', fontWeight: 'bold' }}>
                    ● LIVE HARVESTING
                </div>
            </div>
        </div>
    );
};
