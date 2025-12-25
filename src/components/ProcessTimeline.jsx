import { motion } from 'framer-motion';

const steps = [
    {
        id: 1,
        title: 'Solar Evaporation',
        desc: 'Pristine sea water is pumped into high-salinity reservoirs. Over weeks, natural sun and wind evaporation concentrate the brine to 25° Baumé.',
        icon: '☀️',
        detail: 'Location: Thoothukudi Coastal Pans'
    },
    {
        id: 2,
        title: 'Crystal Harvesting',
        desc: 'Once the salt crystallizes, it is mechanically harvested ensuring minimal soil contamination. The raw salt is then heaped for natural draining.',
        icon: '🚜',
        detail: 'Method: Mechanical & Manual'
    },
    {
        id: 3,
        title: 'Triple Washing System',
        desc: 'The raw salt undergoes a rigorous 3-stage washing process using saturated brine to remove magnesium, calcium, and insoluble impurities.',
        icon: '💧',
        detail: 'Result: 98%+ Purity'
    },
    {
        id: 4,
        title: 'Centrifuge Dewatering',
        desc: 'High-speed centrifuges reduce moisture content to below 3.5%, preparing the salt for efficient drying and grinding.',
        icon: '⚙️',
        detail: 'Speed: 1200 RPM'
    },
    {
        id: 5,
        title: 'Fluidized Bed Drying',
        desc: 'Hot air drying at 120°C ensures complete moisture removal (to <0.2%) and sterilizes the salt for safety.',
        icon: '🔥',
        detail: 'Temp: 120°C'
    },
    {
        id: 6,
        title: 'Laser Sorting & Iodization',
        desc: 'Optical sorters remove any remaining discolored particles. Potassium Iodate is sprayed for uniform fortification (30ppm).',
        icon: '⚗️',
        detail: 'Tech: Optical Sorting'
    },
    {
        id: 7,
        title: 'Automated Packing',
        desc: 'Final product is weighed and packed into moisture-resistant laminate bags (1kg, 25kg, 50kg) via automated Form-Fill-Seal machines.',
        icon: '📦',
        detail: 'Output: 150 tons/day'
    }
];

import useMobile from '../hooks/useMobile';

const ProcessTimeline = () => {
    const isMobile = useMobile();

    return (
        <div style={{ padding: isMobile ? '3rem 1rem' : '6rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', fontSize: isMobile ? '1.8rem' : '2.5rem', marginBottom: '1rem' }}>
                The <span style={{ color: 'var(--color-primary)' }}>Purity</span> Protocol
            </h2>
            <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '5rem', maxWidth: '700px', margin: '0 auto 5rem', fontSize: isMobile ? '0.9rem' : '1rem' }}>
                From the Indian Ocean to your table, every step is monitored for quality and consistency.
            </p>

            <div style={{ position: 'relative' }}>
                {/* Vertical Line - Hidden on Mobile or moved to side */}
                <div style={{
                    position: 'absolute',
                    left: isMobile ? '20px' : '50%',
                    transform: 'translateX(-50%)',
                    width: '2px',
                    height: '100%',
                    background: 'linear-gradient(to bottom, transparent, var(--color-accent), transparent)',
                }}></div>

                {steps.map((step, index) => (
                    <motion.div
                        key={step.id}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        style={{
                            display: 'flex',
                            justifyContent: isMobile ? 'flex-start' : (index % 2 === 0 ? 'flex-end' : 'flex-start'),
                            position: 'relative',
                            marginBottom: '5rem',
                            paddingLeft: isMobile ? '50px' : '0'
                        }}
                    >
                        {/* Center Node */}
                        <div style={{
                            position: 'absolute',
                            left: isMobile ? '20px' : '50%',
                            transform: 'translateX(-50%)',
                            width: isMobile ? '40px' : '50px',
                            height: isMobile ? '40px' : '50px',
                            background: 'var(--color-dark)',
                            border: '2px solid var(--color-accent)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 2,
                            fontSize: isMobile ? '1.2rem' : '1.5rem',
                            boxShadow: '0 0 20px rgba(255, 215, 0, 0.2)'
                        }}>
                            {step.icon}
                        </div>

                        {/* Content Card */}
                        <div style={{
                            width: isMobile ? '100%' : '42%',
                            background: 'rgba(255,255,255,0.03)',
                            padding: '2rem',
                            borderRadius: '15px',
                            border: '1px solid rgba(255,255,255,0.05)',
                            borderLeft: isMobile ? '4px solid var(--color-primary)' : (index % 2 !== 0 ? '4px solid var(--color-primary)' : '1px solid rgba(255,255,255,0.05)'),
                            borderRight: isMobile ? '1px solid rgba(255,255,255,0.05)' : (index % 2 === 0 ? '4px solid var(--color-primary)' : '1px solid rgba(255,255,255,0.05)'),
                            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                            marginLeft: isMobile ? '0' : (index % 2 !== 0 ? '58%' : '0'),
                            marginRight: isMobile ? '0' : (index % 2 === 0 ? '58%' : '0'),
                            textAlign: isMobile ? 'left' : (index % 2 === 0 ? 'right' : 'left'),
                            position: 'relative'
                        }}>
                            <span style={{
                                position: 'absolute',
                                top: '-15px',
                                right: isMobile ? 'auto' : (index % 2 === 0 ? '20px' : 'auto'),
                                left: isMobile ? '20px' : (index % 2 !== 0 ? '20px' : 'auto'),
                                background: 'var(--color-accent)',
                                color: 'var(--color-dark)',
                                padding: '5px 10px',
                                fontSize: '0.8rem',
                                fontWeight: 'bold',
                                borderRadius: '15px'
                            }}>
                                STEP {step.id}
                            </span>

                            <h3 style={{ color: 'var(--color-secondary)', marginBottom: '1rem', fontSize: '1.4rem' }}>{step.title}</h3>
                            <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', lineHeight: '1.6' }}>{step.desc}</p>

                            <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                                <small style={{ color: 'var(--color-primary)', letterSpacing: '1px', textTransform: 'uppercase' }}>{step.detail}</small>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default ProcessTimeline;
