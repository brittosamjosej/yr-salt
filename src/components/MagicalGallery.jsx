import { motion } from 'framer-motion';
import useMobile from '../hooks/useMobile';

const FloatingBag = ({ src, alt, delay, xOffset, scale = 1, rotation = 0 }) => (
    <motion.div
        animate={{
            y: [-10, 10, -10],
            rotate: [rotation - 2, rotation + 2, rotation - 2],
        }}
        transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: delay
        }}
        style={{
            position: 'relative',
            zIndex: 2,
            x: xOffset,
            scale: scale,
            filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.5))'
        }}
    >
        {/* Magical Glow Behind */}
        <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '120%',
            height: '120%',
            background: 'radial-gradient(circle, rgba(255,215,0,0.2) 0%, transparent 70%)',
            filter: 'blur(20px)',
            zIndex: -1
        }}></div>

        <img
            src={src}
            alt={alt}
            style={{
                width: '200px',
                height: 'auto',
                borderRadius: '5px',
                // Subtle 3D simulation
                transform: 'perspective(1000px) rotateY(10deg)'
            }}
        />
    </motion.div>
);

const MagicalGallery = () => {
    const isMobile = useMobile();

    return (
        <div style={{
            height: '500px',
            width: '100%',
            borderRadius: '20px',
            background: 'radial-gradient(circle at center, #1a2a3a 0%, #0a111a 100%)',
            overflow: 'hidden',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'inset 0 0 50px rgba(0,0,0,0.5)'
        }}>
            {/* Ambient Particles */}
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    style={{
                        position: 'absolute',
                        width: Math.random() * 4 + 1 + 'px',
                        height: Math.random() * 4 + 1 + 'px',
                        background: '#fff',
                        borderRadius: '50%',
                        top: Math.random() * 100 + '%',
                        left: Math.random() * 100 + '%',
                        opacity: Math.random() * 0.5
                    }}
                    animate={{
                        y: [0, -100],
                        opacity: [0, 0.8, 0]
                    }}
                    transition={{
                        duration: Math.random() * 5 + 3,
                        repeat: Infinity,
                        delay: Math.random() * 5,
                        ease: "linear"
                    }}
                />
            ))}

            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: isMobile ? '1rem' : '4rem',
                transform: isMobile ? 'scale(0.8)' : 'scale(1)'
            }}>
                <FloatingBag
                    src="/textures/bag_aquaculture.jpg"
                    alt="Aquaculture Salt - 50 KG"
                    delay={0}
                    xOffset={20}
                    rotation={-5}
                    scale={0.9}
                />

                <div style={{ position: 'relative', zIndex: 10 }}>
                    <FloatingBag
                        src="/textures/bag_pickling.jpg"
                        alt="Pickling Salt - NEWESH 50 KG"
                        delay={1}
                        xOffset={0}
                        rotation={0}
                        scale={1.2}
                    />
                    {/* Hero Shine Effect */}
                    <motion.div
                        animate={{ opacity: [0, 0.5, 0], rotate: [0, 180] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            translate: '-50% -50%',
                            width: '300px',
                            height: '300px',
                            background: 'conic-gradient(from 0deg, transparent, rgba(255,255,255,0.1), transparent)',
                            zIndex: -1,
                            pointerEvents: 'none'
                        }}
                    />
                </div>

                <FloatingBag
                    src="/textures/bag_crystal_new.jpg"
                    alt="Non-Iodised Crystal Salt - 50 KG"
                    delay={0.5}
                    xOffset={-20}
                    rotation={5}
                    scale={0.9}
                />
            </div>

            <div style={{
                position: 'absolute',
                bottom: '2rem',
                textAlign: 'center',
                width: '100%',
                color: 'rgba(255,255,255,0.5)',
                fontSize: '0.8rem',
                letterSpacing: '2px',
                textTransform: 'uppercase'
            }}>
                Premium Export Packaging
            </div>
        </div>
    );
};

export default MagicalGallery;
