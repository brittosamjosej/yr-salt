import { useState } from 'react';
import { motion } from 'framer-motion';

const ShipmentCalculator = () => {
    const [tonnage, setTonnage] = useState(27);
    const [bagSize, setBagSize] = useState(50);

    // Logic: 1 Container (20ft) holds approx 27-28 MT
    const containers = Math.ceil(tonnage / 27);
    const totalBags = (tonnage * 1000) / bagSize;
    const pallets = Math.ceil(totalBags / (bagSize === 50 ? 30 : 50)); // Approx pallet counts

    return (
        <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '3rem',
            color: '#1a1a1a',
            boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
            marginTop: '4rem'
        }}>
            <h3 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center', color: '#0a192f' }}>
                Logistics <span style={{ color: 'var(--color-primary)' }}>Planner</span>
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>

                {/* Inputs */}
                <div>
                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem' }}>Required Quantity (Metric Tons)</label>
                        <input
                            type="range"
                            min="27"
                            max="1000"
                            step="1"
                            value={tonnage}
                            onChange={(e) => setTonnage(Number(e.target.value))}
                            style={{ width: '100%', marginBottom: '1rem', accentColor: 'var(--color-primary)' }}
                        />
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <input
                                type="number"
                                value={tonnage}
                                onChange={(e) => setTonnage(Number(e.target.value))}
                                style={{
                                    padding: '0.8rem',
                                    border: '2px solid #eee',
                                    borderRadius: '10px',
                                    width: '120px',
                                    fontWeight: 'bold',
                                    fontSize: '1.2rem'
                                }}
                            />
                            <span style={{ color: '#888' }}>MT</span>
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem' }}>Packaging Preference</label>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            {[1, 25, 50].map(size => (
                                <button
                                    key={size}
                                    onClick={() => setBagSize(size)}
                                    style={{
                                        flex: 1,
                                        padding: '1rem',
                                        borderRadius: '10px',
                                        border: bagSize === size ? '2px solid var(--color-primary)' : '2px solid #eee',
                                        background: bagSize === size ? 'rgba(0, 168, 255, 0.1)' : 'white',
                                        cursor: 'pointer',
                                        fontWeight: 'bold'
                                    }}
                                >
                                    {size} Kg
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Outputs */}
                <div style={{
                    background: '#f8f9fa',
                    borderRadius: '15px',
                    padding: '2rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center'
                }}>
                    <motion.div
                        key={tonnage + bagSize}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{ display: 'grid', gap: '1.5rem' }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '1rem', borderBottom: '1px solid #ddd' }}>
                            <span style={{ color: '#666' }}>Est. 20ft Containers</span>
                            <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>{containers} FCL</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '1rem', borderBottom: '1px solid #ddd' }}>
                            <span style={{ color: '#666' }}>Total Bags Count</span>
                            <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>{totalBags.toLocaleString()} Units</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: '#666' }}>Approx. Pallets</span>
                            <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>~{pallets}</span>
                        </div>
                    </motion.div>

                    <div style={{ marginTop: '2rem', padding: '1rem', background: '#e3f2fd', borderRadius: '10px', fontSize: '0.9rem', color: '#0d47a1' }}>
                        ℹ️ Standard loading: 27 MT per 20ft container (Heavy Load).
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShipmentCalculator;
