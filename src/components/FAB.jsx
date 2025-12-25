import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const FAB = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [status, setStatus] = useState(null); // null | 'submitting' | 'success' | 'error'

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');
        const formData = new FormData(e.target);

        try {
            const response = await fetch("https://formsubmit.co/ajax/brittosamjosej@gmail.com", {
                method: "POST",
                body: formData,
                headers: { 'Accept': 'application/json' }
            });
            if (response.ok) {
                setStatus('success');
                e.target.reset();
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
        }
    };

    return (
        <>
            <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    position: 'fixed',
                    bottom: '2rem',
                    right: '2rem',
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'var(--color-accent)',
                    border: 'none',
                    boxShadow: '0 5px 20px rgba(255,215,0,0.4)',
                    zIndex: 9999,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    color: 'var(--color-dark)'
                }}
            >
                {isOpen ? '✕' : '💬'}
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.8 }}
                        style={{
                            position: 'fixed',
                            bottom: '7rem',
                            right: '2rem',
                            width: '300px',
                            background: 'var(--color-dark)',
                            border: '1px solid var(--color-accent)',
                            borderRadius: '15px',
                            padding: '1.5rem',
                            boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
                            zIndex: 9998
                        }}
                    >
                        {status === 'success' ? (
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>✅</div>
                                <h4 style={{ color: 'white', marginBottom: '0.5rem' }}>Sent!</h4>
                                <button
                                    onClick={() => setStatus(null)}
                                    style={{
                                        marginTop: '1rem',
                                        padding: '0.5rem 1rem',
                                        background: 'transparent',
                                        border: '1px solid var(--color-primary)',
                                        color: 'var(--color-primary)',
                                        borderRadius: '5px',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Close
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                <h4 style={{ marginBottom: '1rem' }}>Request a Sample</h4>
                                <input type="hidden" name="_subject" value="New Sample Request (FAB)" />
                                <input type="hidden" name="_captcha" value="false" />

                                <input
                                    type="email"
                                    name="email"
                                    required
                                    placeholder="Your Email"
                                    style={{
                                        width: '100%',
                                        padding: '0.8rem',
                                        marginBottom: '0.8rem',
                                        background: 'rgba(255,255,255,0.05)',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        borderRadius: '5px',
                                        color: 'white'
                                    }}
                                />
                                <button type="submit" disabled={status === 'submitting'} style={{
                                    width: '100%',
                                    padding: '0.8rem',
                                    background: status === 'submitting' ? '#555' : 'var(--color-primary)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '5px',
                                    fontWeight: 'bold',
                                    cursor: status === 'submitting' ? 'wait' : 'pointer'
                                }}>
                                    {status === 'submitting' ? 'Sending...' : 'Get Quote'}
                                </button>
                                {status === 'error' && (
                                    <p style={{ color: '#ff6b6b', marginTop: '0.5rem', fontSize: '0.8rem', textAlign: 'center' }}>Error. Try again.</p>
                                )}
                            </form>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default FAB;
