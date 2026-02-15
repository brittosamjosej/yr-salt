import { motion } from 'framer-motion';
import useMobile from '../hooks/useMobile';

const Bar = ({ label, value, max, color, delay }) => (
    <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#ccc' }}>
            <span>{label}</span>
            <span>{value}</span>
        </div>
        <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
            <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${(parseFloat(value) / max) * 100}%` }}
                transition={{ duration: 1.5, delay: delay, ease: "easeOut" }}
                style={{ height: '100%', background: color, borderRadius: '4px' }}
            />
        </div>
    </div>
);

const QualityAnalytics = () => {
    const isMobile = useMobile();

    return (
        <div style={{
            background: 'linear-gradient(145deg, #1a2a3a 0%, #0d1520 100%)',
            borderRadius: '20px',
            padding: isMobile ? '1.5rem' : '3rem',
            border: '1px solid rgba(255,255,255,0.05)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
            maxWidth: '1000px',
            margin: '0 auto'
        }}>
            <div style={{ display: 'flex', gap: isMobile ? '2rem' : '4rem', flexWrap: 'wrap', flexDirection: isMobile ? 'column' : 'row' }}>
                {/* Header */}
                <div style={{ flex: 1, minWidth: isMobile ? '100%' : '300px' }}>
                    <h3 style={{ fontSize: isMobile ? '1.5rem' : '2rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>
                        Scientific <span style={{ color: 'white' }}>Purity</span>
                    </h3>
                    <p style={{ color: '#aaa', lineHeight: '1.6', marginBottom: '2rem' }}>
                        Our triple-refining process achieves chemical purity that exceeds international food safety standards. We consistently monitor limits for heavy metals and insoluble matter.
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '10px', textAlign: 'center' }}>
                            <div style={{ fontSize: isMobile ? '1.5rem' : '2rem', fontWeight: 'bold', color: 'var(--color-accent)' }}>99.2%</div>
                            <div style={{ fontSize: '0.8rem', color: '#888' }}>NaCl CONTENT</div>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '10px', textAlign: 'center' }}>
                            <div style={{ fontSize: isMobile ? '1.5rem' : '2rem', fontWeight: 'bold', color: '#4caf50' }}>&lt; 0.2%</div>
                            <div style={{ fontSize: '0.8rem', color: '#888' }}>MOISTURE</div>
                        </div>
                    </div>
                </div>

                {/* Charts */}
                <div style={{
                    flex: 1.2,
                    minWidth: isMobile ? '100%' : '300px',
                    borderLeft: isMobile ? 'none' : '1px solid rgba(255,255,255,0.1)',
                    borderTop: isMobile ? '1px solid rgba(255,255,255,0.1)' : 'none',
                    paddingLeft: isMobile ? '0' : '2rem',
                    paddingTop: isMobile ? '2rem' : '0'
                }}>
                    <h4 style={{ marginBottom: '2rem', color: 'white', letterSpacing: '1px' }}>COMPARATIVE ANALYSIS</h4>

                    <Bar label="Sodium Chloride (NaCl) - Ramesh Salt" value="99.2%" max={100} color="var(--color-primary)" delay={0.2} />
                    <Bar label="Sodium Chloride (NaCl) - Standard Market" value="96.5%" max={100} color="#555" delay={0.3} />

                    <div style={{ height: '1rem' }}></div>

                    <Bar label="Whiteness Index - Ramesh Salt" value="98.0" max={100} color="var(--color-accent)" delay={0.5} />
                    <Bar label="Whiteness Index - Unrefined" value="82.0" max={100} color="#555" delay={0.6} />

                    <div style={{ height: '1rem' }}></div>

                    <Bar label="Insoluble Matter - Ramesh Salt" value="0.03%" max={1} color="#4caf50" delay={0.8} />
                    {/* Scale adjusted visually for small values */}
                </div>
            </div>

            <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#555', flexDirection: isMobile ? 'column' : 'row', gap: isMobile ? '0.5rem' : '0' }}>
                <span>*Tested via IS 253:2014 Method</span>
                <span>Lab Certified: ISO/IEC 17025</span>
            </div>
        </div>
    );
};

export default QualityAnalytics;
