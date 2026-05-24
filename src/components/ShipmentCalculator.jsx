import { useState } from 'react';
import { motion } from 'framer-motion';

const ShipmentCalculator = () => {
    const [tonnage, setTonnage] = useState(27);
    const [bagSize, setBagSize] = useState(50);

    // Standard logic: A single 20ft container (Heavy Load) holds approx 27 MT
    const containers = Math.ceil(tonnage / 27);
    const totalBags = (tonnage * 1000) / bagSize;
    const pallets = Math.ceil(totalBags / (bagSize === 50 ? 30 : 50)); // Estimated pallet loadouts

    return (
        <div style={{
            background: 'var(--color-card-bg)',
            backdropFilter: 'saturate(180%) blur(20px)',
            WebkitBackdropFilter: 'saturate(180%) blur(20px)',
            borderRadius: '28px',
            padding: '40px',
            color: 'var(--color-text)',
            border: '1px solid var(--color-card-border)',
            boxShadow: '0 25px 50px var(--color-card-shadow)',
            marginTop: '80px'
        }}>
            <h3 style={{
                fontSize: '22px',
                marginBottom: '30px',
                textAlign: 'center',
                color: 'var(--color-text)',
                fontFamily: 'var(--font-heading)',
                fontWeight: '600',
                letterSpacing: '-0.02em'
            }}>
                Logistics & Shipping <span style={{ color: 'var(--color-accent)' }}>Planner</span>
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px' }}>

                {/* Inputs Left Block */}
                <div>
                    <div style={{ marginBottom: '30px' }}>
                        <label style={{ display: 'block', fontWeight: '600', fontSize: '13px', color: 'var(--color-text)', marginBottom: '12px' }}>Required Quantity (Metric Tons)</label>
                        <input
                            type="range"
                            min="27"
                            max="1000"
                            step="1"
                            value={tonnage}
                            onChange={(e) => setTonnage(Number(e.target.value))}
                            style={{
                                width: '100%',
                                marginBottom: '15px',
                                accentColor: 'var(--color-accent)',
                                cursor: 'pointer'
                            }}
                        />
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                            <input
                                type="number"
                                value={tonnage}
                                onChange={(e) => setTonnage(Number(e.target.value))}
                                style={{
                                    padding: '10px 14px',
                                    background: 'var(--color-dark)',
                                    border: '1px solid var(--color-glass-border)',
                                    borderRadius: '12px',
                                    width: '110px',
                                    fontWeight: '700',
                                    fontSize: '16px',
                                    color: 'var(--color-text)',
                                    outline: 'none',
                                    transition: 'border-color 0.3s'
                                }}
                                onFocus={e => e.target.style.borderColor = 'var(--color-accent)'}
                                onBlur={e => e.target.style.borderColor = 'var(--color-glass-border)'}
                            />
                            <span style={{ color: 'var(--color-text-muted)', fontSize: '14px', fontWeight: '500' }}>Metric Tons (MT)</span>
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', fontWeight: '600', fontSize: '13px', color: 'var(--color-text)', marginBottom: '12px' }}>Packaging Preferences</label>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            {[1, 25, 50].map(size => {
                                const isSelected = bagSize === size;
                                return (
                                    <button
                                        key={size}
                                        onClick={() => setBagSize(size)}
                                        style={{
                                            flex: 1,
                                            padding: '12px 0',
                                            borderRadius: '12px',
                                            border: isSelected ? '1px solid var(--color-accent)' : '1px solid var(--color-glass-border)',
                                            background: isSelected ? 'rgba(191, 148, 86, 0.12)' : 'var(--color-glass)',
                                            color: isSelected ? 'var(--color-accent)' : 'var(--color-text-muted)',
                                            cursor: 'pointer',
                                            fontWeight: '600',
                                            fontSize: '13px',
                                            transition: 'all 0.25s ease'
                                        }}
                                    >
                                        {size} Kg
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Outputs Right Block */}
                <div style={{
                    background: 'var(--color-dark-surface)',
                    borderRadius: '20px',
                    padding: '28px',
                    border: '1px solid var(--color-glass-border)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center'
                }}>
                    <motion.div
                        key={tonnage + bagSize}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        style={{ display: 'grid', gap: '15px' }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '12px', borderBottom: '1px solid var(--color-glass-border)', fontSize: '14px' }}>
                            <span style={{ color: 'var(--color-text-muted)' }}>Required 20ft Containers</span>
                            <span style={{ fontWeight: '700', color: 'var(--color-text)' }}>{containers} FCL (Heavy)</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '12px', borderBottom: '1px solid var(--color-glass-border)', fontSize: '14px' }}>
                            <span style={{ color: 'var(--color-text-muted)' }}>Estimated Bag Output</span>
                            <span style={{ fontWeight: '700', color: 'var(--color-text)' }}>{totalBags.toLocaleString()} Units</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                            <span style={{ color: 'var(--color-text-muted)' }}>Approximate Pallets</span>
                            <span style={{ fontWeight: '700', color: 'var(--color-text)' }}>~ {pallets} Loaded</span>
                        </div>
                    </motion.div>

                    <div style={{
                        marginTop: '25px',
                        padding: '12px 16px',
                        background: 'rgba(191, 148, 86, 0.08)',
                        borderRadius: '12px',
                        fontSize: '11px',
                        color: 'var(--color-accent)',
                        lineHeight: '1.4',
                        border: '1px solid rgba(191, 148, 86, 0.15)'
                    }}>
                        💡 Standard loading: 27 Metric Tons per 20ft Full Container Load (FCL). Jumbo packaging blocks optimized for heavy crane loads.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShipmentCalculator;
