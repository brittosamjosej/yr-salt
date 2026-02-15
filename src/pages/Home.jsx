import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls, Stars } from '@react-three/drei';
import { SaltCrystal } from '../components/3d/SaltCrystal';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import useMobile from '../hooks/useMobile';

const Home = () => {
    const isMobile = useMobile();

    return (
        <div style={{ width: '100%', height: '100vh', position: 'relative', overflow: 'hidden' }}>

            {/* 3D Background */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
                <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, isMobile ? 8 : 6] }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
                    <fog attach="fog" args={['#0a192f', 5, 15]} />
                    <ambientLight intensity={0.4} color="#e6f1ff" />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#ffd700" />
                    <pointLight position={[-10, -10, -10]} intensity={1} color="#0077be" />

                    <Stars radius={100} depth={50} count={isMobile ? 1000 : 5000} factor={4} saturation={0} fade speed={1} />

                    {/* Main Crystal - Scaled down on mobile */}
                    <SaltCrystal scale={isMobile ? 0.6 : 1} />

                    {/* Creating a cluster of smaller crystals */}
                    <SaltCrystal position={isMobile ? [-1.5, 2.5, -5] : [-3, 2, -5]} scale={0.5} />
                    <SaltCrystal position={isMobile ? [1.5, -2.5, -3] : [3, -2, -3]} scale={0.7} />

                    <Environment preset="city" />
                    <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} enablePan={false} />
                </Canvas>
            </div>

            {/* Content Overlay */}
            <div style={{
                position: 'relative',
                zIndex: 1,
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 2rem',
                pointerEvents: 'none', // Let clicks pass through to 3D
                background: 'linear-gradient(to bottom, rgba(10,25,47,0) 0%, rgba(10,25,47,0.4) 100%)'
            }}>
                <div style={{ textAlign: 'center', maxWidth: '800px' }}>
                    <motion.h1
                        initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ duration: 1, delay: 0.2 }}
                        style={{
                            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                            marginBottom: '1rem',
                            textShadow: '0 10px 30px rgba(0,0,0,0.5)',
                            lineHeight: 1.1
                        }}
                    >
                        MANUFACTURING & <span style={{ color: 'var(--color-primary)' }}>GLOBAL EXPORT</span> <br />
                        <span style={{ color: 'var(--color-secondary)' }}>QUALITY SALT</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        style={{
                            fontSize: 'clamp(1rem, 2vw, 1.3rem)',
                            color: 'var(--color-text-muted)',
                            marginBottom: '3rem',
                            letterSpacing: '2px',
                            maxWidth: '600px',
                            marginLeft: 'auto',
                            marginRight: 'auto'
                        }}
                    >
                        PREMIER MANUFACTURERS & EXPORTERS FROM TUTICORIN (THOOTHUKUDI) TO THE WORLD
                    </motion.p>

                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 1.2 }}
                    >
                        <Link to="/products" style={{ pointerEvents: 'auto' }}>
                            <button
                                style={{
                                    padding: '1rem 3rem',
                                    fontSize: '1.2rem',
                                    background: 'var(--color-accent)',
                                    color: 'var(--color-dark)',
                                    border: 'none',
                                    borderRadius: '0',
                                    fontFamily: 'var(--font-heading)',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    clipPath: 'polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)', // Futuristic shape
                                    textTransform: 'uppercase',
                                    letterSpacing: '1px',
                                    boxShadow: '0 0 20px rgba(255, 215, 0, 0.3)'
                                }}
                            >
                                Discover Collection
                            </button>
                        </Link>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Home;
