import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Sphere, Line } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useRef, useMemo, Suspense } from 'react';
import * as THREE from 'three';
import useMobile from '../hooks/useMobile';

const locations = [
    { name: 'Tuticorin (HQ)', lat: 8.7642, lon: 78.1348, isHQ: true },
    { name: 'UAE Hub', lat: 23.4241, lon: 53.8478 },
    { name: 'Singapore', lat: 1.3521, lon: 103.8198 },
    { name: 'USA Port', lat: 37.0902, lon: -95.7129 },
    { name: 'UK Hub', lat: 55.3781, lon: -3.4360 },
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

        // Create a bezier curve arc rising from the globe surface
        const midPoint = startVec.clone().add(endVec).multiplyScalar(0.5).normalize().multiplyScalar(2.8);
        const curve = new THREE.QuadraticBezierCurve3(startVec, midPoint, endVec);
        return curve.getPoints(50);
    }, [start, end]);

    return (
        <Line points={points} color="var(--color-accent)" lineWidth={1.2} transparent opacity={0.65} />
    );
};

const LocationMarker = ({ loc }) => {
    const pos = latLonToVector3(loc.lat, loc.lon, 2);
    return (
        <group position={pos}>
            <mesh>
                <sphereGeometry args={[loc.isHQ ? 0.05 : 0.03]} />
                <meshBasicMaterial color={loc.isHQ ? "var(--color-accent)" : "#ffffff"} />
            </mesh>
            <Html distanceFactor={10}>
                <div style={{
                    color: loc.isHQ ? 'var(--color-accent)' : 'white',
                    fontFamily: 'var(--font-body)',
                    fontSize: '9px',
                    fontWeight: '700',
                    whiteSpace: 'nowrap',
                    textShadow: '0 0 4px black',
                    transform: 'translate3d(8px, -8px, 0)'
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
            earthRef.current.rotation.y += delta * 0.08;
        }
    });

    const hq = locations.find(l => l.isHQ);
    const destinations = locations.filter(l => !l.isHQ);

    return (
        <group ref={earthRef}>
            {/* The Globe */}
            <Sphere args={[2, 64, 64]}>
                <meshPhongMaterial
                    color="#050c14"
                    emissive="#010305"
                    specular="#222222"
                    shininess={12}
                    transparent
                    opacity={0.95}
                />
            </Sphere>

            {/* Map Wireframe Grid Shell */}
            <Sphere args={[2.01, 32, 32]}>
                <meshBasicMaterial wireframe color="#0055a5" transparent opacity={0.25} />
            </Sphere>

            {locations.map((loc, i) => <LocationMarker key={i} loc={loc} />)}
            {destinations.map((dest, i) => <Arc key={i} start={hq} end={dest} />)}
        </group>
    );
};

const GlobalReach = () => {
    const isMobile = useMobile();

    return (
        <div style={{ paddingTop: '48px', minHeight: '100vh', background: 'var(--color-dark)', overflow: 'hidden' }}>
            <div style={{ position: 'relative', width: '100%', height: 'calc(100vh - 48px)', zIndex: 0 }}>
                
                {/* Full-bleed R3F Canvas in Background */}
                <Canvas camera={{ position: [0, 0, isMobile ? 8.5 : 5.2] }} dpr={[1, 2]}>
                    <ambientLight intensity={0.6} />
                    <pointLight position={[10, 10, 10]} intensity={1.8} />
                    <OrbitControls
                        enableZoom={false}
                        enablePan={false}
                        minPolarAngle={Math.PI / 4}
                        maxPolarAngle={Math.PI / 1.5}
                    />
                    <Suspense fallback={null}>
                        <Earth />
                    </Suspense>
                </Canvas>

                {/* Floating Apple-Style Sales Sidebar Card */}
                <div style={{
                    position: 'absolute',
                    top: isMobile ? 'auto' : '15%',
                    bottom: isMobile ? '5%' : 'auto',
                    left: isMobile ? '50%' : '5%',
                    transform: isMobile ? 'translateX(-50%)' : 'none',
                    zIndex: 10,
                    pointerEvents: 'none',
                    maxWidth: isMobile ? '92%' : '440px',
                    width: '100%'
                }}>
                    <motion.div
                        initial={{ opacity: 0, x: isMobile ? 0 : -30, y: isMobile ? 30 : 0 }}
                        animate={{ opacity: 1, x: 0, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                        style={{
                            background: 'rgba(29, 29, 31, 0.65)',
                            backdropFilter: 'saturate(180%) blur(20px)',
                            WebkitBackdropFilter: 'saturate(180%) blur(20px)',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            padding: '35px',
                            borderRadius: '28px',
                            textAlign: isMobile ? 'center' : 'left',
                            pointerEvents: 'auto',
                            boxShadow: '0 25px 50px rgba(0,0,0,0.5)'
                        }}
                    >
                        <span style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-accent)' }}>Global Export</span>
                        
                        <h1 style={{
                            fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                            lineHeight: '1.1',
                            letterSpacing: '-0.03em',
                            margin: '10px 0 15px',
                            fontFamily: 'var(--font-heading)',
                            fontWeight: '700',
                            color: 'var(--color-text)'
                        }}>
                            Designed in India.<br />
                            <span style={{ color: 'var(--color-text-muted)' }}>Shipped Worldwide.</span>
                        </h1>
                        
                        <p style={{
                            fontSize: '13px',
                            color: 'var(--color-text-muted)',
                            lineHeight: '1.6',
                            marginBottom: '25px',
                            letterSpacing: '-0.01em'
                        }}>
                            From Tuticorin solar fields to the deep cargo freights of VOC Port, Ramesh Salt operates a vetted logistics chain delivering premium packaging standards worldwide.
                        </p>

                        {!isMobile && (
                            <ul style={{
                                listStyle: 'none',
                                padding: 0,
                                margin: 0,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '15px',
                                borderTop: '1px solid var(--color-glass-border)',
                                paddingTop: '20px'
                            }}>
                                <li style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '12px' }}>
                                    <span style={{ color: 'var(--color-accent)', fontWeight: 'bold' }}>🌍</span>
                                    <div>
                                        <strong style={{ color: 'var(--color-text)' }}>Export-Ready Packaging</strong>
                                        <p style={{ color: 'var(--color-text-muted)', fontSize: '11px', marginTop: '2px' }}>Custom configurations: 1kg, 25kg, 50kg, and Jumbo ton-bags.</p>
                                    </div>
                                </li>
                                <li style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '12px' }}>
                                    <span style={{ color: 'var(--color-accent)', fontWeight: 'bold' }}>🚢</span>
                                    <div>
                                        <strong style={{ color: 'var(--color-text)' }}>Logistics Proximity</strong>
                                        <p style={{ color: 'var(--color-text-muted)', fontSize: '11px', marginTop: '2px' }}>Minutes away from Tuticorin VOC Deep seaport to guarantee vessel loading slots.</p>
                                    </div>
                                </li>
                                <li style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '12px' }}>
                                    <span style={{ color: 'var(--color-accent)', fontWeight: 'bold' }}>🧂</span>
                                    <div>
                                        <strong style={{ color: 'var(--color-text)' }}>Diverse Grade Supply</strong>
                                        <p style={{ color: 'var(--color-text-muted)', fontSize: '11px', marginTop: '2px' }}>Free-Flow, Powder, Celtic Sea, Pickling, and Aquaculture salts customized for global industrial processing.</p>
                                    </div>
                                </li>
                            </ul>
                        )}
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default GlobalReach;
