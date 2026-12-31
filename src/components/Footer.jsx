import logo from '../assets/logo.png';
import { Link } from 'react-router-dom';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer style={{
            background: 'var(--color-dark)',
            borderTop: '1px solid var(--color-glass-border)',
            padding: '40px 22px 30px',
            color: 'var(--color-text-muted)',
            fontFamily: 'var(--font-body)',
            fontSize: '11px',
            lineHeight: '1.6',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            <div style={{
                width: '100%',
                maxWidth: '1024px',
                display: 'flex',
                flexDirection: 'column',
                gap: '25px'
            }}>
                {/* Directory Columns */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                    gap: '30px',
                    paddingBottom: '25px',
                    borderBottom: '1px solid var(--color-glass-border)'
                }}>
                    <div>
                        <h4 style={{ color: 'var(--color-text)', fontSize: '11px', fontWeight: '600', marginBottom: '10px', letterSpacing: '-0.01em' }}>Explore Products</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <li><Link to="/products/free-flow-fine-salt" style={{ color: 'inherit', textDecoration: 'none' }}>Free Flow Fine Salt</Link></li>
                            <li><Link to="/products/celtic-sea-salt" style={{ color: 'inherit', textDecoration: 'none' }}>Celtic Sea Salt</Link></li>
                            <li><Link to="/products/powder-salt" style={{ color: 'inherit', textDecoration: 'none' }}>Powder Salt</Link></li>
                            <li><Link to="/products/non-iodised-crystal-salt" style={{ color: 'inherit', textDecoration: 'none' }}>Non-Iodised Crystal Salt</Link></li>
                            <li><Link to="/products/aquaculture-salt" style={{ color: 'inherit', textDecoration: 'none' }}>Aquaculture Salt</Link></li>
                            <li><Link to="/products/pickling-salt" style={{ color: 'inherit', textDecoration: 'none' }}>Pickling Salt</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ color: 'var(--color-text)', fontSize: '11px', fontWeight: '600', marginBottom: '10px', letterSpacing: '-0.01em' }}>Global Operations</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <li><Link to="/global-reach" style={{ color: 'inherit', textDecoration: 'none' }}>Virtual Shipping Globe</Link></li>
                            <li><Link to="/global-reach" style={{ color: 'inherit', textDecoration: 'none' }}>Export Logistics</Link></li>
                            <li><Link to="/global-reach" style={{ color: 'inherit', textDecoration: 'none' }}>Tuticorin VOC Port</Link></li>
                            <li><Link to="/global-reach" style={{ color: 'inherit', textDecoration: 'none' }}>Worldwide Cargo Supply</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ color: 'var(--color-text)', fontSize: '11px', fontWeight: '600', marginBottom: '10px', letterSpacing: '-0.01em' }}>Ramesh Salt legacy</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <li><Link to="/about" style={{ color: 'inherit', textDecoration: 'none' }}>Purity Protocol</Link></li>
                            <li><Link to="/about" style={{ color: 'inherit', textDecoration: 'none' }}>Manufacturing Steps</Link></li>
                            <li><Link to="/about" style={{ color: 'inherit', textDecoration: 'none' }}>Quality Analytics</Link></li>
                            <li><Link to="/about" style={{ color: 'inherit', textDecoration: 'none' }}>Company History</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ color: 'var(--color-text)', fontSize: '11px', fontWeight: '600', marginBottom: '10px', letterSpacing: '-0.01em' }}>Sales & Support</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <li><Link to="/contact" style={{ color: 'inherit', textDecoration: 'none' }}>Get a Smart Quote</Link></li>
                            <li><Link to="/contact" style={{ color: 'inherit', textDecoration: 'none' }}>WhatsApp Business</Link></li>
                            <li><Link to="/contact" style={{ color: 'inherit', textDecoration: 'none' }}>Email Ramesh Salt</Link></li>
                            <li><Link to="/contact" style={{ color: 'inherit', textDecoration: 'none' }}>Head Office Map</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Corporate Info Footer */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '15px'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <img src={logo} alt="Ramesh Salt" style={{ height: '16px', opacity: 0.5 }} />
                        <span>Copyright &copy; {currentYear} Ramesh Salt. All rights reserved.</span>
                    </div>

                    <div style={{ display: 'flex', gap: '15px' }}>
                        <Link to="/salt-manufacturer-thoothukudi" style={{ color: 'inherit' }}>Salt manufacturer in Thoothukudi (Tuticorin), Tamil Nadu, India</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
