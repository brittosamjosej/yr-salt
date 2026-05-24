import { motion } from 'framer-motion';
import ProcessTimeline from '../components/ProcessTimeline';
import QualityAnalytics from '../components/QualityAnalytics';
import useMobile from '../hooks/useMobile';

const Section = ({ title, children, align = 'left', image }) => {
    const isMobile = useMobile();

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            style={{
                padding: isMobile ? '40px 24px' : '80px 48px',
                maxWidth: '1024px',
                margin: '0 auto',
                textAlign: isMobile ? 'center' : align,
                display: 'flex',
                flexDirection: isMobile ? 'column-reverse' : (align === 'left' ? 'row' : 'row-reverse'),
                alignItems: 'center',
                gap: '40px'
            }}
        >
            <div style={{ flex: 1.2 }}>
                <h2 style={{
                    fontSize: isMobile ? '24px' : '32px',
                    marginBottom: '20px',
                    color: 'var(--color-text)',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: '700',
                    letterSpacing: '-0.02em'
                }}>
                    {title}
                </h2>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '14px', lineHeight: '1.6', letterSpacing: '-0.01em' }}>
                    {children}
                </div>
            </div>
            
            <div style={{
                flex: 1,
                width: '100%',
                minHeight: '280px',
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                border: '1px solid rgba(255, 255, 255, 0.08)'
            }}>
                {image ? (
                    <img
                        src={image}
                        alt={title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: '280px' }}
                        onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.style.background = 'rgba(255,255,255,0.02)'; }}
                    />
                ) : (
                    <div style={{ width: '100%', height: '100%', minHeight: '280px', background: 'rgba(255,255,255,0.02)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ color: 'var(--color-text-muted)' }}>Image: {title}</span>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

const About = () => {
    const isMobile = useMobile();

    const schemaData = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "AboutPage",
                "@id": "https://www.rameshsalt.com/about",
                "url": "https://www.rameshsalt.com/about",
                "name": "About Ramesh Salt | Manufacturing Legacy & Protocols",
                "description": "Learn about the sixty years of salt crystallization history and industrial supply legacy of Ramesh Salt in Tuticorin, India.",
                "mainEntity": {
                    "@type": "LocalBusiness",
                    "name": "Ramesh Salt Factory",
                    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Salt_Pans_of_Tuticorin_2.jpg",
                    "telephone": "+91-9500117144",
                    "email": "rameshsalttrader@gmail.com",
                    "address": {
                        "@type": "PostalAddress",
                        "streetAddress": "A25, Sami Nager, Mullakadu",
                        "addressLocality": "Thoothukudi",
                        "addressRegion": "Tamil Nadu",
                        "postalCode": "628005",
                        "addressCountry": "IN"
                    },
                    "geo": {
                        "@type": "GeoCoordinates",
                        "latitude": 8.7642,
                        "longitude": 78.1348
                    }
                }
            }
        ]
    };

    return (
        <div style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--color-dark)', color: 'var(--color-text)' }}>
            <script type="application/ld+json">
                {JSON.stringify(schemaData)}
            </script>

            {/* Page Header */}
            <div style={{ textAlign: 'center', padding: '60px 24px 40px' }}>
                <span style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-accent)' }}>Legacy & Protocol</span>
                <motion.h1
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{
                        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                        marginBottom: '15px',
                        fontFamily: 'var(--font-heading)',
                        fontWeight: '800',
                        letterSpacing: '-0.035em'
                    }}
                >
                    Manufacturing <span style={{
                        display: 'inline-block',
                        background: 'linear-gradient(135deg, var(--color-text) 0%, var(--color-text-muted) 60%, var(--color-accent) 100%)',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>Legacy</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    style={{ maxWidth: '580px', margin: '0 auto 50px', color: 'var(--color-text-muted)', fontSize: '14px', lineHeight: '1.6' }}
                >
                    Pioneering solar brine crystallization standards in Tuticorin since 1965, blending artisanal coastal evaporation with modern chemical analytics.
                </motion.p>
            </div>

            {/* Scientific Purity Bento Block - Quality Analytics and Scientific Limits card */}
            <div style={{ maxWidth: '1024px', margin: '0 auto 60px', padding: '0 24px' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : '1.1fr 1.3fr',
                    gap: '24px',
                    marginBottom: '60px'
                }}>
                    {/* Scientific Purity Specifications Card (Replaced MolecularView) */}
                    <div style={{
                        background: 'var(--color-card-bg)',
                        backdropFilter: 'saturate(180%) blur(20px)',
                        WebkitBackdropFilter: 'saturate(180%) blur(20px)',
                        borderRadius: '28px',
                        padding: '40px',
                        border: '1px solid var(--color-card-border)',
                        boxShadow: '0 20px 40px var(--color-card-shadow)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-start',
                        alignSelf: 'start'
                    }}>
                        {/* Premium Purity Indicator Badge */}
                        <div style={{
                            alignSelf: 'flex-start',
                            background: 'rgba(191, 148, 86, 0.08)',
                            border: '1px solid rgba(191, 148, 86, 0.25)',
                            borderRadius: '12px',
                            padding: '6px 14px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            marginBottom: '20px',
                            fontSize: '11px',
                            fontWeight: '600',
                            letterSpacing: '0.04em',
                            textTransform: 'uppercase',
                            color: 'var(--color-accent)'
                        }}>
                            <motion.span
                                animate={{ opacity: [0.4, 1, 0.4] }}
                                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                                style={{
                                    display: 'inline-block',
                                    width: '6px',
                                    height: '6px',
                                    borderRadius: '50%',
                                    background: 'var(--color-accent)',
                                    boxShadow: '0 0 8px var(--color-accent)'
                                }}
                            />
                            Grade: 99.2% Pure NaCl
                        </div>

                        <span style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: '12px' }}>Laboratory Thresholds</span>
                        <h3 style={{ fontSize: '22px', fontFamily: 'var(--font-heading)', fontWeight: '700', color: 'var(--color-text)', marginBottom: '15px', letterSpacing: '0.01em' }}>Purity Parameters</h3>
                        <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', lineHeight: '1.5', marginBottom: '20px' }}>
                            We strictly verify all mineral crystallizations inside laboratory testing bays to ensure alignment with heavy-duty chemical applications and global food standards.
                        </p>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '0px' }}>
                            <li style={{ display: 'flex', gap: '10px', fontSize: '13px' }}>
                                <span style={{ color: 'var(--color-accent)', fontWeight: 'bold' }}>•</span>
                                <div>
                                    <strong style={{ color: 'var(--color-text)' }}>Calcium & Magnesium Limits</strong>
                                    <p style={{ color: 'var(--color-text-muted)', fontSize: '11px', marginTop: '2px' }}>Magnesium kept below 0.04% and Calcium below 0.08% to prevent scaling and bitter taste profiles.</p>
                                </div>
                            </li>
                            <li style={{ display: 'flex', gap: '10px', fontSize: '13px' }}>
                                <span style={{ color: 'var(--color-accent)', fontWeight: 'bold' }}>•</span>
                                <div>
                                    <strong style={{ color: 'var(--color-text)' }}>Low PPM Electrolyte Driving</strong>
                                    <p style={{ color: 'var(--color-text-muted)', fontSize: '11px', marginTop: '2px' }}>Raw material specifically optimized for textile dyeing fixation baths, soap, and electrolysis.</p>
                                </div>
                            </li>
                            <li style={{ display: 'flex', gap: '10px', fontSize: '13px' }}>
                                <span style={{ color: 'var(--color-accent)', fontWeight: 'bold' }}>•</span>
                                <div>
                                    <strong style={{ color: 'var(--color-text)' }}>Crystalline Insoluble Index</strong>
                                    <p style={{ color: 'var(--color-text-muted)', fontSize: '11px', marginTop: '2px' }}>Guaranteed under 0.05% to eliminate vat sediment, enabling ultra-fast granule dissolution.</p>
                                </div>
                            </li>
                        </ul>

                        {/* Anchored Premium Lab Sub-footer */}
                        <div style={{
                            marginTop: '24px',
                            paddingTop: '20px',
                            borderTop: '1px solid var(--color-glass-border)',
                            fontSize: '11px',
                            color: 'var(--color-text-muted)',
                            lineHeight: '1.6',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px'
                        }}>
                            <span style={{ color: 'var(--color-accent)', fontWeight: '600', textTransform: 'uppercase', fontSize: '9px', letterSpacing: '0.05em' }}>Verification Protocol</span>
                            <span>Batches are analyzed via vacuum ICP spectroscopy in regional laboratories to guarantee exact chemical thresholds for global cargo shipments.</span>
                        </div>
                    </div>

                    {/* Quality Analytics Charts */}
                    <div>
                        <QualityAnalytics />
                    </div>
                </div>
            </div>

            {/* Informative Text Sections */}
            <div style={{ background: 'var(--color-dark-surface)', padding: '40px 0' }}>
                <Section title="Quality Manufacturing & Export" image="https://commons.wikimedia.org/wiki/Special:FilePath/Salt_Pans_of_Tuticorin_2.jpg">
                    <p style={{ marginBottom: '15px' }}>
                        We operate premium salt crystallization fields along the Tuticorin coast. By capturing clean ocean water and employing weeks of solar evaporation, our facility produces high-grade edible and industrial salts.
                    </p>
                    <p style={{ marginBottom: '15px' }}>
                        From high-flow table varieties to specialized Celtic Sea Salt and Aquaculture formulas, our production satisfies custom PPM limitations for food preservation, cattle feed, and water demineralization.
                    </p>
                    <p>
                        Our logistics proximity to the deepwater port at Tuticorin enables quick container block bookings and secure international freights.
                    </p>
                </Section>
            </div>

            <Section title="Diverse Product Portfolio" align="right" image="https://commons.wikimedia.org/wiki/Special:FilePath/Salt_factory,_Middlewich_(2).jpg">
                <p style={{ marginBottom: '15px' }}>
                    Our facility operates triple-washed and dewatering centrifuge systems to produce a broad portfolio that supports exact industrial and chemical tolerances.
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px' }}><span style={{ color: 'var(--color-accent)' }}>✓</span> Free Flow Fine Salt & Ultra-Fine Powder (tanning, pottery, soap)</li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px' }}><span style={{ color: 'var(--color-accent)' }}>✓</span> Celtic Sea Salt rich in Magnesium/Potassium electrolytes for body hydration</li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px' }}><span style={{ color: 'var(--color-accent)' }}>✓</span> Superior crystal & free-flow Pickling Salt for uniform seasonings & kitchen blending</li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px' }}><span style={{ color: 'var(--color-accent)' }}>✓</span> Heavy-Load packaging configurations: 25kg, 50kg, and Jumbo Bags</li>
                </ul>
            </Section>

            {/* Timeline Section */}
            <div style={{ background: 'var(--color-dark-surface)', padding: '20px 0' }}>
                <ProcessTimeline />
            </div>

            <div style={{ maxWidth: '1024px', margin: '0 auto' }}>
                <Section title="Our Promise" image="https://commons.wikimedia.org/wiki/Special:FilePath/Salt_crystals_on_the_hand.jpg">
                    <p>
                        Purity above all. Whether supplying a professional kitchen or feeding an industrial chemical refinery, Ramesh Salt delivers uncompromised consistency backed by sixty years of regional trust.
                    </p>
                </Section>
            </div>

        </div>
    );
};

export default About;
