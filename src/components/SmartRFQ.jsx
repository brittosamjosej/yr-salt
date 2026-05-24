import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
    {
        id: 'product',
        question: "What type of salt do you require?",
        options: [
            { label: 'Free Flow Fine Salt (Edible)', value: 'fine_edible', impact: 1 },
            { label: 'Free Flow Fine Salt (Industrial)', value: 'fine_industrial', impact: 0 },
            { label: 'Celtic Sea Salt (Artisanal)', value: 'celtic', impact: 3 },
            { label: 'Non-Iodised Crystal Salt', value: 'crystal', impact: -2 },
            { label: 'Aquaculture Mineral Salt', value: 'aquaculture', impact: 2 },
            { label: 'High-Density Pickling Salt', value: 'pickling', impact: 1 }
        ]
    },
    {
        id: 'volume',
        question: "Estimated Shipment Tonnage?",
        options: [
            { label: 'Trial Consignment (27 MT)', value: 'trial', impact: 3 },
            { label: 'Standard FCL (1-5 Containers)', value: 'standard', impact: 0 },
            { label: 'Bulk Contract (> 200 MT)', value: 'bulk', impact: -3 }
        ]
    },
    {
        id: 'packaging',
        question: "Preferred Packaging Format?",
        options: [
            { label: '1 Kg Retail Packets', value: '1kg', impact: 4 },
            { label: '25 / 50 Kg PP Bags', value: '50kg', impact: 0 },
            { label: '1 Ton Jumbo Bags', value: 'jumbo', impact: -2 }
        ]
    }
];

