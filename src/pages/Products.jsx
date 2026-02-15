import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import MagicalGallery from '../components/MagicalGallery';
import useMobile from '../hooks/useMobile';

const products = [
    {
        id: 1,
        name: 'Free Flow Fine Salt',
        category: 'Edible & Industrial',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Salt_in_a_bowl.jpg',
        desc: 'We are the quality FREE FLOW FINE SALT Manufacturers and Exporters in Tuticorin. Fine salt is extracted from free flow salt, making it a staple in food processing. It has also been used in tanning, pottery and bleaching, soap. Today, it is widely used in the chemical industry.',
        specs: { nacl: '99.2%', moisture: '0.2%', whiteness: '96', texture: 'Fine Flow' },
        applications: [
            'Food Processing',
            'Poultry Feed Manufacturing',
            'Cattle Feed Manufacturing',
            'Water-Softening',
            'Pharmaceuticals',
            'Textile Dyeing',
            'Electrolysis',
            'Tanning',
            'Detergents'
        ],
        useCases: [
            {
                title: 'Food Industry - Automated Processing',
                description: 'Simplifies bulk handling with automated systems for precise dispensing',
                metrics: '15-20% reduction in salt wastage • 10% increase in processing speed'
            },
            {
                title: 'De-Icing & Road Safety',
                description: 'Even distribution via automated spreaders for efficient ice melting',
                metrics: '25% reduction in salt usage • Faster ice melting times'
            },
            {
                title: 'Chemical Manufacturing',
                description: 'Ensures precise dosing critical for product quality and stable reactions',
                metrics: 'Improved process stability • Reduced downtime'
            },
            {
                title: 'Water Treatment',
                description: 'Reliable flow ensures continuous operation with reduced maintenance',
                metrics: '12% increase in operational efficiency • Fewer interruptions'
            },
            {
                title: 'Agriculture & Fertilizers',
                description: 'Easy application via automated systems for better distribution accuracy',
                metrics: '20% increase in application efficiency • Better crop outcomes'
            }
        ]
    },
    {
        id: 2,
        name: 'Powder Salt',
        category: 'Edible & Industrial',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Agarose_powder.jpg',
        desc: 'We are the quality crystal powder salt Manufacturers and Exporters in Tuticorin. The fine texture of crystal powder salt makes it a staple in food processing. It has also been used in tanning, pottery and bleaching, soap. Today, it is widely used in the chemical industry.',
        specs: { nacl: '99.0%', moisture: '0.15%', whiteness: '98', mesh: '200' },
        applications: [
            'Food Processing',
            'Poultry Feed Manufacturing',
            'Cattle Feed Manufacturing',
            'Water-Softening',
            'Pharmaceuticals',
            'Textile Dyeing',
            'Electrolysis',
            'Tanning',
            'Detergents',
            'Pigments',
            'Demineralization of Water',
            'Deicing and Various Industries'
        ]
    },
    {
        id: 3,
        name: 'Celtic Sea Salt',
        category: 'Edible',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sea_salt_large_grain_V1.jpg',
        desc: 'We are the quality celtic sea salt Manufacturers and Exporters in Tuticorin. Celtic sea salt is rich in electrolytes like sodium, potassium, and magnesium. These minerals play important roles in maintaining fluid balance in the body, supporting nerve function, and aiding muscle activity. Celtic sea salt is typically not iodized, small size and light weight.',
        specs: { electrolytes: 'Rich', size: 'Small', weight: 'Light', iodine: 'Non-Iodized' },
        applications: [
            'Health & Wellness',
            'Premium Culinary Use',
            'Mineral Supplementation',
            'Electrolyte Balance'
        ]
    },
    {
        id: 4,
        name: 'Non-Iodised Sea Salt',
        category: 'Edible & Industrial',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/San_diego_bay_salt_pile.jpg',
        desc: 'Quality sea salt - a minimally processed salt produced by evaporating seawater without the addition of iodine or artificial anti-caking agents.',
        specs: { nacl: '98.5%', processing: 'Minimal', additives: 'None', iodine: 'Non-Iodized' },
        applications: [
            'Food Processing',
            'Poultry Feed Manufacturing',
            'Cattle Feed Manufacturing',
            'Water-Softening',
            'Pharmaceuticals',
            'Textile Dyeing',
            'Electrolysis',
            'Tanning',
            'Detergents',
            'Pigments',
            'Demineralization of Water',
            'Deicing and Various Industries'
        ]
    },
    {
        id: 5,
        name: 'Non-Iodised Crystal Salt',
        category: 'Edible & Industrial',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rock_salt_(halitite)_7.jpg?width=800',
        desc: 'Quality Crystal salt - a mineral-rich salt valued for its large crystal structure and lack of intensive processing. Its uses span culinary arts and industrial applications.',
        specs: { nacl: '98.5%', structure: 'Large Crystal', processing: 'Minimal', iodine: 'Non-Iodized' },
        applications: [
            'Food Processing',
            'Poultry Feed Manufacturing',
            'Cattle Feed Manufacturing',
            'Water-Softening',
            'Pharmaceuticals',
            'Textile Dyeing',
            'Electrolysis',
            'Tanning',
            'Detergents',
            'Pigments',
            'Demineralization of Water',
            'Deicing and Various Industries'
        ]
    },
    {
        id: 6,
        name: 'Non-Iodised Free Flow Salt',
        category: 'Industrial',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Salt_Farmers_-_Pak_Thale-edit1.jpg',
        desc: 'We are the quality free flow salt Manufacturers and Exporters in Tuticorin. Free flow salt is produced in this factory. Its raw material is crystal salt. It has also been used in tanning, pottery and bleaching, soap. Today, it is widely used in the chemical industry. Low PPM Free flow Salt used for Textile Dyeing.',
        specs: { nacl: '99.0%', ppm: 'Low', source: 'Crystal Salt', iodine: 'Non-Iodized' },
        applications: [
            'Textile Dyeing (Low PPM)',
            'Food Processing',
            'Poultry Feed Manufacturing',
            'Cattle Feed Manufacturing',
            'Water-Softening',
            'Pharmaceuticals',
            'Electrolysis',
            'Tanning',
            'Detergents',
            'Pigments',
            'Demineralization of Water'
        ]
    },
    {
        id: 7,
        name: 'Aquaculture Salt',
        category: 'Specialized',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sea_salt_large_grain_V1.jpg',
        desc: 'We produce salt specifically for Aquaculture, in which the magnesium, calcium, and all other components are of superior quality.',
        specs: { magnesium: 'Superior', calcium: 'Superior', quality: 'Premium', purpose: 'Aquaculture' },
        applications: [
            'Fish Farming',
            'Shrimp Cultivation',
            'Marine Aquaculture',
            'Water Quality Management'
        ]
    },
    {
        id: 8,
        name: 'Pickling Salt',
        category: 'Edible',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Salt_shaker_on_white_background.jpg',
        desc: 'We Manufacturing salt specifically for pickle produce. We produce high-quality salt specifically for this purpose, with low moisture content and insoluble. Two type of salt we supply for pickling: superior quality crystal salt and superior quality free flow salt.',
        specs: { moisture: 'Low', insolubles: 'Minimal', quality: 'Superior', types: '2 Variants' },
        applications: [
            'Pickle Production',
            'Food Preservation',
            'Uniform Seasoning',
            'Automated Production Lines (Snacks, Chips, Popcorn)',
            'Blending and Mixing',
            'Dry Soup Mixes',
            'Instant Beverages',
            'Professional Kitchens',
            'Restaurant & Hotel Chains'
        ]
    }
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

            {product.applications && (
                <div style={{ marginTop: '2rem', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', padding: '1.5rem' }}>
                    <h4 style={{ marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>Applications</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                        {product.applications.map((app, index) => (
                            <div key={index} style={{
                                display: 'flex',
                                alignItems: 'center',
                                color: 'var(--color-text-muted)',
                                fontSize: '0.9rem'
                            }}>
                                <span style={{ color: 'var(--color-accent)', marginRight: '0.5rem' }}>•</span>
                                {app}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {product.useCases && (
                <div style={{ marginTop: '2rem', background: 'linear-gradient(135deg, rgba(0,119,190,0.1) 0%, rgba(255,215,0,0.1) 100%)', borderRadius: '10px', padding: '1.5rem', border: '1px solid rgba(255,215,0,0.2)' }}>
                    <h4 style={{ marginBottom: '1rem', borderBottom: '1px solid rgba(255,215,0,0.3)', paddingBottom: '0.5rem', color: 'var(--color-accent)' }}>
                        🎯 Real-World Use Cases & Outcomes
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {product.useCases.map((useCase, index) => (
                            <div key={index} style={{
                                background: 'rgba(0,0,0,0.3)',
                                borderRadius: '8px',
                                padding: '1rem',
                                borderLeft: '3px solid var(--color-primary)'
                            }}>
                                <h5 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1rem' }}>
                                    {useCase.title}
                                </h5>
                                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                                    {useCase.description}
                                </p>
                                <div style={{
                                    background: 'rgba(0,119,190,0.2)',
                                    padding: '0.5rem 0.75rem',
                                    borderRadius: '5px',
                                    fontSize: '0.85rem',
                                    color: 'var(--color-accent)',
                                    fontWeight: 'bold'
                                }}>
                                    📊 {useCase.metrics}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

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
