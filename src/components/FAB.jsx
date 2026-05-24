import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const FAB = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [status, setStatus] = useState(null); // null | 'submitting' | 'success' | 'error'

    const trackEvent = (eventName, params = {}) => {
        if (window.gtag) {
            window.gtag('event', eventName, params);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');
        const formData = new FormData(e.target);

        try {
            const response = await fetch("https://formsubmit.co/ajax/rameshsalttrader@gmail.com", {
                method: "POST",
                body: formData,
                headers: { 'Accept': 'application/json' }
            });
            if (response.ok) {
                trackEvent('generate_lead', { method: 'fab_sample_form' });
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
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    position: 'fixed',
                    bottom: '24px',
                    right: '24px',
                    width: '52px',
                    height: '52px',
                    borderRadius: '50%',
                    background: 'var(--color-accent)',
                    border: 'none',
                    boxShadow: '0 8px 30px rgba(191,148,86,0.35)',
                    zIndex: 9999,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.2rem',
                    color: '#000000',
                    transition: 'box-shadow 0.3s ease'
                }}
            >
                {isOpen ? '✕' : '💬'}
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 30, scale: 0.95 }}
                        transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                        style={{
                            position: 'fixed',
                            bottom: '90px',
                            right: '24px',
                            width: '290px',
                            background: 'rgba(29, 29, 31, 0.85)',
                            backdropFilter: 'saturate(180%) blur(20px)',
                            WebkitBackdropFilter: 'saturate(180%) blur(20px)',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            borderRadius: '24px',
                            padding: '24px',
                            boxShadow: '0 20px 45px rgba(0,0,0,0.5)',
                            zIndex: 9998
                        }}
                    >
                        {status === 'success' ? (
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>✅</div>
                                <h4 style={{ color: '#ffffff', marginBottom: '8px', fontSize: '15px', fontWeight: '600' }}>Request Sent!</h4>
                                <p style={{ color: 'var(--color-text-muted)', fontSize: '12px', lineHeight: '1.4' }}>Our sales desk will connect with you via email.</p>
                                <button
                                    onClick={() => setStatus(null)}
                                    style={{
                                        marginTop: '15px',
                                        padding: '8px 18px',
                                        background: '#ffffff',
                                        border: 'none',
                                        color: '#000000',
                                        fontWeight: '600',
                                        fontSize: '12px',
                                        borderRadius: '16px',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Close
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                <h4 style={{ marginBottom: '6px', color: '#ffffff', fontSize: '16px', fontWeight: '700', fontFamily: 'var(--font-heading)', letterSpacing: '-0.015em' }}>Request a Sample</h4>
                                <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginBottom: '15px', lineHeight: '1.4' }}>Provide your email to schedule a sample delivery from Tuticorin.</p>
                                <input type="hidden" name="_subject" value="New Sample Request (FAB)" />
                                <input type="hidden" name="_captcha" value="false" />

                                <input
                                    type="email"
                                    name="email"
                                    required
                                    placeholder="Your Email"
                                    style={{
                                        width: '100%',
                                        padding: '10px 14px',
                                        marginBottom: '12px',
                                        background: 'rgba(0, 0, 0, 0.3)',
                                        border: '1px solid rgba(255,255,255,0.06)',
                                        borderRadius: '12px',
                                        color: '#ffffff',
                                        fontSize: '13px',
                                        outline: 'none',
                                        transition: 'border-color 0.3s ease'
                                    }}
                                    onFocus={e => e.target.style.borderColor = 'var(--color-accent)'}
                                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.06)'}
                                />
                                <button type="submit" disabled={status === 'submitting'} style={{
                                    width: '100%',
                                    padding: '10px',
                                    background: status === 'submitting' ? '#555' : 'var(--color-accent)',
                                    color: '#000000',
                                    border: 'none',
                                    borderRadius: '12px',
                                    fontWeight: '600',
                                    fontSize: '13px',
                                    cursor: status === 'submitting' ? 'wait' : 'pointer',
                                    transition: 'background-color 0.3s ease'
                                }}>
                                    {status === 'submitting' ? 'Sending...' : 'Get Quote'}
                                </button>
                                {status === 'error' && (
                                    <p style={{ color: '#ff6b6b', marginTop: '8px', fontSize: '11px', textAlign: 'center' }}>Refinery transmission error. Try again.</p>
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
