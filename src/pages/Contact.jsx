import { motion } from 'framer-motion';
import useMobile from '../hooks/useMobile';
import { useState } from 'react';

const mapToCursor = (status) => {
    if (status === 'submitting') return 'wait';
    return 'pointer';
};

const InputGroup = ({ label, name, type = "text", placeholder, required = false }) => (
    <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>{label}</label>
        <input
            type={type}
            name={name}
            placeholder={placeholder}
            required={required}
            style={{
                width: '100%',
                padding: '1rem',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                color: 'white',
                fontFamily: 'var(--font-body)',
                fontSize: '1rem'
            }}
        />
    </div>
);

const Contact = () => {
    const isMobile = useMobile();
    const [status, setStatus] = useState(null); // null | 'submitting' | 'success' | 'error'

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');

        const formData = new FormData(e.target);

        try {
            const response = await fetch("https://formsubmit.co/ajax/rameshsalttrader@gmail.com", {
                method: "POST",
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                setStatus('success');
                e.target.reset();
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error("error", error);
            setStatus('error');
        }
    };

    return (
        <div style={{ paddingTop: '120px', minHeight: '100vh', paddingBottom: '4rem' }}>
            <div style={{
                maxWidth: '1000px',
                margin: '0 auto',
                padding: '0 2rem',
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                gap: '4rem'
            }}>

                {/* Info */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 style={{ fontSize: isMobile ? '2.5rem' : '3rem', marginBottom: '2rem' }}>Get in <span style={{ color: 'var(--color-accent)' }}>Touch</span></h1>
                    <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', marginBottom: '3rem' }}>
                        Ready to place an order or have questions about our industrial salt supply? We are here to help.
                    </p>

                    <div style={{ marginBottom: '2rem' }}>
                        <h3 style={{ color: 'var(--color-secondary)', marginBottom: '0.5rem' }}>Head Office</h3>
                        <p style={{ color: 'var(--color-text-muted)' }}>A25, Sami Nager, Mullakadu, Thoothukudi<br />Tamil Nadu, India</p>
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <h3 style={{ color: 'var(--color-secondary)', marginBottom: '0.5rem' }}>Contact</h3>
                        <p style={{ color: 'var(--color-text-muted)' }}>+91 9500117144</p>
                        <p style={{ color: 'var(--color-text-muted)' }}>info@rameshsalt.com</p>
                    </div>
                </motion.div>

                {/* Form */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    style={{
                        background: 'rgba(255,255,255,0.02)',
                        padding: '2rem',
                        borderRadius: '20px',
                        border: '1px solid rgba(255,255,255,0.05)'
                    }}
                >
                    {status === 'success' ? (
                        <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
                            <h3 style={{ color: 'white', marginBottom: '0.5rem' }}>Message Sent!</h3>
                            <p style={{ color: 'var(--color-text-muted)' }}>We will get back to you shortly.</p>
                            <button
                                onClick={() => setStatus(null)}
                                style={{
                                    marginTop: '2rem',
                                    padding: '0.8rem 1.5rem',
                                    background: 'transparent',
                                    border: '1px solid var(--color-primary)',
                                    color: 'var(--color-primary)',
                                    borderRadius: '8px',
                                    cursor: 'pointer'
                                }}
                            >
                                Send Another
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit}>
                            <input type="hidden" name="_subject" value="New Enquiry from Ramesh Salt Website" />
                            <input type="hidden" name="_captcha" value="false" />
                            <input type="hidden" name="_template" value="table" />

                            <InputGroup label="Name" name="name" placeholder="Your Name" required />
                            <InputGroup label="Email" name="email" type="email" placeholder="john@example.com" required />

                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Message</label>
                                <textarea
                                    name="message"
                                    rows="5"
                                    required
                                    placeholder="Tell us your requirements..."
                                    style={{
                                        width: '100%',
                                        padding: '1rem',
                                        background: 'rgba(255,255,255,0.05)',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        borderRadius: '8px',
                                        color: 'white',
                                        fontFamily: 'var(--font-body)',
                                        resize: 'none',
                                        fontSize: '1rem'
                                    }}
                                ></textarea>
                            </div>

                            <button type="submit" disabled={status === 'submitting'} style={{
                                width: '100%',
                                padding: '1rem',
                                background: status === 'submitting' ? '#555' : 'var(--color-primary)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '8px',
                                fontSize: '1.1rem',
                                fontWeight: 'bold',
                                cursor: mapToCursor(status)
                            }}>
                                {status === 'submitting' ? 'Sending...' : 'Send Message'}
                            </button>

                            {status === 'error' && (
                                <p style={{ color: '#ff6b6b', marginTop: '1rem', textAlign: 'center', fontSize: '0.9rem' }}>
                                    Something went wrong. Please try again.
                                </p>
                            )}
                        </form>
                    )}
                </motion.div>

            </div>
        </div>
    );
};

export default Contact;
