import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Sphere, Line } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

const locations = [
    { name: 'Tuticorin (HQ)', lat: 8.7642, lon: 78.1348, isHQ: true },
    { name: 'UAE', lat: 23.4241, lon: 53.8478 },
    { name: 'Singapore', lat: 1.3521, lon: 103.8198 },
    { name: 'USA', lat: 37.0902, lon: -95.7129 },
    { name: 'UK', lat: 55.3781, lon: -3.4360 },
    { name: 'Australia', lat: -25.2744, lon: 133.7751 },
    { name: 'Malaysia', lat: 4.2105, lon: 101.9758 },
];

function latLonToVector3(lat, lon, radius) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = (radius * Math.sin(phi) * Math.sin(theta));
    const y = (radius * Math.cos(phi));
    return new THREE.Vector3(x, y, z);
}

const Arc = ({ start, end }) => {
    const points = useMemo(() => {
        const startVec = latLonToVector3(start.lat, start.lon, 2);
        const endVec = latLonToVector3(end.lat, end.lon, 2);

        // Create a curve
        const midPoint = startVec.clone().add(endVec).multiplyScalar(0.5).normalize().multiplyScalar(2.8); // Higher arc
        const curve = new THREE.QuadraticBezierCurve3(startVec, midPoint, endVec);
        return curve.getPoints(50);
    }, [start, end]);

    return (
        <Line points={points} color="#ffd700" lineWidth={1} transparent opacity={0.6} />
    );
};

const LocationMarker = ({ loc }) => {
    const pos = latLonToVector3(loc.lat, loc.lon, 2);
    return (
        <group position={pos}>
            <mesh>
                <sphereGeometry args={[loc.isHQ ? 0.05 : 0.03]} />
                <meshBasicMaterial color={loc.isHQ ? "#ffd700" : "#ffffff"} />
            </mesh>
            <Html distanceFactor={10}>
                <div style={{
                    color: loc.isHQ ? '#ffd700' : 'white',
                    fontSize: '0.5rem',
                    whiteSpace: 'nowrap',
                    textShadow: '0 0 5px black',
                    fontWeight: 'bold',
                    transform: 'translate3d(10px, -10px, 0)'
                }}>
                    {loc.name}
                </div>
            </Html>
        </group>
    );
};

const Earth = () => {
    const earthRef = useRef();
    useFrame((state, delta) => {
        if (earthRef.current) {
            earthRef.current.rotation.y += delta * 0.1;
        }
    });

    const hq = locations.find(l => l.isHQ);
    const destinations = locations.filter(l => !l.isHQ);

    return (
        <group ref={earthRef}>
            {/* The Globe */}
            <Sphere args={[2, 64, 64]}>
                <meshPhongMaterial
                    color="#001a33"
                    emissive="#000d1a"
                    specular="#111111"
                    shininess={10}
                    transparent
                    opacity={0.9}
                />
            </Sphere>

            {/* Map Wireframe Effect */}
            <Sphere args={[2.01, 32, 32]}>
                <meshBasicMaterial wireframe color="#004d99" transparent opacity={0.3} />
            </Sphere>

            {locations.map((loc, i) => <LocationMarker key={i} loc={loc} />)}
            {destinations.map((dest, i) => <Arc key={i} start={hq} end={dest} />)}
        </group>
    );
};

import useMobile from '../hooks/useMobile';

const GlobalReach = () => {
    const isMobile = useMobile();

    return (
        <div style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--color-dark)', overflowY: 'auto', overflowX: 'hidden' }}>
            <div style={{ position: 'relative', width: '100%', height: 'calc(100vh - 80px)', zIndex: 0 }}>
                <Canvas camera={{ position: [0, 0, isMobile ? 8 : 5.5] }}>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={1} />
                    <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 1.5} />
                    <Earth />
                </Canvas>

                <div style={{
                    position: 'absolute',
                    top: isMobile ? 'auto' : '20%',
                    bottom: isMobile ? '10%' : 'auto',
                    left: isMobile ? '50%' : '5%',
                    transform: isMobile ? 'translateX(-50%)' : 'none',
                    zIndex: 1,
                    pointerEvents: 'none',
                    maxWidth: isMobile ? '90%' : '600px',
                    width: isMobile ? '90%' : 'auto'
                }}>
                    <motion.div
                        initial={{ opacity: 0, x: isMobile ? 0 : -50, y: isMobile ? 50 : 0 }}
                        animate={{ opacity: 1, x: 0, y: 0 }}
                        style={{
                            background: 'rgba(10, 25, 47, 0.75)',
                            padding: isMobile ? '1.5rem' : '2rem',
                            backdropFilter: 'blur(5px)',
                            borderRadius: '20px',
                            textAlign: isMobile ? 'center' : 'left'
                        }}
                    >
                        <h1 style={{ fontSize: isMobile ? '2rem' : '3.5rem', marginBottom: '1rem' }}>Manufacturing & <span style={{ color: 'var(--color-accent)' }}>Global Export</span></h1>
                        <p style={{ fontSize: isMobile ? '1rem' : '1.2rem', color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
                            From Tuticorin to the World. Ramesh Salt is a trusted partner for international markets.
                        </p>
                        {!isMobile && (
                            <ul style={{ marginTop: '2rem', color: 'var(--color-text)', listStyle: 'none' }}>
                                <li style={{ marginBottom: '10px' }}>🌍 <strong>Export-Ready Packaging</strong>: 1kg, 25kg, 50kg, and Jumbo Bags.</li>
                                <li style={{ marginBottom: '10px' }}>🚢 <strong>Logistics Excellence</strong>: Proximity to VOC Port (Tuticorin).</li>
                                <li style={{ marginBottom: '10px' }}>📜 <strong>Certifications</strong>: FSSAI, ISO, and HALAL certified.</li>
                            </ul>
                        )}
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default GlobalReach;
