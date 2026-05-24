import { motion, AnimatePresence } from 'framer-motion';
import useMobile from '../hooks/useMobile';
import { useState } from 'react';
import SmartRFQ from '../components/SmartRFQ';

const mapToCursor = (status) => {
    if (status === 'submitting') return 'wait';
    return 'pointer';
};

const InputGroup = ({ label, name, type = "text", placeholder, required = false }) => {
    const [focused, setFocused] = useState(false);

    return (
        <div style={{ marginBottom: '25px', position: 'relative' }}>
            <label style={{
                display: 'block',
                marginBottom: '8px',
                fontSize: '11px',
                fontWeight: '600',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                color: focused ? 'var(--color-accent)' : 'var(--color-text-muted)',
                transition: 'color 0.3s ease'
            }}>
                {label}
            </label>
            <input
                type={type}
                name={name}
                placeholder={placeholder}
                required={required}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                style={{
                    width: '100%',
                    padding: '12px 0',
                    background: 'transparent',
                    border: 'none',
                    borderBottom: focused ? '1px solid var(--color-accent)' : '1px solid var(--color-glass-border)',
                    color: 'var(--color-text)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '15px',
                    outline: 'none',
                    transition: 'border-color 0.3s ease'
                }}
            />
        </div>
    );
};

const Contact = () => {
    const isMobile = useMobile();
    const [activeMode, setActiveMode] = useState('quote'); // 'quote' | 'enquiry'
    const [status, setStatus] = useState(null); // null | 'submitting' | 'success' | 'error'
    const gmailAddress = 'rameshsalttrader@gmail.com';
    const whatsappNumber = '919500117144';

    const schemaData = {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "@id": "https://www.rameshsalt.com/contact",
        "url": "https://www.rameshsalt.com/contact",
        "name": "Contact Ramesh Salt | Trade Desk & Bulk Request Quotes",
        "description": "Reach the trade and sales desk of Ramesh Salt in Tuticorin for container shipment details, packaging samples, and bulk contract pricing.",
        "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+91-9500117144",
            "contactType": "sales",
            "email": "rameshsalttrader@gmail.com",
            "areaServed": "Worldwide",
            "availableLanguage": ["English"]
        }
    };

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
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                trackEvent('generate_lead', { method: 'contact_form' });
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
        <div style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--color-dark)', paddingBottom: '100px', color: 'var(--color-text)' }}>
            <script type="application/ld+json">
                {JSON.stringify(schemaData)}
            </script>
            <div style={{
                maxWidth: '1024px',
                margin: '0 auto',
                padding: '60px 24px 0',
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : '1fr 1.2fr',
                gap: '80px'
            }}>

                {/* Left Side: Contact Information */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                >
                    <span style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-accent)' }}>Contact Sales</span>
                    
                    <h1 style={{
                        fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
                        lineHeight: '1.05',
                        letterSpacing: '-0.04em',
                        margin: '10px 0 20px',
                        fontFamily: 'var(--font-heading)',
                        fontWeight: '800',
                        color: 'var(--color-text)'
                    }}>
                        Get in <br />
                        <span style={{
                            display: 'inline-block',
                            background: 'linear-gradient(135deg, var(--color-text) 0%, var(--color-text-muted) 60%, var(--color-accent) 100%)',
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>Touch.</span>
                    </h1>
                    
                    <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', marginBottom: '45px', lineHeight: '1.6', letterSpacing: '-0.01em' }}>
                        Ready to establish a cargo slot or have custom chemical limits for your feed plants? Drop our logistics desk a direct enquiry.
                    </p>

                    <div style={{ marginBottom: '35px' }}>
                        <h3 style={{ color: 'var(--color-text)', fontSize: '15px', fontWeight: '600', marginBottom: '8px', letterSpacing: '-0.015em' }}>Head Office</h3>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', lineHeight: '1.5', marginBottom: '10px' }}>A25, Sami Nager, Mullakadu, Thoothukudi<br />Tamil Nadu, India</p>
                        <a
                            href="https://maps.app.goo.gl/ZDdXmYCmCGZqhjKPA?g_st=awb"
                            target="_blank"
                            rel="noreferrer"
                            style={{
                                color: 'var(--color-accent)',
                                textDecoration: 'none',
                                fontSize: '12px',
                                fontWeight: '600',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                borderBottom: '1px dashed rgba(191, 148, 86, 0.4)',
                                paddingBottom: '2px',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={e => {
                                e.target.style.borderBottom = '1px solid var(--color-accent)';
                                e.target.style.opacity = '0.9';
                            }}
                            onMouseLeave={e => {
                                e.target.style.borderBottom = '1px dashed rgba(191, 148, 86, 0.4)';
                                e.target.style.opacity = '1';
                            }}
                        >
                            📍 View on Google Maps
                        </a>
                    </div>

                    <div style={{ marginBottom: '45px' }}>
                        <h3 style={{ color: 'var(--color-text)', fontSize: '15px', fontWeight: '600', marginBottom: '8px', letterSpacing: '-0.015em' }}>Direct Communications Hub</h3>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Desk: +91 9500117144</p>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Enquiry: {gmailAddress}</p>
                    </div>

                    {/* Clean Pill Badges */}
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px'
                    }}>
                        <a
                            href={`https://wa.me/${whatsappNumber}?text=Hi%20Ramesh%20Salt%2C%20I%20would%20like%20to%20enquire%20about%20your%20products.`}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => trackEvent('contact_click', { channel: 'whatsapp' })}
                            style={{
                                padding: '12px 20px',
                                borderRadius: '24px',
                                background: '#25D366',
                                color: '#03200a',
                                fontWeight: '600',
                                fontSize: '13px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={e => e.target.style.opacity = '0.9'}
                            onMouseLeave={e => e.target.style.opacity = '1'}
                        >
                            💬 WhatsApp Business Chat
                        </a>
                        <a
                            href={`mailto:${gmailAddress}?subject=Enquiry%20from%20rameshsalt.com`}
                            onClick={() => trackEvent('contact_click', { channel: 'email' })}
                            style={{
                                padding: '12px 20px',
                                borderRadius: '24px',
                                background: 'var(--color-card-bg)',
                                border: '1px solid var(--color-card-border)',
                                color: 'var(--color-text)',
                                fontWeight: '600',
                                fontSize: '13px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={e => e.target.style.background = 'var(--color-glass)'}
                            onMouseLeave={e => e.target.style.background = 'var(--color-card-bg)'}
                        >
                            ✉️ Email via Gmail
                        </a>
                    </div>
                </motion.div>

                {/* Right Side: Interactive Tabs and Form/RFQ Block */}
                <div>
                    {/* Tab Selectors */}
                    <div style={{
                        display: 'flex',
                        background: 'rgba(29, 29, 31, 0.6)',
                        backdropFilter: 'blur(20px)',
                        borderRadius: '14px',
                        padding: '4px',
                        marginBottom: '20px',
                        border: '1px solid rgba(255, 255, 255, 0.08)'
                    }}>
                        <button
                            onClick={() => setActiveMode('quote')}
                            style={{
                                flex: 1,
                                padding: '10px',
                                border: 'none',
                                background: activeMode === 'quote' ? 'var(--color-accent)' : 'transparent',
                                color: activeMode === 'quote' ? '#000000' : '#86868b',
                                borderRadius: '10px',
                                fontWeight: '600',
                                fontSize: '13px',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            Smart Quote Engine
                        </button>
                        <button
                            onClick={() => setActiveMode('enquiry')}
                            style={{
                                flex: 1,
                                padding: '10px',
                                border: 'none',
                                background: activeMode === 'enquiry' ? 'var(--color-accent)' : 'transparent',
                                color: activeMode === 'enquiry' ? '#000000' : '#86868b',
                                borderRadius: '10px',
                                fontWeight: '600',
                                fontSize: '13px',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            Quick Enquiry
                        </button>
                    </div>

                    <AnimatePresence mode="wait">
                        {activeMode === 'quote' ? (
                            <motion.div
                                key="quote-wizard"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -15 }}
                                transition={{ duration: 0.3 }}
                            >
                                <SmartRFQ />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="enquiry-form"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -15 }}
                                transition={{ duration: 0.3 }}
                                style={{
                                    background: 'var(--color-dark-surface)',
                                    padding: '40px',
                                    borderRadius: '28px',
                                    border: '1px solid rgba(255,255,255,0.06)',
                                    boxShadow: '0 25px 50px rgba(0,0,0,0.4)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center'
                                }}
                            >
                                {status === 'success' ? (
                                    <div style={{ textAlign: 'center', padding: '30px 0' }}>
                                        <div style={{ fontSize: '3rem', marginBottom: '15px' }}>✅</div>
                                        <h3 style={{ color: 'var(--color-text)', marginBottom: '8px', fontSize: '20px', fontWeight: '600' }}>Message Sent!</h3>
                                        <p style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Our refinery scheduling team will get back to you shortly.</p>
                                        <button
                                            onClick={() => setStatus(null)}
                                            style={{
                                                marginTop: '30px',
                                                padding: '10px 24px',
                                                background: '#ffffff',
                                                color: '#000000',
                                                border: 'none',
                                                borderRadius: '20px',
                                                fontWeight: '600',
                                                cursor: 'pointer',
                                                fontSize: '13px'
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

                                        <div style={{ marginBottom: '35px' }}>
                                            <label style={{
                                                display: 'block',
                                                marginBottom: '8px',
                                                fontSize: '11px',
                                                fontWeight: '600',
                                                letterSpacing: '0.05em',
                                                textTransform: 'uppercase',
                                                color: 'var(--color-text-muted)'
                                            }}>
                                                Message Requirements
                                            </label>
                                            <textarea
                                                name="message"
                                                rows="5"
                                                required
                                                placeholder="Bulk tonnage quantity, packaging dimensions, chemical specifications limits..."
                                                style={{
                                                    width: '100%',
                                                    padding: '12px 0',
                                                    background: 'transparent',
                                                    border: 'none',
                                                    borderBottom: '1px solid var(--color-glass-border)',
                                                    color: 'var(--color-text)',
                                                    fontFamily: 'var(--font-body)',
                                                    resize: 'none',
                                                    fontSize: '15px',
                                                    outline: 'none',
                                                    transition: 'border-color 0.3s ease'
                                                }}
                                                onFocus={(e) => e.target.style.borderBottom = '1px solid var(--color-accent)'}
                                                onBlur={(e) => e.target.style.borderBottom = '1px solid var(--color-glass-border)'}
                                            ></textarea>
                                        </div>

                                        <button type="submit" disabled={status === 'submitting'} style={{
                                            width: '100%',
                                            padding: '14px',
                                            background: status === 'submitting' ? '#555' : 'var(--color-accent)',
                                            color: '#000000',
                                            border: 'none',
                                            borderRadius: '24px',
                                            fontSize: '15px',
                                            fontWeight: '600',
                                            cursor: mapToCursor(status),
                                            transition: 'background-color 0.3s ease'
                                        }}>
                                            {status === 'submitting' ? 'Sending...' : 'Send Message'}
                                        </button>

                                        {status === 'error' && (
                                            <p style={{ color: '#ff6b6b', marginTop: '15px', textAlign: 'center', fontSize: '12px' }}>
                                                Refinery desk transmission failed. Please try again.
                                            </p>
                                        )}
                                    </form>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

            </div>
        </div>
    );
};

export default Contact;
