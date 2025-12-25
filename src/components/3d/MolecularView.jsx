import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Line } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

const Atom = ({ position, color, size }) => (
    <Sphere args={[size, 32, 32]} position={position}>
        <meshPhysicalMaterial
            color={color}
            roughness={0.2}
            metalness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.1}
        />
    </Sphere>
);

const Bond = ({ start, end }) => {
    const startVec = new THREE.Vector3(...start);
    const endVec = new THREE.Vector3(...end);
    const mid = new THREE.Vector3().addVectors(startVec, endVec).multiplyScalar(0.5);
    const length = startVec.distanceTo(endVec);

    return (
        <mesh position={mid} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), endVec.clone().sub(startVec).normalize())}>
            <cylinderGeometry args={[0.05, 0.05, length, 8]} />
            <meshStandardMaterial color="#ccc" transparent opacity={0.5} />
        </mesh>
    );
};

const Lattice = () => {
    const groupRef = useRef();

    useFrame((state, delta) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += delta * 0.2;
            groupRef.current.rotation.x += delta * 0.05;
        }
    });

    const structure = useMemo(() => {
        const atoms = [];
        const bonds = [];
        const size = 2; // 2x2x2 grid centered
        const spacing = 1.2;

        for (let x = -size; x <= size; x++) {
            for (let y = -size; y <= size; y++) {
                for (let z = -size; z <= size; z++) {
                    const isNa = (x + y + z) % 2 === 0;
                    const pos = [x * spacing, y * spacing, z * spacing];
                    atoms.push({
                        pos,
                        color: isNa ? '#9933ff' : '#00ff00', // Na (Purple), Cl (Green)
                        size: isNa ? 0.3 : 0.45 // Cl is larger
                    });

                    // Bonds to neighbors (positive direction only to avoid partial overlap)
                    if (x < size) bonds.push({ start: pos, end: [(x + 1) * spacing, y * spacing, z * spacing] });
                    if (y < size) bonds.push({ start: pos, end: [x * spacing, (y + 1) * spacing, z * spacing] });
                    if (z < size) bonds.push({ start: pos, end: [x * spacing, y * spacing, (z + 1) * spacing] });
                }
            }
        }
        return { atoms, bonds };
    }, []);

    return (
        <group ref={groupRef}>
            {structure.atoms.map((atom, i) => (
                <Atom key={`atom-${i}`} position={atom.pos} color={atom.color} size={atom.size} />
            ))}
            {structure.bonds.map((bond, i) => (
                <Bond key={`bond-${i}`} start={bond.start} end={bond.end} />
            ))}
        </group>
    );
};

const MolecularView = () => {
    return (
        <div style={{ height: '400px', width: '100%', background: '#0a0a0a', borderRadius: '20px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 10 }}>
                <h4 style={{ color: 'white', margin: 0, fontSize: '1.2rem' }}>Molecular Purity</h4>
                <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#9933ff' }}></span>
                        <span style={{ color: '#ccc', fontSize: '0.8rem' }}>Sodium (Na+)</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#00ff00' }}></span>
                        <span style={{ color: '#ccc', fontSize: '0.8rem' }}>Chloride (Cl-)</span>
                    </div>
                </div>
            </div>

            <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <pointLight position={[-10, -10, -10]} intensity={0.5} />
                <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
                <Lattice />
            </Canvas>
        </div>
    );
};

export default MolecularView;
