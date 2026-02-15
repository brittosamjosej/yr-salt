import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        const handleScroll = () => setScrolled(window.scrollY > 50);

        handleResize(); // Init
        window.addEventListener('resize', handleResize);
        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    // Close mobile menu on route change
    useEffect(() => setIsOpen(false), [location]);

    const links = [
        { name: 'Home', to: '/' },
        { name: 'Global', to: '/global-reach' },
        { name: 'About', to: '/about' },
        { name: 'Products', to: '/products' },
        { name: 'Contact', to: '/contact' },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8 }}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    zIndex: 1000,
                    padding: isMobile ? '1rem' : '1.5rem 2rem',
                    background: scrolled || isOpen ? 'rgba(10, 25, 47, 0.95)' : 'transparent',
                    backdropFilter: scrolled || isOpen ? 'blur(10px)' : 'none',
                    borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.05)' : 'none',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    transition: 'all 0.3s ease'
                }}
            >
                <Link to="/" style={{ textDecoration: 'none', zIndex: 1001, display: 'flex', alignItems: 'center' }}>
                    <img src={logo} alt="Ramesh Salt" style={{ height: isMobile ? '40px' : '50px', objectFit: 'contain' }} />
                </Link>

                {/* Desktop Menu */}
                {!isMobile && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                        <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none', margin: 0, padding: 0, alignItems: 'center' }}>
                            {links.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.to}
                                        style={{
                                            textDecoration: 'none',
                                            color: location.pathname === link.to ? 'var(--color-primary)' : 'var(--color-light)',
                                            fontWeight: '500',
                                            fontSize: '0.95rem',
                                            position: 'relative'
                                        }}
                                    >
                                        {link.name}
                                        {location.pathname === link.to && (
                                            <motion.div
                                                layoutId="underline"
                                                style={{
                                                    position: 'absolute',
                                                    bottom: '-5px',
                                                    left: 0,
                                                    right: 0,
                                                    height: '2px',
                                                    background: 'var(--color-primary)'
                                                }}
                                            />
                                        )}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Mobile Menu Button */}
                {isMobile && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', zIndex: 1001 }}>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'white', fontSize: '1.5rem' }}
                        >
                            {isOpen ? '✕' : '☰'}
                        </button>
                    </div>
                )}
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobile && isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: '100vh' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            width: '100%',
                            background: '#0a192f',
                            zIndex: 999,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '2rem',
                            overflow: 'hidden'
                        }}
                    >
                        {links.map((link) => (
                            <Link
                                key={link.name}
                                to={link.to}
                                onClick={() => setIsOpen(false)}
                                style={{
                                    textDecoration: 'none',
                                    color: location.pathname === link.to ? 'var(--color-primary)' : 'var(--color-light)',
                                    fontSize: '2rem',
                                    fontWeight: 'bold'
                                }}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
