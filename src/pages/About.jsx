import { motion } from 'framer-motion';
import ProcessTimeline from '../components/ProcessTimeline';
import HoloCert from '../components/HoloCert';
import QualityAnalytics from '../components/QualityAnalytics';
import useMobile from '../hooks/useMobile';

const Section = ({ title, children, align = 'left', image }) => {
    const isMobile = useMobile();

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
            style={{
                padding: isMobile ? '2rem 1rem' : '4rem 2rem',
                maxWidth: '1200px',
                margin: '0 auto',
                textAlign: isMobile ? 'center' : align,
                display: 'flex',
                flexDirection: isMobile ? 'column-reverse' : (align === 'left' ? 'row' : 'row-reverse'),
                alignItems: 'center',
                gap: '2rem',
                flexWrap: 'wrap'
            }}
        >
            <div style={{ flex: 1 }}>
                <h2 style={{ fontSize: isMobile ? '2rem' : '2.5rem', marginBottom: '1.5rem', color: 'var(--color-primary)' }}>{title}</h2>
                {children}
            </div>
            <div style={{ flex: 1, width: '100%', minHeight: '300px', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}>
                {image ? (
                    <img
                        src={image}
                        alt={title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: '300px' }}
                        onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.style.background = 'rgba(255,255,255,0.05)'; }}
                    />
                ) : (
                    <div style={{ width: '100%', height: '100%', minHeight: '300px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ color: 'var(--color-text-muted)' }}>Image: {title}</span>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

const About = () => {
    return (
        <div style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--color-dark)' }}>

            {/* Hero */}
            <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{ fontSize: '3.5rem', marginBottom: '1rem' }}
                >
                    Manufacturing <span style={{ color: 'var(--color-accent)' }}>Legacy</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--color-text-muted)', marginBottom: '3rem' }}
                >
                    Pioneering the salt industry in Tuticorin since 1965.
                </motion.p>

                {/* Advanced Analytics */}
                <QualityAnalytics />
            </div>

            <Section title="Quality Manufacturing & Export" image="https://commons.wikimedia.org/wiki/Special:FilePath/Salt_Pans_of_Tuticorin_2.jpg">
                <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '1rem' }}>
                    We are the quality salt Manufacturers and Exporters in Tuticorin. Our facility produces a wide range of premium salt products extracted from the pristine waters along the Tuticorin coast.
                </p>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '1rem' }}>
                    From free flow fine salt to specialized products like Celtic Sea Salt and Aquaculture Salt, our extensive product line serves diverse industries including food processing, pharmaceuticals, textile dyeing, and chemical manufacturing.
                </p>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
                    Our products are trusted globally for their purity, consistency, and versatility across multiple applications.
                </p>
            </Section>

            <Section title="Diverse Product Portfolio" align="right" image="https://commons.wikimedia.org/wiki/Special:FilePath/Salt_factory,_Middlewich_(2).jpg">
                <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '1rem' }}>
                    Our state-of-the-art production facility manufactures a comprehensive range of salt products to meet the exact needs of our diverse clientele across food processing, industrial, and specialized sectors.
                </p>
                <ul style={{ marginTop: '1rem', listStyle: 'none' }}>
                    <li style={{ marginBottom: '0.5rem' }}>✓ Free Flow Fine Salt & Powder Salt</li>
                    <li style={{ marginBottom: '0.5rem' }}>✓ Celtic Sea Salt & Crystal Salt</li>
                    <li style={{ marginBottom: '0.5rem' }}>✓ Non-Iodised Varieties for Industrial Use</li>
                    <li style={{ marginBottom: '0.5rem' }}>✓ Aquaculture Salt & Pickling Salt</li>
                    <li style={{ marginBottom: '0.5rem' }}>✓ Low PPM Salt for Textile Dyeing</li>
                </ul>
            </Section>

            <div style={{ marginTop: '2rem', marginBottom: '2rem' }}>
                <ProcessTimeline />
            </div>

            <HoloCert />

            <Section title="Our Promise" image="https://commons.wikimedia.org/wiki/Special:FilePath/Salt_crystals_on_the_hand.jpg">
                <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
                    We believe in purity above all. Whether it's for your kitchen or your factory, Ramesh Salt delivers uncompromised quality, backed by decades of expertise and trust.
                </p>
            </Section>

        </div>
    );
};

export default About;
