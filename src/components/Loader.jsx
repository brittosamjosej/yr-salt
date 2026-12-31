import { motion } from 'framer-motion';

const Loader = ({ progress = 0 }) => {
    return (
        <motion.div
            data-loader
            aria-hidden="true"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            style={{
                position: 'fixed',
                top: 0, left: 0, right: 0, bottom: 0,
                background: '#0a192f',
                zIndex: 10000,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center'
            }}
        >
            <div style={{ position: 'relative', marginBottom: '2rem' }}>
                {/* Pulsing Core */}
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{
                        width: '60px',
                        height: '60px',
                        background: 'var(--color-primary)',
                        borderRadius: '50%',
                        filter: 'blur(20px)'
                    }}
                />
                <div style={{
                    position: 'absolute',
                    top: '50%', left: '50%',
                    transform: 'translate(-50%, -50%)',
                    fontSize: '2rem'
                }}>
                    🧂
                </div>
            </div>

            <div style={{
                fontFamily: 'Montserrat',
                fontSize: '1.5rem',
                letterSpacing: '5px',
                color: 'white',
                marginBottom: '1rem'
            }}>
                RAMESH SALT
            </div>

            <div style={{
                width: '200px',
                height: '2px',
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '2px',
                overflow: 'hidden'
            }}>
                <motion.div
                    style={{
                        width: '100%',
                        height: '100%',
                        background: 'var(--color-accent)',
                        transformOrigin: 'left'
                    }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 2.5, ease: "circInOut" }}
                />
            </div>

            <p style={{ marginTop: '1rem', color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>
                PREPARING GLOBAL EXPORTS...
            </p>

        </motion.div>
    );
};

export default Loader;
