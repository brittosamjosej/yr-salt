import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const LiveDashboard = () => {
    const [data, setData] = useState({
        yield: 148,
        wind: 12.4,
        density: 24.1
    });

    // Simulate live data updates
    useEffect(() => {
        const interval = setInterval(() => {
            setData(prev => ({
                yield: prev.yield + Math.random() * 0.1,
                wind: 12 + Math.random() * 2 - 1,
                density: 24 + Math.random() * 0.2 - 0.1
            }));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 2, duration: 1, type: 'spring' }}
            style={{
                position: 'fixed',
                bottom: '20px',
                right: '20px',
                width: '240px',
                background: 'rgba(10, 25, 47, 0.85)',
                backdropFilter: 'blur(10px)',
                borderRadius: '15px',
                padding: '15px',
                border: '1px solid rgba(255,255,255,0.1)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                zIndex: 900
            }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <h4 style={{ margin: 0, color: 'var(--color-accent)', fontSize: '0.8rem', letterSpacing: '1px' }}>LIVE OPS</h4>
                <span style={{ width: '8px', height: '8px', background: '#00ff00', borderRadius: '50%', boxShadow: '0 0 5px #00ff00' }}></span>
            </div>

            <div style={{ display: 'grid', gap: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#fff', fontSize: '0.9rem' }}>Production</span>
                    <span style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>{data.yield.toFixed(1)} T</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#fff', fontSize: '0.9rem' }}>Wind</span>
                    <span style={{ color: '#88ccff', fontWeight: 'bold' }}>{data.wind.toFixed(1)} km/h</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#fff', fontSize: '0.9rem' }}>Density</span>
                    <span style={{ color: '#ffaa00', fontWeight: 'bold' }}>{data.density.toFixed(1)}° Be</span>
                </div>
            </div>

            <div style={{ marginTop: '10px', fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textAlign: 'right' }}>
                Updated: {new Date().toLocaleTimeString()}
            </div>
        </motion.div>
    );
};

export default LiveDashboard;
