import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const Certificate = ({ title, issuer, year }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useTransform(y, [-100, 100], [30, -30]);
    const rotateY = useTransform(x, [-100, 100], [-30, 30]);

    function handleMouse(event) {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set(event.clientX - rect.left - rect.width / 2);
        y.set(event.clientY - rect.top - rect.height / 2);
    }

    function handleMouseLeave() {
        x.set(0);
        y.set(0);
    }

    return (
        <motion.div
            style={{
                width: 300,
                height: 400,
                perspective: 1000,
                cursor: 'grab',
            }}
            onMouseMove={handleMouse}
            onMouseLeave={handleMouseLeave}
        >
            <motion.div
                style={{
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(135deg, #0a192f 0%, #172a45 100%)',
                    borderRadius: 20,
                    rotateX: useSpring(rotateX, { stiffness: 150, damping: 20 }),
                    rotateY: useSpring(rotateY, { stiffness: 150, damping: 20 }),
                    boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                    border: '2px solid rgba(255,215,0,0.3)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden'
                }}
            >
                {/* Holographic Overlay */}
                <div style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    background: 'linear-gradient(105deg, transparent 40%, rgba(255,215,0,0.4) 45%, rgba(65,105,225,0.4) 50%, transparent 54%)',
                    backgroundSize: '200% 200%',
                    opacity: 0.3,
                    pointerEvents: 'none',
                    mixBlendMode: 'color-dodge'
                }}></div>

                <div style={{
                    width: 100,
                    height: 100,
                    borderRadius: '50%',
                    border: '4px solid #ffd700',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '2rem',
                    boxShadow: '0 0 20px rgba(255,215,0,0.5)',
                    background: 'rgba(255,215,0,0.1)'
                }}>
                    <span style={{ fontSize: '3rem' }}>🏅</span>
                </div>

                <h3 style={{ color: '#ffd700', textTransform: 'uppercase', letterSpacing: '2px', textAlign: 'center', marginBottom: '0.5rem' }}>{title}</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>{issuer}</p>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Valid: {year}</p>

                <div style={{ position: 'absolute', bottom: '2rem', fontSize: '0.8rem', color: 'rgba(255,255,255,0.3)' }}>
                    VERIFIED AUTHENTIC
                </div>

            </motion.div>
        </motion.div>
    );
};

const HoloCert = () => {
    return (
        <div style={{ padding: '4rem 2rem', background: 'rgba(0,0,0,0.2)' }}>
            <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem' }}>
                Globally <span style={{ color: 'var(--color-accent)' }}>Certified</span>
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', justifyContent: 'center' }}>
                <Certificate title="ISO 9001:2015" issuer="Quality Management System" year="2025" />
                <Certificate title="FSSAI" issuer="Food Safety India" year="Active" />
                <Certificate title="HALAL" issuer="Global Halal Bureau" year="2025" />
            </div>
        </div>
    );
};

export default HoloCert;
