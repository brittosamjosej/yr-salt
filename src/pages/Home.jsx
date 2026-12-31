import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import useMobile from '../hooks/useMobile';

const Home = () => {
    const isMobile = useMobile();
    const [activeVideo, setActiveVideo] = useState('video1');
    const [video2Requested, setVideo2Requested] = useState(false); // 20 MB file: load only when asked for
    const [activeAboutTab, setActiveAboutTab] = useState('heritage');

    // Track CTA clicks for GA
    const trackCTA = (label) => {
        if (window.gtag) {
            window.gtag('event', 'view_item', {
                content_type: 'cta_button',
                item_name: label
            });
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] } }
    };

    const products = [
        { name: 'Pickling Salt', category: 'Edible', desc: 'Superior crystal and free-flow grades engineered for food preservation.', tag: 'Signature' },
        { name: 'Free Flow Fine Salt', category: 'Edible & Industrial', desc: 'Laboratory-certified 99.2% NaCl purity for fine food and chemical processing.', tag: 'Popular' },
        { name: 'Celtic Sea Salt', category: 'Health & Wellness', desc: 'Minimally processed, electrolyte-rich sea salt for premium culinary markets.', tag: 'Organic' },
        { name: 'Aquaculture Salt', category: 'Specialized', desc: 'Optimized mineral ratios including magnesium and calcium for marine cultivation.', tag: 'Premium' }
    ];

    return (
        <div style={{ width: '100%', overflow: 'hidden', background: 'var(--color-dark)', color: 'var(--color-text)' }}>
            {/* HERO SECTION - Ultra-Premium Centered Apple Typography & Cinematic Video Background */}
            <section style={{
                position: 'relative',
                minHeight: '90vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                background: 'var(--color-dark)',
                paddingTop: '48px'
            }}>
                {/* Background Cinematic Videos (Cross-fading for ultra-smooth transition) */}
                <motion.video
                    key="video1"
                    autoPlay
                    loop
                    muted
                    playsInline
                    animate={{ opacity: activeVideo === 'video1' ? 0.38 : 0 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        zIndex: 0,
                        pointerEvents: 'none'
                    }}
                >
                    <source src="/textures/video1.mp4" type="video/mp4" />
                </motion.video>

                {video2Requested && (
                <motion.video
                    key="video2"
                    autoPlay
                    loop
                    muted
                    playsInline
                    initial={{ opacity: 0 }}
                    animate={{ opacity: activeVideo === 'video2' ? 0.38 : 0 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        zIndex: 0,
                        pointerEvents: 'none'
                    }}
                >
                    <source src="/textures/video2.mp4" type="video/mp4" />
                </motion.video>
                )}

                {/* Dark Vignette Overlay (Sinks video edges to pure black/light-gray for seamless scroll blending) */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'radial-gradient(circle at center, rgba(var(--color-dark-rgb), 0.2) 0%, var(--color-dark) 100%)',
                    zIndex: 1,
                    pointerEvents: 'none'
                }}></div>

                {/* Ambient gold glow behind text */}
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: 'min(90vw, 750px)',
                    height: 'min(90vw, 750px)',
                    background: 'radial-gradient(circle, rgba(191, 148, 86, 0.06) 0%, transparent 65%)',
                    zIndex: 2,
                    pointerEvents: 'none'
                }}></div>

                {/* Hero Content Overlay */}
                <div style={{
                    position: 'relative',
                    zIndex: 2,
                    maxWidth: '800px',
                    width: '100%',
                    margin: '0 auto',
                    padding: '0 24px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center'
                }}>
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        style={{
                            fontSize: '13px',
                            fontWeight: '600',
                            letterSpacing: '0.18em',
                            textTransform: 'uppercase',
                            color: 'var(--color-accent)',
                            marginBottom: '16px'
                        }}
                    >
                        Salt Manufacturer in Thoothukudi (Tuticorin)
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15, duration: 1.0, ease: [0.25, 1, 0.5, 1] }}
                        style={{
                            fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
                            lineHeight: '1.02',
                            letterSpacing: '-0.04em',
                            marginBottom: '22px',
                            fontFamily: 'var(--font-heading)',
                            fontWeight: '800',
                            color: 'var(--color-text)'
                        }}
                    >
                        Excellence in <br />
                        <span style={{
                            display: 'inline-block',
                            background: 'linear-gradient(135deg, var(--color-text) 0%, var(--color-text-muted) 50%, var(--color-accent) 100%)',
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>Every Grain.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 1.0 }}
                        style={{
                            fontSize: 'clamp(1.05rem, 2.2vw, 1.35rem)',
                            color: 'var(--color-text-muted)',
                            maxWidth: '600px',
                            marginBottom: '40px',
                            lineHeight: '1.45',
                            letterSpacing: '-0.015em'
                        }}
                    >
                        Ramesh Salt is a salt manufacturer and exporter in Thoothukudi (Tuticorin), Tamil Nadu, supplying solar-evaporated edible, industrial, pickling and aquaculture salt in bulk.
                    </motion.p>

                    {/* Premium CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.45, duration: 1.0 }}
                        style={{
                            display: 'flex',
                            gap: '24px',
                            alignItems: 'center'
                        }}
                    >
                        <Link to="/products" style={{ textDecoration: 'none' }}>
                            <motion.button
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => trackCTA('explore_products')}
                                style={{
                                    padding: '14px 30px',
                                    background: '#ffffff',
                                    color: '#000000',
                                    border: 'none',
                                    borderRadius: '26px',
                                    fontFamily: 'var(--font-body)',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    cursor: 'pointer',
                                    boxShadow: '0 8px 25px rgba(255, 255, 255, 0.12)',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                Explore Products
                            </motion.button>
                        </Link>

                        <Link to="/contact" style={{ textDecoration: 'none' }}>
                            <motion.span
                                whileHover={{ x: 3 }}
                                onClick={() => trackCTA('request_quote')}
                                style={{
                                    color: 'var(--color-accent)',
                                    fontFamily: 'var(--font-body)',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px'
                                }}
                            >
                                Request Quote <span style={{ fontSize: '1.1rem' }}>&rarr;</span>
                            </motion.span>
                        </Link>
                    </motion.div>
                </div>

                {/* Cinematic Ambient Toggle Pill */}
                <div style={{
                    position: 'absolute',
                    bottom: '24px',
                    right: '24px',
                    zIndex: 10,
                    display: 'flex',
                    gap: '4px',
                    background: 'rgba(29, 29, 31, 0.4)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    padding: '4px',
                    borderRadius: '20px',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
                }}>
                    <button
                        onClick={() => setActiveVideo('video1')}
                        style={{
                            padding: '6px 12px',
                            background: activeVideo === 'video1' ? 'rgba(255, 255, 255, 0.12)' : 'transparent',
                            color: activeVideo === 'video1' ? '#ffffff' : 'rgba(255, 255, 255, 0.5)',
                            border: 'none',
                            borderRadius: '16px',
                            fontSize: '11px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            fontFamily: 'var(--font-body)',
                            transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                            if (activeVideo !== 'video1') e.currentTarget.style.color = '#ffffff';
                        }}
                        onMouseLeave={(e) => {
                            if (activeVideo !== 'video1') e.currentTarget.style.color = 'rgba(255, 255, 255, 0.5)';
                        }}
                    >
                        Ambient I
                    </button>
                    <button
                        onClick={() => { setVideo2Requested(true); setActiveVideo('video2'); }}
                        style={{
                            padding: '6px 12px',
                            background: activeVideo === 'video2' ? 'rgba(255, 255, 255, 0.12)' : 'transparent',
                            color: activeVideo === 'video2' ? '#ffffff' : 'rgba(255, 255, 255, 0.5)',
                            border: 'none',
                            borderRadius: '16px',
                            fontSize: '11px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            fontFamily: 'var(--font-body)',
                            transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                            if (activeVideo !== 'video2') e.currentTarget.style.color = '#ffffff';
                        }}
                        onMouseLeave={(e) => {
                            if (activeVideo !== 'video2') e.currentTarget.style.color = 'rgba(255, 255, 255, 0.5)';
                        }}
                    >
                        Ambient II
                    </button>
                </div>
            </section>

            {/* BRAND STORY & CORE VALUES SHOWCASE (Apple-Style Immersive Narrative) */}
            <section style={{
                maxWidth: '1024px',
                margin: '0 auto',
                padding: '100px 24px',
                position: 'relative',
                zIndex: 2
            }}>
                <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        style={{
                            fontSize: '11px',
                            fontWeight: '600',
                            letterSpacing: '0.15em',
                            textTransform: 'uppercase',
                            color: 'var(--color-accent)',
                            marginBottom: '12px'
                        }}
                    >
                        Corporate Profile
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        style={{
                            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                            letterSpacing: '-0.03em',
                            color: 'var(--color-text)',
                            fontFamily: 'var(--font-heading)',
                            fontWeight: '700',
                            margin: '0 0 16px'
                        }}
                    >
                        A Legacy of Purity. Driven by Vision.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        style={{
                            fontSize: '15px',
                            color: 'var(--color-text-muted)',
                            maxWidth: '600px',
                            margin: '0 auto',
                            lineHeight: '1.6'
                        }}
                    >
                        For over a generation, Ramesh Salt has refined the natural gifts of the Indian Ocean, blending authentic solar craftsmanship with advanced chemical engineering to power global industries.
                    </motion.p>
                </div>

                {/* Apple-style Tab Navigation Bar */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: isMobile ? '8px' : '16px',
                    marginBottom: '40px',
                    borderBottom: '1px solid var(--color-glass-border)',
                    paddingBottom: '16px',
                    flexWrap: isMobile ? 'wrap' : 'nowrap'
                }}>
                    {[
                        { id: 'heritage', label: '📜 Our Heritage & Craft', num: '01' },
                        { id: 'ecological', label: '🌱 Ecological Evaporation', num: '02' },
                        { id: 'supply', label: '🌐 Global Supply Network', num: '03' }
                    ].map((tab) => {
                        const isActive = activeAboutTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveAboutTab(tab.id)}
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    color: isActive ? 'var(--color-text)' : 'var(--color-text-muted)',
                                    fontSize: isMobile ? '12px' : '14px',
                                    fontWeight: '600',
                                    cursor: 'pointer',
                                    padding: '8px 16px',
                                    fontFamily: 'var(--font-body)',
                                    position: 'relative',
                                    transition: 'color 0.3s ease',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px'
                                }}
                            >
                                <span style={{
                                    fontSize: '9px',
                                    fontWeight: '700',
                                    color: isActive ? 'var(--color-accent)' : 'rgba(var(--color-text-rgb), 0.35)',
                                    transition: 'color 0.3s ease'
                                }}>{tab.num}</span>
                                {tab.label}
                                {isActive && (
                                    <motion.div
                                        layoutId="aboutUnderline"
                                        style={{
                                            position: 'absolute',
                                            bottom: '-17px',
                                            left: 0,
                                            right: 0,
                                            height: '2px',
                                            background: 'var(--color-accent)',
                                            boxShadow: '0 0 10px var(--color-accent)'
                                        }}
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Tab Content Block */}
                <div style={{ minHeight: '380px', position: 'relative', overflow: 'hidden' }}>
                    <AnimatePresence mode="wait">
                        {activeAboutTab === 'heritage' && (
                            <motion.div
                                key="heritage"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.5 }}
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                                    gap: '30px',
                                    alignItems: 'center'
                                }}
                            >
                                {/* Left side: Narrative Copy */}
                                <div>
                                    <div style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '0.12em', color: 'var(--color-accent)', textTransform: 'uppercase', marginBottom: '12px' }}>Pillar 01 — Generations of Trust</div>
                                    <h3 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: '700', color: 'var(--color-text)', letterSpacing: '-0.03em', lineHeight: '1.2', marginBottom: '20px', fontFamily: 'var(--font-heading)' }}>
                                        Timeless solar mastery meeting modern chemical science.
                                    </h3>
                                    <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', lineHeight: '1.6', marginBottom: '24px' }}>
                                        Founded on the historic coastline of Thoothukudi (Tuticorin), the salt capital of South India, Ramesh Salt is built upon a deep respect for ocean mineral refinement. We have taken the centuries-old art of fractional solar panned evaporation and enhanced it with cutting-edge optical laser sorters, high-powered magnetic separators, and automated fluid-bed refiners to produce crystals of unmatched chemical purity.
                                    </p>
                                    <div style={{ display: 'flex', gap: '20px', borderTop: '1px solid var(--color-glass-border)', paddingTop: '20px' }}>
                                        <div>
                                            <div style={{ fontSize: '20px', fontWeight: '800', color: 'var(--color-text)', letterSpacing: '-0.02em' }}>1998</div>
                                            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '4px' }}>Established Legacy</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '20px', fontWeight: '800', color: 'var(--color-text)', letterSpacing: '-0.02em' }}>99.2% NaCl</div>
                                            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '4px' }}>Purity Standard</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Right side: Premium Corporate Stats Card */}
                                <div style={{
                                    background: 'var(--color-card-bg)',
                                    backdropFilter: 'blur(20px)',
                                    WebkitBackdropFilter: 'blur(20px)',
                                    border: '1px solid var(--color-card-border)',
                                    borderRadius: '24px',
                                    padding: '30px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '20px',
                                    boxShadow: '0 25px 50px var(--color-card-shadow)'
                                }}>
                                    <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--color-glass-border)', paddingBottom: '12px' }}>
                                        <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--color-text)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Corporate Credentials</span>
                                        <span style={{ fontSize: '10px', background: 'rgba(191, 148, 86, 0.1)', color: 'var(--color-accent)', padding: '3px 8px', borderRadius: '10px', fontWeight: '700' }}>Active Registry</span>
                                    </div>

                                    {[
                                        { name: 'Corporate Headquarters', val: 'Tuticorin, TN, India', desc: 'Center of Indian salt refinement' },
                                        { name: 'Core Refinery Systems', val: 'Laser Sorting & Fluidized Bed', desc: 'State-of-the-art particulate grading' },
                                        { name: 'Primary Markets Served', val: 'Chemical, B2B Food & Wellness', desc: 'Direct enterprise level distribution' },
                                        { name: 'Quality Commitment', val: 'PPM-Limit Compliance', desc: 'Custom parameters for global accounts' }
                                    ].map((metric, i) => (
                                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div>
                                                <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--color-text)' }}>{metric.name}</div>
                                                <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '2px' }}>{metric.desc}</div>
                                            </div>
                                            <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--color-accent)', textAlign: 'right' }}>{metric.val}</div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {activeAboutTab === 'ecological' && (
                            <motion.div
                                key="ecological"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.5 }}
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                                    gap: '30px',
                                    alignItems: 'center'
                                }}
                            >
                                {/* Left side: Narrative Copy */}
                                <div>
                                    <div style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '0.12em', color: 'var(--color-accent)', textTransform: 'uppercase', marginBottom: '12px' }}>Pillar 02 — Ecological Harmony</div>
                                    <h3 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: '700', color: 'var(--color-text)', letterSpacing: '-0.03em', lineHeight: '1.2', marginBottom: '20px', fontFamily: 'var(--font-heading)' }}>
                                        Harvested by wind and sun. Pure zero-carbon evaporation.
                                    </h3>
                                    <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', lineHeight: '1.6', marginBottom: '24px' }}>
                                        Our refining fields are a living ecosystem operating in perfect equilibrium with coastal environments. Sea water is concentrated entirely by solar radiation and thermal winds of the Gulf of Mannar. This natural crystallization preserves trace minerals while keeping our carbon footprint virtually zero, demonstrating that heavy industrial capacity can co-exist with nature.
                                    </p>
                                    <div style={{ display: 'flex', gap: '20px', borderTop: '1px solid var(--color-glass-border)', paddingTop: '20px' }}>
                                        <div>
                                            <div style={{ fontSize: '20px', fontWeight: '800', color: 'var(--color-text)', letterSpacing: '-0.02em' }}>100%</div>
                                            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '4px' }}>Solar Evaporated</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '20px', fontWeight: '800', color: 'var(--color-text)', letterSpacing: '-0.02em' }}>Zero Carbon</div>
                                            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '4px' }}>Evaporation Profile</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Right side: Premium Corporate Stats Card */}
                                <div style={{
                                    background: 'var(--color-card-bg)',
                                    backdropFilter: 'blur(20px)',
                                    WebkitBackdropFilter: 'blur(20px)',
                                    border: '1px solid var(--color-card-border)',
                                    borderRadius: '24px',
                                    padding: '30px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '20px',
                                    boxShadow: '0 25px 50px var(--color-card-shadow)'
                                }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--color-glass-border)', paddingBottom: '12px' }}>
                                        <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--color-text)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Ecological Indexes</span>
                                        <span style={{ fontSize: '10px', background: 'rgba(46, 204, 113, 0.1)', color: '#2ecc71', padding: '3px 8px', borderRadius: '10px', fontWeight: '700' }}>100% Sustainable</span>
                                    </div>

                                    {[
                                        { name: 'Core Energy Source', val: 'Direct Solar Thermal', desc: 'Excludes high-emission heating coils' },
                                        { name: 'Refining Fuel Index', val: 'Renewable Electric Grid', desc: 'Refining processes target carbon neutrality' },
                                        { name: 'Deep Sea Brine Integrity', val: 'Gulf of Mannar Currents', desc: 'Untouched by heavy urban runoffs' },
                                        { name: 'Ecological Footprint', val: 'Zero Wastewater', desc: 'Refined brine recycled within loop' }
                                    ].map((metric, i) => (
                                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div>
                                                <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--color-text)' }}>{metric.name}</div>
                                                <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '2px' }}>{metric.desc}</div>
                                            </div>
                                            <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--color-accent)', textAlign: 'right' }}>{metric.val}</div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {activeAboutTab === 'supply' && (
                            <motion.div
                                key="supply"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.5 }}
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                                    gap: '30px',
                                    alignItems: 'center'
                                }}
                            >
                                {/* Left side: Narrative Copy */}
                                <div>
                                    <div style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '0.12em', color: 'var(--color-accent)', textTransform: 'uppercase', marginBottom: '12px' }}>Pillar 03 — Global Supply Infrastructure</div>
                                    <h3 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: '700', color: 'var(--color-text)', letterSpacing: '-0.03em', lineHeight: '1.2', marginBottom: '20px', fontFamily: 'var(--font-heading)' }}>
                                        Port-adjacent refining for seamless international logistics.
                                    </h3>
                                    <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', lineHeight: '1.6', marginBottom: '24px' }}>
                                        Our refinery stands minutes away from the V.O. Chidambaranar Port in Tuticorin. This ultra-close proximity lets us manage an integrated container-loading supply line with absolute agility. Bulk crystals are packaged immediately in heavy-duty laminate bags and dispatched straight to container terminals, guaranteeing lightning-fast transit times for global B2B clients.
                                    </p>
                                    <div style={{ display: 'flex', gap: '20px', borderTop: '1px solid var(--color-glass-border)', paddingTop: '20px' }}>
                                        <div>
                                            <div style={{ fontSize: '20px', fontWeight: '800', color: 'var(--color-text)', letterSpacing: '-0.02em' }}>&lt; 15 Mins</div>
                                            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '4px' }}>Distance to Deep Port</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '20px', fontWeight: '800', color: 'var(--color-text)', letterSpacing: '-0.02em' }}>150 Tons</div>
                                            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '4px' }}>Daily Pack capacity</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Right side: Premium Corporate Stats Card */}
                                <div style={{
                                    background: 'var(--color-card-bg)',
                                    backdropFilter: 'blur(20px)',
                                    WebkitBackdropFilter: 'blur(20px)',
                                    border: '1px solid var(--color-card-border)',
                                    borderRadius: '24px',
                                    padding: '30px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '20px',
                                    boxShadow: '0 25px 50px var(--color-card-shadow)'
                                }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--color-glass-border)', paddingBottom: '12px' }}>
                                        <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--color-text)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Logistics Performance</span>
                                        <span style={{ fontSize: '10px', background: 'rgba(52, 152, 219, 0.1)', color: '#3498db', padding: '3px 8px', borderRadius: '10px', fontWeight: '700' }}>24/7 Operations</span>
                                    </div>

                                    {[
                                        { name: 'Port Proximity', val: 'V.O.C Port', desc: 'Direct container terminal access' },
                                        { name: 'Export Lead Time', val: 'Under 48 Hours', desc: 'From refinery floor to vessel' },
                                        { name: 'Container Logistics', val: 'Integrated Loading', desc: 'On-site stuffing and weighing' },
                                        { name: 'Global Reach', val: 'Worldwide Shipping', desc: 'Tier-1 maritime freight connectivity' }
                                    ].map((metric, i) => (
                                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div>
                                                <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--color-text)' }}>{metric.name}</div>
                                                <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '2px' }}>{metric.desc}</div>
                                            </div>
                                            <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--color-accent)', textAlign: 'right' }}>{metric.val}</div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>

            {/* PRODUCT RANGE - Modern cardless minimal grid */}
            <section style={{
                background: 'var(--color-dark-surface)',
                padding: '100px 24px'
            }}>
                <div style={{ maxWidth: '1024px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <span style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-accent)' }}>Signature Products</span>
                        <h2 style={{
                            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                            letterSpacing: '-0.03em',
                            marginTop: '10px',
                            color: 'var(--color-text)',
                            fontFamily: 'var(--font-heading)',
                            fontWeight: '700'
                        }}>
                            Designed for Industry.
                        </h2>
                    </div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                            gap: '30px'
                        }}
                    >
                        {products.map((product, i) => (
                            <motion.div
                                key={i}
                                variants={itemVariants}
                                whileHover={{ y: -5 }}
                                style={{
                                    padding: '30px',
                                    background: 'var(--color-dark)',
                                    borderRadius: '24px',
                                    border: '1px solid var(--color-glass-border)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                    minHeight: '260px',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = 'var(--color-accent)';
                                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(191, 148, 86, 0.08)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = 'var(--color-glass-border)';
                                    e.currentTarget.style.boxShadow = 'none';
                                }}
                            >
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                        <span style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-muted)' }}>{product.category}</span>
                                        <span style={{ fontSize: '9px', fontWeight: '700', textTransform: 'uppercase', padding: '3px 8px', borderRadius: '10px', background: 'rgba(191, 148, 86, 0.1)', color: 'var(--color-accent)' }}>{product.tag}</span>
                                    </div>
                                    <h3 style={{ fontSize: '18px', color: 'var(--color-text)', marginBottom: '10px', fontFamily: 'var(--font-heading)', fontWeight: '600' }}>{product.name}</h3>
                                    <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', lineHeight: '1.6' }}>{product.desc}</p>
                                </div>

                                <div style={{ marginTop: '20px' }}>
                                    <Link to="/products" style={{ textDecoration: 'none', fontSize: '12px', fontWeight: '600', color: 'var(--color-accent)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        Learn More <span>&rarr;</span>
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* SOLAR EVAPORATION OPERATIONS - Premium 2D Bento Showcase */}
            <section style={{
                position: 'relative',
                background: 'var(--color-dark)',
                padding: '100px 0'
            }}>
                <div style={{ maxWidth: '1024px', margin: '0 auto', padding: '0 24px', marginBottom: '50px' }}>
                    <div style={{ textAlign: 'center' }}>
                        <span style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-accent)' }}>Refinery Fields</span>
                        <h2 style={{
                            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                            letterSpacing: '-0.03em',
                            marginTop: '10px',
                            color: 'var(--color-text)',
                            fontFamily: 'var(--font-heading)',
                            fontWeight: '700'
                        }}>
                            Solar Evaporation Fields
                        </h2>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', maxWidth: '540px', margin: '15px auto 0', lineHeight: 1.6 }}>
                            A high-definition overview of our Tuticorin solar crystallizers, operating under direct thermal winds and meticulous salinity controls.
                        </p>
                    </div>
                </div>

                {/* Premium 2D Operations Card with HUD Telemetry overlay */}
                <div style={{
                    width: '100%',
                    maxWidth: '1024px',
                    margin: '0 auto',
                    padding: '0 24px',
                    position: 'relative'
                }}>
                    <div style={{
                        position: 'relative',
                        borderRadius: '28px',
                        overflow: 'hidden',
                        height: '520px',
                        border: '1px solid var(--color-glass-border)',
                        boxShadow: '0 30px 60px var(--color-card-shadow)',
                        backgroundImage: 'url(https://commons.wikimedia.org/wiki/Special:FilePath/Salt_Pans_of_Tuticorin_2.jpg)',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                    }}>
                        {/* Dark Gradient Overlay */}
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 60%, rgba(0,0,0,0.4) 100%)'
                        }}></div>

                        {/* Operations HUD Card absolute overlay */}
                        <div style={{
                            position: 'absolute',
                            bottom: '30px',
                            left: isMobile ? '20px' : '30px',
                            right: isMobile ? '20px' : 'auto',
                            background: 'var(--color-card-bg)',
                            backdropFilter: 'saturate(180%) blur(20px)',
                            WebkitBackdropFilter: 'saturate(180%) blur(20px)',
                            padding: '28px',
                            borderRadius: '24px',
                            border: '1px solid var(--color-card-border)',
                            boxShadow: '0 15px 35px var(--color-card-shadow)',
                            maxWidth: isMobile ? '100%' : '320px'
                        }}>
                            <h3 style={{ margin: '0 0 6px', color: 'var(--color-text)', fontSize: '16px', fontFamily: 'var(--font-heading)', fontWeight: '600', letterSpacing: '-0.015em' }}>
                                Active Operations: Field 4
                            </h3>
                            <div style={{ display: 'flex', gap: '15px', fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '16px' }}>
                                <span>☀️ 32°C</span>
                                <span>💧 24° Be</span>
                                <span>💨 12 km/h</span>
                            </div>
                            <div style={{
                                fontSize: '11px',
                                color: '#2ecc71',
                                fontWeight: '700',
                                letterSpacing: '0.06em',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px'
                            }}>
                                <span style={{
                                    display: 'block',
                                    width: '8px',
                                    height: '8px',
                                    background: '#2ecc71',
                                    borderRadius: '50%',
                                    boxShadow: '0 0 8px #2ecc71'
                                }} />
                                REAL-TIME HARVEST ACTIVE
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA SECTION - Apple-Style Minimal Call to Action */}
            <section style={{
                maxWidth: '1024px',
                margin: '0 auto',
                padding: '120px 24px',
                textAlign: 'center'
            }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    style={{
                        background: 'linear-gradient(135deg, var(--color-card-bg) 0%, var(--color-dark-surface) 100%)',
                        border: '1px solid var(--color-glass-border)',
                        borderRadius: '28px',
                        padding: isMobile ? '50px 24px' : '80px 40px',
                        backdropFilter: 'blur(20px)',
                        boxShadow: '0 30px 60px var(--color-card-shadow)'
                    }}
                >
                    <h2 style={{
                        fontSize: 'clamp(1.8rem, 4vw, 3.2rem)',
                        letterSpacing: '-0.04em',
                        marginBottom: '15px',
                        color: 'var(--color-text)',
                        fontFamily: 'var(--font-heading)',
                        fontWeight: '700'
                    }}>
                        Scale Your Production Purity.
                    </h2>

                    <p style={{
                        fontSize: 'clamp(0.95rem, 2vw, 1.15rem)',
                        color: 'var(--color-text-muted)',
                        marginBottom: '35px',
                        maxWidth: '520px',
                        margin: '0 auto 35px',
                        lineHeight: 1.6
                    }}>
                        Contact our sales and logistics team to establish a high-purity supply channel tailored to your specific PPM limits.
                    </p>

                    <Link to="/contact" style={{ textDecoration: 'none' }}>
                        <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => trackCTA('cta_contact')}
                            style={{
                                padding: '14px 32px',
                                background: '#ffffff',
                                color: '#000000',
                                border: 'none',
                                borderRadius: '26px',
                                fontSize: '15px',
                                fontWeight: '600',
                                cursor: 'pointer',
                                fontFamily: 'var(--font-body)',
                                boxShadow: '0 8px 30px rgba(255, 255, 255, 0.1)',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            Request Official Quote
                        </motion.button>
                    </Link>
                </motion.div>
            </section>
        </div>
    );
};

export default Home;
