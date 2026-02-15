import logo from '../assets/logo.png';

const Footer = () => {
    return (
        <footer style={{
            padding: '2rem',
            textAlign: 'center',
            background: 'var(--color-dark)',
            borderTop: '1px solid rgba(255, 255, 255, 0.05)',
            marginTop: 'auto',
            color: 'var(--color-text-muted)',
            fontFamily: 'var(--font-body)',
            fontSize: '0.9rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem'
        }}>
            <img src={logo} alt="Ramesh Salt" style={{ height: '40px', opacity: 0.8 }} />
            <p>&copy; {new Date().getFullYear()} Ramesh Salt | Manufacturers & Exporters. All rights reserved.</p>
        </footer>
    );
};

export default Footer;
