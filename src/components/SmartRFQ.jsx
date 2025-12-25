import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
    {
        id: 'product',
        question: "What type of salt do you strictly require?",
        options: [
            { label: 'Edible (Iodized)', value: 'edible', impact: 0 },
            { label: 'Industrial (Pure)', value: 'industrial', impact: 0 },
            { label: 'Crystal / Raw', value: 'crystal', impact: -2 } // Faster
        ]
    },
    {
        id: 'volume',
        question: "Estimated Monthly Volume (MT)?",
        options: [
            { label: 'Trial (< 25 MT)', value: 'trial', impact: 2 },
            { label: 'Standard (1-5 Containers)', value: 'standard', impact: 0 },
            { label: 'Bulk (> 200 MT)', value: 'bulk', impact: -3 } // Priority
        ]
    },
    {
        id: 'packaging',
        question: "Preferred Packaging Format?",
        options: [
            { label: '1 Kg Retail Packet', value: '1kg', impact: 5 }, // Slower
            { label: '25/50 Kg PP Bags', value: '50kg', impact: 0 },
            { label: '1 Ton Jumbo Bags', value: 'jumbo', impact: -1 } // Faster
        ]
    }
];

const SmartRFQ = () => {
    const [step, setStep] = useState(0);
    const [selections, setSelections] = useState({});
    const [leadTime, setLeadTime] = useState(14); // Base days

    const handleSelect = (option) => {
        const newSelections = { ...selections, [steps[step].id]: option.label };
        setSelections(newSelections);
        setLeadTime(prev => Math.max(7, prev + option.impact));

        if (step < steps.length - 1) {
            setStep(step + 1);
        } else {
            setStep('review');
        }
    };

    return (
        <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '2.5rem',
            boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
            minHeight: '400px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
        }}>
            <h3 style={{ borderBottom: '2px solid #eee', paddingBottom: '1rem', marginBottom: '2rem', color: '#1a1a1a' }}>
                Smart Quote Engine
            </h3>

            <AnimatePresence mode="wait">
                {step !== 'review' ? (
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                    >
                        <h4 style={{ fontSize: '1.4rem', marginBottom: '2rem', color: '#333' }}>
                            {steps[step].question}
                        </h4>
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {steps[step].options.map((opt, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleSelect(opt)}
                                    style={{
                                        padding: '1.2rem',
                                        textAlign: 'left',
                                        background: '#f8f9fa',
                                        border: '1px solid #e9ecef',
                                        borderRadius: '10px',
                                        fontSize: '1rem',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s',
                                        fontWeight: '500',
                                        color: '#495057'
                                    }}
                                    onMouseEnter={e => {
                                        e.target.style.background = 'var(--color-primary)';
                                        e.target.style.color = 'white';
                                    }}
                                    onMouseLeave={e => {
                                        e.target.style.background = '#f8f9fa';
                                        e.target.style.color = '#495057';
                                    }}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                        <div style={{ marginTop: '2rem', display: 'flex', gap: '5px' }}>
                            {steps.map((_, i) => (
                                <div key={i} style={{ flex: 1, height: '4px', background: i <= step ? 'var(--color-primary)' : '#eee', borderRadius: '2px' }} />
                            ))}
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <div style={{ background: '#e3f2fd', padding: '2rem', borderRadius: '15px', textAlign: 'center', marginBottom: '2rem' }}>
                            <div style={{ fontSize: '0.9rem', color: '#0d47a1', marginBottom: '0.5rem' }}>ESTIMATED LEAD TIME</div>
                            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1565c0' }}>{leadTime} Days</div>
                            <div style={{ fontSize: '0.8rem', color: '#546e7a', marginTop: '0.5rem' }}>FOB Tuticorin Port</div>
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <h5 style={{ marginBottom: '1rem', color: '#666' }}>Configuration Summary:</h5>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {Object.entries(selections).map(([key, val]) => (
                                    <li key={key} style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ textTransform: 'capitalize', color: '#999' }}>{key}</span>
                                        <span style={{ fontWeight: 'bold', color: '#333' }}>{val}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <button style={{
                            width: '100%',
                            padding: '1.2rem',
                            background: 'var(--color-accent)',
                            color: '#000',
                            border: 'none',
                            borderRadius: '10px',
                            fontSize: '1.1rem',
                            fontWeight: 'bold',
                            cursor: 'pointer'
                        }}>
                            Generate Official PDF Quote
                        </button>
                        <button
                            onClick={() => { setStep(0); setLeadTime(14); setSelections({}); }}
                            style={{
                                width: '100%',
                                padding: '1rem',
                                background: 'none',
                                border: 'none',
                                color: '#666',
                                marginTop: '1rem',
                                cursor: 'pointer',
                                textDecoration: 'underline'
                            }}
                        >
                            Start Over
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SmartRFQ;