const SmartRFQ = () => {
    const [step, setStep] = useState(0);
    const [selections, setSelections] = useState({});
    const [leadTime, setLeadTime] = useState(14); // Base shipping lead days
    const [status, setStatus] = useState(null); // null | 'submitting' | 'success'

    const handleSelect = (option) => {
        const currentField = steps[step].id;
        const newSelections = { ...selections, [currentField]: option.label };
        setSelections(newSelections);
        setLeadTime(prev => Math.max(7, prev + option.impact));

        if (step < steps.length - 1) {
            setStep(step + 1);
        } else {
            setStep('review');
        }
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        setStatus('submitting');
        
        // Simulate premium PDF compilation and API post
        setTimeout(() => {
            if (window.gtag) {
                window.gtag('event', 'generate_lead', {
                    method: 'smart_rfq',
                    product_choice: selections.product
                });
            }
            setStatus('success');
        }, 1500);
    };

    return (
        <div style={{
            background: 'var(--color-card-bg)',
            backdropFilter: 'saturate(180%) blur(20px)',
            WebkitBackdropFilter: 'saturate(180%) blur(20px)',
            border: '1px solid var(--color-card-border)',
            borderRadius: '28px',
            padding: '40px',
            boxShadow: '0 25px 50px var(--color-card-shadow)',
            minHeight: '460px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            color: 'var(--color-text)'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--color-glass-border)', paddingBottom: '15px', marginBottom: '25px' }}>
                <h3 style={{ margin: 0, fontSize: '18px', fontFamily: 'var(--font-heading)', fontWeight: '600', color: 'var(--color-text)', letterSpacing: '-0.015em' }}>
                    Smart Quote Engine
                </h3>
                <span style={{ fontSize: '9px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-accent)' }}>Live Estimator</span>
            </div>

            <AnimatePresence mode="wait">
                {step !== 'review' ? (
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                    >
                        <h4 style={{ fontSize: '18px', marginBottom: '25px', color: 'var(--color-text)', fontWeight: '600', letterSpacing: '-0.02em' }}>
                            {steps[step].question}
                        </h4>
                        
                        <div style={{ display: 'grid', gap: '10px' }}>
                            {steps[step].options.map((opt, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleSelect(opt)}
                                    style={{
                                        padding: '14px 20px',
                                        textAlign: 'left',
                                        background: 'var(--color-glass)',
                                        border: '1px solid var(--color-glass-border)',
                                        borderRadius: '14px',
                                        fontSize: '14px',
                                        cursor: 'pointer',
                                        transition: 'all 0.25s ease',
                                        fontWeight: '500',
                                        color: 'var(--color-text)'
                                    }}
                                    onMouseEnter={e => {
                                        e.target.style.background = 'var(--color-accent)';
                                        e.target.style.borderColor = 'var(--color-accent)';
                                        e.target.style.color = '#000000';
                                    }}
                                    onMouseLeave={e => {
                                        e.target.style.background = 'var(--color-glass)';
                                        e.target.style.borderColor = 'var(--color-glass-border)';
                                        e.target.style.color = 'var(--color-text)';
                                    }}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                        
                        <div style={{ marginTop: '30px', display: 'flex', gap: '6px' }}>
                            {steps.map((_, i) => (
                                <div key={i} style={{ flex: 1, height: '3px', background: i <= step ? 'var(--color-accent)' : 'var(--color-glass-border)', borderRadius: '2px', transition: 'background-color 0.3s' }} />
                            ))}
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4 }}
                    >
                        {status === 'success' ? (
                            <div style={{ textAlign: 'center', padding: '30px 0' }}>
                                <div style={{ fontSize: '3rem', marginBottom: '15px' }}>✅</div>
                                <h3 style={{ color: 'var(--color-text)', fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>Quote Generated!</h3>
                                <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', lineHeight: '1.5' }}>An official export quotation sheet has been sent to your mail address.</p>
                                <button
                                    onClick={() => { setStep(0); setLeadTime(14); setSelections({}); setStatus(null); }}
                                    style={{
                                        marginTop: '25px',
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
                                    Calculate Another
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleFormSubmit}>
                                <div style={{ background: 'var(--color-dark)', padding: '24px', borderRadius: '18px', border: '1px solid var(--color-glass-border)', textAlign: 'center', marginBottom: '24px' }}>
                                    <div style={{ fontSize: '10px', fontWeight: '600', color: 'var(--color-accent)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>Estimated Shipping Lead Time</div>
                                    <div style={{ fontSize: '36px', fontWeight: '800', color: 'var(--color-text)', letterSpacing: '-0.03em' }}>{leadTime} Days</div>
                                    <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '4px' }}>FOB Tuticorin VOC Seaport</div>
                                </div>

                                <div style={{ marginBottom: '24px' }}>
                                    <h5 style={{ margin: '0 0 10px', color: 'var(--color-text)', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.02em' }}>Configuration Sheet:</h5>
                                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                        {Object.entries(selections).map(([key, val]) => (
                                            <li key={key} style={{ padding: '8px 0', borderBottom: '1px solid var(--color-glass-border)', display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                                                <span style={{ textTransform: 'capitalize', color: 'var(--color-text-muted)' }}>{key}</span>
                                                <span style={{ fontWeight: '600', color: 'var(--color-text)' }}>{val}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div style={{ marginBottom: '24px' }}>
                                    <input
                                        type="email"
                                        required
                                        placeholder="Deliver to: your-email@company.com"
                                        style={{
                                            width: '100%',
                                            padding: '12px 16px',
                                            background: 'var(--color-dark)',
                                            border: '1px solid var(--color-glass-border)',
                                            borderRadius: '12px',
                                            color: 'var(--color-text)',
                                            fontSize: '13px',
                                            outline: 'none',
                                            transition: 'border-color 0.3s'
                                        }}
                                        onFocus={e => e.target.style.borderColor = 'var(--color-accent)'}
                                        onBlur={e => e.target.style.borderColor = 'var(--color-glass-border)'}
                                    />
                                </div>

                                <button type="submit" disabled={status === 'submitting'} style={{
                                    width: '100%',
                                    padding: '14px',
                                    background: status === 'submitting' ? '#555' : 'var(--color-accent)',
                                    color: '#000000',
                                    border: 'none',
                                    borderRadius: '16px',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    cursor: status === 'submitting' ? 'wait' : 'pointer',
                                    transition: 'background-color 0.3s'
                                }}>
                                    {status === 'submitting' ? 'Compiling PDF Sheet...' : 'Generate Official PDF Quote'}
                                </button>
                                
                                <button
                                    type="button"
                                    onClick={() => { setStep(0); setLeadTime(14); setSelections({}); }}
                                    style={{
                                        width: '100%',
                                        padding: '10px',
                                        background: 'none',
                                        border: 'none',
                                        color: 'var(--color-text-muted)',
                                        marginTop: '8px',
                                        cursor: 'pointer',
                                        textDecoration: 'none',
                                        fontSize: '12px'
                                    }}
                                >
                                    Start Over
                                </button>
                            </form>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SmartRFQ;
