import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LanguageToggle = () => {
    const [lang, setLang] = useState('EN');

    const toggleLang = () => {
        setLang(prev => prev === 'EN' ? 'AR' : 'EN');
        // In a real app, this would trigger a Context update
        // dispatch({ type: 'SET_LANG', payload: lang === 'EN' ? 'AR' : 'EN' });
    };

    return (
        <button
            onClick={toggleLang}
            style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '20px',
                padding: '5px 15px',
                color: 'white',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '0.9rem',
                marginLeft: '20px'
            }}
        >
            <span style={{ opacity: lang === 'EN' ? 1 : 0.5 }}>EN</span>
            <div style={{ width: '1px', height: '15px', background: 'rgba(255,255,255,0.3)' }}></div>
            <span style={{ opacity: lang === 'AR' ? 1 : 0.5, fontFamily: 'sans-serif' }}>عربي</span>
        </button>
    );
};

export default LanguageToggle;
