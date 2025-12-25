import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, useTexture, Environment } from '@react-three/drei';
import { useState, useRef } from 'react';
import * as THREE from 'three';

const Hotspot = ({ position, label, detail, onClick }) => (
    <group position={position}>
        <mesh onClick={onClick} onPointerOver={() => document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = 'auto'}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshBasicMaterial color="#ff0000" transparent opacity={0.6} />
        </mesh>
        <mesh>
            <ringGeometry args={[0.1, 0.12, 32]} />
            <meshBasicMaterial color="white" side={THREE.DoubleSide} />
        </mesh>
        <Html distanceFactor={8}>
            <div className="hotspot-label" onClick={onClick} style={{
                background: 'rgba(0,0,0,0.8)',
                color: 'white',
                padding: '5px 10px',
                borderRadius: '5px',
                whiteSpace: 'nowrap',
                fontSize: '0.8rem',
                cursor: 'pointer',
                border: '1px solid var(--color-primary)'
            }}>
                {label}
            </div>
        </Html>
    </group>
);

const BagModel = ({ setDetail }) => {
    // Reusing the geometry concept from SaltBag.jsx but optimized for inspection
    const texture = useTexture('textures/bag_yellow.png');

    return (
        <group rotation={[0, Math.PI, 0]}>
            {/* Main Bag Body */}
            <mesh position={[0, 0, 0]} castShadow receiveShadow>
                <cylinderGeometry args={[1.6, 1.6, 3.5, 32, 10, true, 0, 3.2]} />
                <meshStandardMaterial
                    map={texture}
                    side={THREE.DoubleSide}
                    roughness={0.4}
                    metalness={0.1}
                    transparent // Enable transparency for alpha map if present
                />
            </mesh>

            {/* Hotspots positioned on the bag surface */}
            <Hotspot
                position={[0.5, 1, 1.6]}
                label="Easy-Pour Spout"
                detail="Our patented spout design ensures zero-spill pouring and resealable freshness."
                onClick={() => setDetail({ title: "Easy-Pour Spout", text: "Our patented spout design ensures zero-spill pouring and resealable freshness." })}
            />
            <Hotspot
                position={[-0.5, 0, 1.6]}
                label="5-Layer Protection"
                detail="Multi-layer laminated pouch provides superior moisture barrier, keeping salt dry and free-flowing."
                onClick={() => setDetail({ title: "5-Layer Protection", text: "Multi-layer laminated pouch provides superior moisture barrier, keeping salt dry and free-flowing." })}
            />
            <Hotspot
                position={[0, -1.2, 1.6]}
                label="Batch QR Code"
                detail="Scan for full traceability: from salt pan to your kitchen. Verify date of packing and origin."
                onClick={() => setDetail({ title: "Traceability", text: "Scan for full traceability: from salt pan to your kitchen. Verify date of packing and origin." })}
            />
        </group>
    );
};

const ProductInspector = () => {
    const [activeDetail, setActiveDetail] = useState(null);

    return (
        <div style={{ height: '600px', width: '100%', position: 'relative', background: '#f5f5f5', borderRadius: '20px', overflow: 'hidden', boxShadow: 'inset 0 0 50px rgba(0,0,0,0.05)' }}>
            <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 10 }}>
                <h3 style={{ color: '#333', margin: 0 }}>Product Inspector</h3>
                <p style={{ color: '#666', fontSize: '0.9rem', margin: '5px 0' }}>Rotate & Click Hotspots</p>
            </div>

            <Canvas camera={{ position: [0, 0, 6], fov: 45 }} shadows>
                <ambientLight intensity={0.8} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1.5} castShadow />
                <Environment preset="studio" />
                <OrbitControls enableZoom={false} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 1.5} autoRotate={!activeDetail} autoRotateSpeed={0.5} />
                <BagModel setDetail={setActiveDetail} />
            </Canvas>

            {activeDetail && (
                <div style={{
                    position: 'absolute',
                    bottom: 20,
                    right: 20,
                    maxWidth: '300px',
                    background: 'rgba(255, 255, 255, 0.95)',
                    padding: '1.5rem',
                    borderRadius: '15px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    borderLeft: '5px solid var(--color-primary)'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                        <h4 style={{ margin: 0, color: '#1a1a1a' }}>{activeDetail.title}</h4>
                        <button onClick={() => setActiveDetail(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }}>×</button>
                    </div>
                    <p style={{ margin: 0, color: '#555', fontSize: '0.95rem', lineHeight: '1.5' }}>
                        {activeDetail.text}
                    </p>
                </div>
            )}
        </div>
    );
};

export default ProductInspector;
