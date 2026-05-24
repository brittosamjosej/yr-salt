import { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import useMobile from '../../hooks/useMobile';

function SaltMound({ position, scale = 1 }) {
    return (
        <group position={position} scale={scale}>
            {/* The Salt Pile - Glowing Pearlescent under twilight lights */}
            <mesh castShadow receiveShadow position={[0, 0.6, 0]}>
                <coneGeometry args={[1.2, 1.2, 64]} />
                <meshStandardMaterial
                    color="#ffffff"
                    roughness={0.1} 
                    metalness={0.2}
                    emissive="var(--color-accent)"
                    emissiveIntensity={0.25}
                />
            </mesh>
            {/* Base Spread / skirt */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
                <circleGeometry args={[1.5, 64]} />
                <meshStandardMaterial color="#333336" roughness={0.9} />
            </mesh>
        </group>
    );
}

function BrinePool({ position, size = [5, 8] }) {
    return (
        <group position={position}>
            {/* Water Surface - Reflective deep twilight brine */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.1, 0]}>
                <planeGeometry args={size} />
                <meshStandardMaterial
                    color="#004e7c" 
                    roughness={0.05}
                    metalness={0.8}
                    transparent
                    opacity={0.7}
                />
            </mesh>

            {/* Earth Bunds (Space charcoal borders to match dark aesthetic) */}
            <mesh position={[0, 0.15, -size[1] / 2]} castShadow receiveShadow>
                <boxGeometry args={[size[0] + 0.4, 0.3, 0.4]} />
                <meshStandardMaterial color="#222225" roughness={0.9} />
            </mesh>
            <mesh position={[0, 0.15, size[1] / 2]} castShadow receiveShadow>
                <boxGeometry args={[size[0] + 0.4, 0.3, 0.4]} />
                <meshStandardMaterial color="#222225" roughness={0.9} />
            </mesh>
            <mesh position={[-size[0] / 2, 0.15, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.4, 0.3, size[1]]} />
                <meshStandardMaterial color="#222225" roughness={0.9} />
            </mesh>
            <mesh position={[size[0] / 2, 0.15, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.4, 0.3, size[1]]} />
                <meshStandardMaterial color="#222225" roughness={0.9} />
            </mesh>
        </group>
    );
}

export const SaltPanScene = () => {
    const isMobile = useMobile();
    return (
        <div style={{
            height: '600px',
            width: '100%',
            position: 'relative',
            background: 'radial-gradient(circle at center, #0c0f14 0%, #000000 100%)'
        }}>
            <Canvas shadows camera={{ position: [12, 8, 12], fov: 40 }}>
                {/* Midnight Twilight Fog */}
                <fog attach="fog" args={['#000000', 10, 45]} />

                {/* Twilight Ambient and Golden Rays */}
                <ambientLight intensity={0.2} />
                <directionalLight
                    position={[20, 30, 10]}
                    intensity={1.5}
                    color="#bf9456" // Golden twilight ray
                    castShadow
                    shadow-bias={-0.0001}
                />
                <pointLight position={[-15, 5, -15]} intensity={0.5} color="#005588" />

                {/* Ground Terrain - Dark Charcoal Silt */}
                <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
                    <planeGeometry args={[100, 100]} />
                    <meshStandardMaterial color="#141416" roughness={0.95} />
                </mesh>

                {/* Salt Mounds */}
                <SaltMound position={[2, 0, 2]} scale={1.8} />
                <SaltMound position={[-3, 0, 4]} scale={1.5} />
                <SaltMound position={[-1, 0, -3]} scale={1.2} />

                {/* Brine Pools */}
                <BrinePool position={[8, 0, -2]} size={[4, 6]} />
                <BrinePool position={[-8, 0, -2]} size={[4, 6]} />
                <BrinePool position={[0, 0, -8]} size={[6, 4]} />

                {!isMobile && (
                    <ContactShadows resolution={512} scale={50} blur={2} opacity={0.4} far={10} color="#000000" />
                )}

                <Environment preset="night" />
                <OrbitControls
                    enableZoom={false}
                    maxPolarAngle={Math.PI / 2.1}
                    autoRotate
                    autoRotateSpeed={0.3}
                />
            </Canvas>

            {/* Apple-style Frosted Glass Telemetry HUD Card */}
            <div style={{
                position: 'absolute',
                bottom: '24px',
                left: '24px',
                background: 'rgba(29, 29, 31, 0.72)',
                backdropFilter: 'saturate(180%) blur(20px)',
                WebkitBackdropFilter: 'saturate(180%) blur(20px)',
                padding: '24px',
                borderRadius: '24px',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                boxShadow: '0 15px 35px rgba(0,0,0,0.5)',
                maxWidth: '280px',
                zIndex: 10
            }}>
                <h3 style={{ margin: '0 0 6px', color: '#ffffff', fontSize: '15px', fontFamily: 'var(--font-heading)', fontWeight: '600', letterSpacing: '-0.015em' }}>
                    Digital Twin: Field 4
                </h3>
                <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '12px' }}>
                    <span>🌙 28°C</span>
                    <span>💧 24° Be</span>
                    <span>💨 8 km/h</span>
                </div>
                <div style={{
                    fontSize: '11px',
                    color: '#2ecc71',
                    fontWeight: '700',
                    letterSpacing: '0.05em',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                }}>
                    <span style={{
                        display: 'block',
                        width: '8px',
                        height: '8px',
                        background: '#2ecc71',
                        borderRadius: '50%',
                        boxShadow: '0 0 8px #2ecc71'
                    }} />
                    LIVE HARVESTING ACTIVATED
                </div>
            </div>
        </div>
    );
};
