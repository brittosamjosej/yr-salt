import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import MagicalGallery from '../components/MagicalGallery';
import useMobile from '../hooks/useMobile';

const products = [
    {
        id: 1,
        name: 'Crystal Salt',
        category: 'Edible',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sea_salt_large_grain_V1.jpg',
        desc: 'Natural, coarse salt perfect for traditional cooking.',
        specs: { nacl: '98.5%', moisture: '3.5%', whiteness: '85', iodine: 'N/A' }
    },
    {
        id: 2,
        name: 'Free-Flow Iodized',
        category: 'Edible',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Salt_in_a_bowl.jpg',
        desc: 'Refined, enriched with iodine for daily health.',
        specs: { nacl: '99.2%', moisture: '0.2%', whiteness: '96', iodine: '30ppm' }
    },
    {
        id: 3,
        name: 'Industrial Salt',
        category: 'Industrial',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/San_diego_bay_salt_pile.jpg',
        desc: 'High purity NaCl for chemical and textile industries.',
        specs: { nacl: '99.5%', moisture: '0.5%', whiteness: '94', calcium: '0.1%' }
    },
    {
        id: 4,
        name: 'Powder Salt',
        category: 'Edible',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Agarose_powder.jpg',
        desc: 'Fine grain salt for instant solubility.',
        specs: { nacl: '99.0%', moisture: '0.15%', whiteness: '98', mesh: '200' }
    },
    {
        id: 5,
        name: 'Gypsum',
        category: 'Raw Material',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rock_gypsum_(gyprock)_1.jpg?width=800',
        desc: 'Marine gypsum for cement and fertilizer industries.',
        specs: { purity: '96%', so3: '42%', moisture: '2%', color: 'Off-white' }
    },
    {
        id: 6,
        name: 'Crushed Salt',
        category: 'Industrial',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rock_salt_(halitite)_7.jpg?width=800',
        desc: 'Specific grain sizes for specialized applications.',
        specs: { nacl: '99.0%', moisture: '3%', mesh: 'Custom', insolubles: '0.1%' }
    },
];

const ProductCard = ({ product, onClick }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        whileHover={{ y: -10, boxShadow: '0 10px 30px rgba(0, 119, 190, 0.2)' }}
        onClick={() => onClick(product)}
        transition={{ duration: 0.3 }}
        viewport={{ once: true }}
        style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '15px',
            padding: '2rem',
            cursor: 'pointer',
            position: 'relative',
            overflow: 'hidden'
        }}
    >
        <div style={{
            height: '200px',
            borderRadius: '10px',
            marginBottom: '1.5rem',
            overflow: 'hidden',
            position: 'relative'
        }}>
            <img
                src={product.image}
                alt={product.name}
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease'
                }}
            />
        </div>

        <span style={{
            fontSize: '0.8rem',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            color: 'var(--color-accent)'
        }}>
            {product.category}
        </span>

        <h3 style={{ fontSize: '1.5rem', margin: '0.5rem 0', color: 'var(--color-text)' }}>
            {product.name}
        </h3>

        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>
            {product.desc}
        </p>

        <div style={{ marginTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem', textAlign: 'right' }}>
            <span style={{ color: 'var(--color-primary)', fontSize: '0.9rem' }}>View Specs &rarr;</span>
        </div>
    </motion.div>
);

const ProductModal = ({ product, onClose }) => (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.8)',
            zIndex: 2000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
        }}
        onClick={onClose}
    >
        <motion.div
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 50 }}
            onClick={(e) => e.stopPropagation()}
            style={{
                background: 'var(--color-dark)',
                border: '1px solid var(--color-accent)',
                borderRadius: '20px',
                padding: '3rem',
                maxWidth: '600px',
                width: '100%',
                position: 'relative',
                boxShadow: '0 0 50px rgba(255, 215, 0, 0.1)'
            }}
        >
            <button
                onClick={onClose}
                style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--color-text-muted)',
                    fontSize: '1.5rem',
                    cursor: 'pointer'
                }}
            >
                &times;
            </button>

            <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{product.name}</h2>
            <span style={{ color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '1px' }}>{product.category} Series</span>

            <p style={{ marginTop: '1.5rem', color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
                {product.desc} Engineered for excellence and verified for purity.
            </p>

            <div style={{ marginTop: '2rem', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', padding: '1.5rem' }}>
                <h4 style={{ marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>Technical Specifications</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    {Object.entries(product.specs).map(([key, value]) => (
                        <div key={key}>
                            <span style={{ color: 'var(--color-text-muted)', textTransform: 'capitalize' }}>{key}: </span>
                            <span style={{ fontWeight: 'bold', color: 'white' }}>{value}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                <button style={{
                    background: 'var(--color-primary)',
                    color: 'white',
                    border: 'none',
                    padding: '1rem 2rem',
                    borderRadius: '5px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                }}>
                    Request Quote
                </button>
            </div>
        </motion.div>
    </motion.div>
);

const Products = () => {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const isMobile = useMobile();

    return (
        <div style={{ paddingTop: '120px', minHeight: '100vh', background: 'var(--color-dark)', paddingBottom: '4rem' }}>
            <div style={{ padding: '0 2rem', maxWidth: '1400px', margin: '0 auto' }}>

                <header style={{ marginBottom: '4rem', textAlign: 'center' }}>
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{ fontSize: isMobile ? '2.5rem' : '3rem', marginBottom: '1rem' }}
                    >
                        Exquisite <span style={{ color: 'var(--color-primary)' }}>Range</span>
                    </motion.h1>
                    <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                        From your kitchen table to large-scale industries, we provide salt solutions that define purity and quality.
                    </p>
                </header>

                <div style={{ marginBottom: '4rem' }}>
                    <h3 style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--color-accent)' }}>Signature Packaging</h3>
                    <MagicalGallery />
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} onClick={setSelectedProduct} />
                    ))}
                </div>

                <AnimatePresence>
                    {selectedProduct && (
                        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
                    )}
                </AnimatePresence>

            </div>
        </div>
    );
};

export default Products;
