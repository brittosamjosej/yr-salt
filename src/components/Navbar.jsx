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
        const handleScroll = () => setScrolled(window.scrollY > 20);

        handleResize(); // Init
        window.addEventListener('resize', handleResize);
        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    // Starts dark to match the pre-rendered HTML, then applies the saved choice.
    const [theme, setTheme] = useState('dark');

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (localStorage.getItem('theme') === 'light') setTheme('light');
    }, []);

    useEffect(() => {
        const root = document.documentElement;
        if (theme === 'light') {
            root.classList.add('light-theme');
            document.body.classList.add('light-theme');
        } else {
            root.classList.remove('light-theme');
            document.body.classList.remove('light-theme');
        }
    }, [theme]);

    const toggleTheme = () => {
        const next = theme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('theme', next);
        setTheme(next);
    };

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
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    zIndex: 1000,
                    height: '48px', // Ultra slim signature Apple height
                    background: scrolled || isOpen ? 'rgba(var(--color-dark-rgb), 0.72)' : 'rgba(var(--color-dark-rgb), 0.3)',
                    backdropFilter: 'saturate(180%) blur(20px)',
                    WebkitBackdropFilter: 'saturate(180%) blur(20px)',
                    borderBottom: scrolled || isOpen ? '1px solid var(--color-glass-border)' : '1px solid transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0 22px',
                    transition: 'background-color 0.3s ease, border-color 0.3s ease'
                }}
            >
                <div style={{
                    width: '100%',
                    maxWidth: '1024px', // Apple-style aligned max width
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <Link to="/" style={{ textDecoration: 'none', zIndex: 1001, display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <img src={logo} alt="Ramesh Salt" style={{ height: '24px', objectFit: 'contain', opacity: 0.9, transition: 'opacity 0.2s' }} />
                        <span style={{
                            display: 'inline-block',
                            fontFamily: 'var(--font-heading)',
                            fontWeight: '800',
                            fontSize: '14px',
                            letterSpacing: '-0.03em',
                            background: 'linear-gradient(135deg, var(--color-text) 0%, var(--color-text-muted) 60%, var(--color-accent) 100%)',
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            transition: 'opacity 0.2s'
                        }}>Ramesh Salt</span>
                    </Link>

                    {/* Desktop Menu */}
                    {!isMobile && (
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <ul style={{ display: 'flex', gap: '2.5rem', listStyle: 'none', margin: 0, padding: 0, alignItems: 'center' }}>
                                {links.map((link) => {
                                    const isActive = location.pathname === link.to;
                                    return (
                                        <li key={link.name}>
                                            <Link
                                                to={link.to}
                                                style={{
                                                    textDecoration: 'none',
                                                    color: isActive ? 'var(--color-text)' : 'var(--color-text-muted)',
                                                    fontWeight: '400',
                                                    fontSize: '12px',
                                                    letterSpacing: '-0.01em',
                                                    opacity: isActive ? 1 : 0.8,
                                                    transition: 'color 0.2s ease, opacity 0.2s ease',
                                                    position: 'relative'
                                                }}
                                                onMouseEnter={(e) => {
                                                    if (!isActive) {
                                                        e.target.style.color = 'var(--color-text)';
                                                        e.target.style.opacity = '1';
                                                    }
                                                }}
                                                onMouseLeave={(e) => {
                                                    if (!isActive) {
                                                        e.target.style.color = 'var(--color-text-muted)';
                                                        e.target.style.opacity = '0.8';
                                                    }
                                                }}
                                            >
                                                {link.name}
                                                {isActive && (
                                                    <motion.div
                                                        layoutId="navbar-underline"
                                                        style={{
                                                            position: 'absolute',
                                                            bottom: '-12px',
                                                            left: 0,
                                                            right: 0,
                                                            height: '1px',
                                                            background: 'var(--color-accent)'
                                                        }}
                                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                                    />
                                                )}
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>

                             {/* Theme Toggle Button Desktop */}
                             <button
                                 onClick={toggleTheme}
                                 style={{
                                     marginLeft: '2.5rem',
                                     background: 'var(--color-glass)',
                                     border: '1px solid var(--color-glass-border)',
                                     borderRadius: '50%',
                                     width: '28px',
                                     height: '28px',
                                     display: 'flex',
                                     alignItems: 'center',
                                     justifyContent: 'center',
                                     cursor: 'pointer',
                                     color: 'var(--color-text)',
                                     transition: 'all 0.3s var(--ease-out)'
                                 }}
                                 onMouseEnter={e => {
                                     e.currentTarget.style.background = 'rgba(191, 148, 86, 0.08)';
                                     e.currentTarget.style.borderColor = 'var(--color-accent)';
                                 }}
                                 onMouseLeave={e => {
                                     e.currentTarget.style.background = 'var(--color-glass)';
                                     e.currentTarget.style.borderColor = 'var(--color-glass-border)';
                                 }}
                             >
                                 {theme === 'dark' ? (
                                     <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></svg>
                                 ) : (
                                     <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg>
                                 )}
                             </button>
                        </div>
                    )}

                    {/* Mobile Menu Button & Mobile Theme Toggle */}
                    {isMobile && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', zIndex: 1001 }}>
                             {/* Theme Toggle Button Mobile */}
                             <button
                                 onClick={toggleTheme}
                                 style={{
                                     background: 'var(--color-glass)',
                                     border: '1px solid var(--color-glass-border)',
                                     borderRadius: '50%',
                                     width: '28px',
                                     height: '28px',
                                     display: 'flex',
                                     alignItems: 'center',
                                     justifyContent: 'center',
                                     cursor: 'pointer',
                                     color: 'var(--color-text)',
                                     transition: 'all 0.3s var(--ease-out)'
                                 }}
                             >
                                 {theme === 'dark' ? (
                                     <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></svg>
                                 ) : (
                                     <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg>
                                 )}
                             </button>

                             <button
                                 onClick={() => setIsOpen(!isOpen)}
                                 style={{
                                     background: 'none',
                                     border: 'none',
                                     cursor: 'pointer',
                                     color: 'var(--color-text)',
                                     fontSize: '1.2rem',
                                     display: 'flex',
                                     alignItems: 'center',
                                     padding: '5px'
                                 }}
                             >
                                <span style={{ display: 'block', width: '18px', height: '14px', position: 'relative' }}>
                                    <span style={{
                                        display: 'block',
                                        width: '100%',
                                        height: '1px',
                                        background: 'var(--color-text)',
                                        position: 'absolute',
                                        top: isOpen ? '6px' : '0px',
                                        transform: isOpen ? 'rotate(45deg)' : 'none',
                                        transition: 'all 0.2s ease'
                                    }} />
                                    <span style={{
                                        display: 'block',
                                        width: '100%',
                                        height: '1px',
                                        background: 'var(--color-text)',
                                        position: 'absolute',
                                        bottom: isOpen ? '7px' : '0px',
                                        transform: isOpen ? 'rotate(-45deg)' : 'none',
                                        opacity: isOpen ? 0 : 1,
                                        transition: 'all 0.2s ease',
                                        top: '6px'
                                    }} />
                                    <span style={{
                                        display: 'block',
                                        width: '100%',
                                        height: '1px',
                                        background: 'var(--color-text)',
                                        position: 'absolute',
                                        bottom: '0px',
                                        transform: isOpen ? 'rotate(-45deg)' : 'none',
                                        opacity: isOpen ? 1 : 0,
                                        transition: 'all 0.2s ease',
                                        top: isOpen ? '6px' : '12px'
                                    }} />
                                </span>
                            </button>
                        </div>
                    )}
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobile && isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100vh',
                            background: 'var(--color-dark)',
                            zIndex: 999,
                            display: 'flex',
                            flexDirection: 'column',
                            padding: '80px 40px',
                            gap: '1.5rem',
                            overflow: 'hidden'
                        }}
                    >
                        {links.map((link, index) => (
                            <motion.div
                                key={link.name}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Link
                                    to={link.to}
                                    onClick={() => setIsOpen(false)}
                                    style={{
                                        textDecoration: 'none',
                                        color: location.pathname === link.to ? 'var(--color-text)' : 'var(--color-text-muted)',
                                        fontSize: '28px',
                                        fontWeight: '600',
                                        letterSpacing: '-0.02em',
                                        display: 'block',
                                        padding: '10px 0',
                                        borderBottom: '1px solid var(--color-glass-border)'
                                    }}
                                >
                                    {link.name}
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
