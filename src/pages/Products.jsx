import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import ShipmentCalculator from '../components/ShipmentCalculator';
import useMobile from '../hooks/useMobile';

const products = [
    {
        id: 1,
        name: 'Free Flow Fine Salt',
        category: 'Edible & Industrial',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Salt_in_a_bowl.jpg',
        desc: 'A staple in standard food processing and chemical manufacturing, triple-refined for flow consistency. Extracted from pure free flow salt, it is a key raw material for tanning, pottery, bleaching, soap, and the chemical industry.',
        specs: { nacl: '99.2%', moisture: '0.2%', whiteness: '96', texture: 'Fine Flow' },
        applications: [
            'Food Processing',
            'Poultry Feed Manufacturing',
            'Cattle Feed Manufacturing',
            'Water-Softening',
            'Pharmaceuticals',
            'Textile Dyeing',
            'Electrolysis',
            'Tanning & Bleaching',
            'Detergents & Soap'
        ],
        useCases: [
            {
                title: 'Food Industry - Automated Processing',
                description: 'Simplifies bulk handling with automated systems for precise dispensing.',
                metrics: '15-20% reduction in salt wastage • 10% increase in processing speed'
            },
            {
                title: 'Chemical & Industrial Applications',
                description: 'Ideal as raw material in electrolysis, tanning, pottery, bleaching, and soap manufacturing.',
                metrics: 'Certified PPM-Limit Tolerances • Heavy Metal Free'
            }
        ]
    },
    {
        id: 2,
        name: 'Powder Salt',
        category: 'Edible & Industrial',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Agarose_powder.jpg',
        desc: 'Micro-fine crystal powder salt, customized for rapid dissolution and uniform mixing. The fine texture of crystal powder salt makes it a staple in food processing, soap making, and modern industrial chemistry.',
        specs: { nacl: '99.0%', moisture: '0.15%', whiteness: '98', mesh: '200' },
        applications: [
            'Food Processing',
            'Poultry Feed Manufacturing',
            'Cattle Feed Manufacturing',
            'Water-Softening',
            'Pharmaceuticals',
            'Textile Dyeing',
            'Electrolysis',
            'Tanning & Bleaching',
            'Detergents & Soap',
            'Pigments & Dyes',
            'Demineralization of Water',
            'Deicing & Industrial Thawing'
        ]
    },
    {
        id: 3,
        name: 'Celtic Sea Salt',
        category: 'Premium Edible',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sea_salt_large_grain_V1.jpg',
        desc: 'Artisanal organic sea salt harvested using low-temperature solar crystallization. Rich in electrolytes like sodium, potassium, and magnesium to maintain fluid balance, nerve function, and proper hydration.',
        specs: { electrolytes: 'Rich', size: 'Small & Lightweight', iodine: 'Non-Iodized', quality: 'Tuticorin Source' },
        applications: [
            'Premium Culinary Seasoning',
            'Organic Health & Wellness',
            'Fluid Balance & Hydration',
            'Nerve & Muscle Support',
            'Dietary Electrolyte Blends'
        ],
        useCases: [
            {
                title: 'Nerve & Muscle Function',
                description: 'Essential minerals play critical roles in supporting nerve signal transduction and muscle activity.',
                metrics: 'Naturally balanced magnesium and potassium traces'
            },
            {
                title: 'Hydration & Fluid Balance',
                description: 'Contributes to maintaining proper hydration levels when consumed in moderation.',
                metrics: 'Typically non-iodized organic crystalline structure'
            }
        ]
    },
    {
        id: 4,
        name: 'Non-Iodised Sea Salt',
        category: 'Edible & Industrial',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/San_diego_bay_salt_pile.jpg',
        desc: 'Minimally processed natural sea salt produced by evaporating seawater without any added iodine or artificial anti-caking agents.',
        specs: { nacl: '98.5%', processing: 'Minimal', additives: 'None', iodine: 'Non-Iodized' },
        applications: [
            'Food Processing',
            'Poultry Feed Manufacturing',
            'Cattle Feed Manufacturing',
            'Water-Softening',
            'Pharmaceuticals',
            'Textile Dyeing',
            'Electrolysis & Chlorination',
            'Tanning & Curing',
            'Detergents & Soap',
            'Pigments & Fine Chemicals',
            'Demineralization of Water',
            'Deicing & Industrial Thawing'
        ]
    },
    {
        id: 5,
        name: 'Non-Iodised Crystal Salt',
        category: 'Edible & Industrial',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rock_salt_(halitite)_7.jpg?width=800',
        desc: 'Large cubic crystal mineral-rich salt valued for its large structure, gradual dissolution properties, and lack of intensive processing. Its uses span culinary arts, preservation, and chemical industries.',
        specs: { nacl: '98.5%', structure: 'Large Crystal', processing: 'Artisanal', iodine: 'Non-Iodized' },
        applications: [
            'Culinary Arts & Preservation',
            'Food Processing',
            'Poultry Feed Manufacturing',
            'Cattle Feed Manufacturing',
            'Water-Softening',
            'Pharmaceuticals',
            'Textile Dyeing',
            'Electrolysis & Chlorination',
            'Tanning & Soap',
            'Pigments & Demineralization',
            'Deicing & Industrial Thawing'
        ]
    },
    {
        id: 6,
        name: 'Non-Iodised Free Flow Salt',
        category: 'Textile Industrial',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Salt_Farmers_-_Pak_Thale-edit1.jpg',
        desc: 'Specialized low-PPM free flow salt produced in our Tuticorin factory from high-purity crystal salt. Optimized as an electrolyte driver for fabric dye fixation, soap-making, and industrial chemistry.',
        specs: { nacl: '99.0%', ppm: 'Low Limits', source: 'Crystals', iodine: 'Non-Iodized' },
        applications: [
            'Low PPM Textile Dyeing',
            'Food Processing',
            'Poultry Feed Manufacturing',
            'Cattle Feed Manufacturing',
            'Water-Softening',
            'Pharmaceuticals',
            'Electrolysis',
            'Tanning & Pottery',
            'Detergents & Bleaching',
            'Pigments & Soap',
            'Demineralization of Water'
        ]
    },
    {
        id: 7,
        name: 'Aquaculture Salt',
        category: 'Marine Specialized',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sea_salt_large_grain_V1.jpg',
        desc: 'Produced specifically for aquaculture cultivation, in which the magnesium, calcium, and all other mineral components are of superior quality to optimize hatchery survival rates.',
        specs: { magnesium: 'Superior', calcium: 'Superior', purity: 'Premium', purpose: 'Aquaculture' },
        applications: [
            'Aquaculture Ponds',
            'Shrimp Hatcheries',
            'Fish Cultivation Farms',
            'Marine Life Habitats',
            'Water Quality Control'
        ]
    },
    {
        id: 8,
        name: 'Pickling Salt',
        category: 'Preservation Edible',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Salt_shaker_on_white_background.jpg',
        desc: 'Manufactured specifically for pickles and snack preservation. We supply two premium types: superior quality crystal salt and superior quality free flow salt, with low moisture and zero insolubles.',
        specs: { moisture: 'Low (<0.15%)', insolubles: 'Minimal', grade: 'Superior', variants: 'Crystal & Free Flow' },
        applications: [
            'Commercial Pickle Production',
            'Uniform Snack Seasoning (Chips, Popcorn)',
            'Blending & Dry Seasoning Mixes',
            'Hotel & Restaurant Kitchens',
            'Cured Meat Preservative',
            'Bakery Product Blending'
        ],
        useCases: [
            {
                title: 'Uniform Seasoning & Taste',
                description: 'Used in automated snack lines to ensure consistent taste profiles on chips and popcorn.',
                metrics: 'Fine granules dissolve and blend instantly'
            },
            {
                title: 'Professional Kitchens & Hospitality',
                description: 'Preferred by hotels and restaurant chains for accurate measurement and ease of handling in fast-paced kitchens.',
                metrics: 'Accurate dry measuring, low moisture flow'
            }
        ]
    }
];

const ProductCard = ({ product, onClick }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        whileHover={{ y: -8 }}
        onClick={() => onClick(product)}
        transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
        viewport={{ once: true }}
        style={{
            background: 'var(--color-dark-surface)',
            border: '1px solid rgba(255, 255, 255, 0.04)',
            borderRadius: '24px',
            padding: '24px',
            cursor: 'pointer',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            minHeight: '420px',
            transition: 'border-color 0.3s ease, box-shadow 0.3s ease'
        }}
        onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--color-accent)';
            e.currentTarget.style.boxShadow = '0 15px 35px rgba(191, 148, 86, 0.06)';
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.04)';
            e.currentTarget.style.boxShadow = 'none';
        }}
    >
        <div>
            <div style={{
                height: '180px',
                borderRadius: '16px',
                marginBottom: '20px',
                overflow: 'hidden',
                position: 'relative'
            }}>
                <img
                    src={product.image}
                    alt={product.name}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                    }}
                />
            </div>

            <span style={{
                fontSize: '10px',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                fontWeight: '600',
                color: 'var(--color-accent)'
            }}>
                {product.category}
            </span>

            <h3 style={{
                fontSize: '20px',
                margin: '8px 0 10px',
                color: 'var(--color-text)',
                fontFamily: 'var(--font-heading)',
                fontWeight: '600',
                letterSpacing: '-0.02em'
            }}>
                {product.name}
            </h3>

            <p style={{
                color: 'var(--color-text-muted)',
                fontSize: '13px',
                lineHeight: '1.5',
                letterSpacing: '-0.01em'
            }}>
                {product.desc}
            </p>
        </div>

        <div style={{ marginTop: '20px', borderTop: '1px solid var(--color-glass-border)', paddingTop: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '11px', color: 'rgba(var(--color-text-rgb), 0.4)', textTransform: 'uppercase' }}>Specs Sheet Available</span>
            <span style={{ color: 'var(--color-accent)', fontSize: '13px', fontWeight: '600' }}>View Specs &rarr;</span>
        </div>
    </motion.div>
);

const ProductModal = ({ product, onClose }) => {
    const [activeTab, setActiveTab] = useState('specs');

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
                position: 'fixed',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'rgba(0,0,0,0.85)',
                backdropFilter: 'blur(20px)',
                zIndex: 2000,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px'
            }}
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.95, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 30 }}
                onClick={(e) => e.stopPropagation()}
                style={{
                    background: 'var(--color-dark-surface)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '28px',
                    padding: '40px',
                    maxWidth: '640px',
                    width: '100%',
                    position: 'relative',
                    boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
                    maxHeight: '90vh',
                    overflowY: 'auto'
                }}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '20px',
                        right: '20px',
                        background: 'rgba(255,255,255,0.05)',
                        border: 'none',
                        color: '#f5f5f7',
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        fontSize: '1.2rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    &times;
                </button>

                <div style={{ marginBottom: '25px' }}>
                    <span style={{ color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '11px', fontWeight: '600' }}>{product.category} Series</span>
                    <h2 style={{ fontSize: '28px', margin: '5px 0 0', color: 'var(--color-text)', fontFamily: 'var(--font-heading)', fontWeight: '700', letterSpacing: '-0.03em' }}>{product.name}</h2>
                </div>

                {/* Tabs Selector */}
                <div style={{
                    display: 'flex',
                    background: 'var(--color-dark)',
                    borderRadius: '14px',
                    padding: '4px',
                    marginBottom: '30px',
                    border: '1px solid var(--color-glass-border)'
                }}>
                    {['specs', 'applications', 'useCases'].map((tab) => {
                        // Skip Use Cases tab if product does not have any
                        if (tab === 'useCases' && !product.useCases) return null;
                        
                        const labels = { specs: 'Specs', applications: 'Applications', useCases: 'Real Outcomes' };
                        const isActive = activeTab === tab;
                        return (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                style={{
                                    flex: 1,
                                    padding: '10px',
                                    border: 'none',
                                    background: isActive ? 'var(--color-accent)' : 'transparent',
                                    color: isActive ? '#000000' : '#86868b',
                                    borderRadius: '10px',
                                    fontWeight: '600',
                                    fontSize: '13px',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                {labels[tab]}
                            </button>
                        );
                    })}
                </div>

                {/* Tab Content */}
                <div style={{ minHeight: '180px' }}>
                    {activeTab === 'specs' && (
                        <div style={{ background: 'var(--color-dark-surface)', borderRadius: '18px', padding: '24px', border: '1px solid var(--color-glass-border)' }}>
                            <h4 style={{ color: 'var(--color-text)', marginBottom: '15px', fontSize: '15px', fontWeight: '600' }}>Chemical Analytics</h4>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                {Object.entries(product.specs).map(([key, value]) => (
                                    <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                        <span style={{ color: 'var(--color-text-muted)', textTransform: 'capitalize', fontSize: '11px', fontWeight: '600' }}>{key}</span>
                                        <span style={{ fontWeight: '700', color: 'var(--color-text)', fontSize: '15px' }}>{value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'applications' && (
                        <div style={{ background: 'var(--color-dark-surface)', borderRadius: '18px', padding: '24px', border: '1px solid var(--color-glass-border)' }}>
                            <h4 style={{ color: 'var(--color-text)', marginBottom: '15px', fontSize: '15px', fontWeight: '600' }}>Industrial Integrations</h4>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                {product.applications.map((app, index) => (
                                    <div key={index} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        color: 'var(--color-text-muted)',
                                        fontSize: '13px'
                                    }}>
                                        <span style={{ color: 'var(--color-accent)', marginRight: '8px', fontSize: '1.2rem', lineHeight: '0' }}>•</span>
                                        {app}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'useCases' && product.useCases && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {product.useCases.map((useCase, index) => (
                                <div key={index} style={{
                                    background: 'var(--color-dark-surface)',
                                    borderRadius: '18px',
                                    padding: '20px',
                                    borderLeft: '4px solid var(--color-accent)',
                                    borderTop: '1px solid var(--color-glass-border)',
                                    borderRight: '1px solid var(--color-glass-border)',
                                    borderBottom: '1px solid var(--color-glass-border)'
                                }}>
                                    <h5 style={{ color: 'var(--color-text)', marginBottom: '6px', fontSize: '15px', fontWeight: '600' }}>{useCase.title}</h5>
                                    <p style={{ color: 'var(--color-text-muted)', fontSize: '12px', marginBottom: '12px', lineHeight: '1.5' }}>{useCase.description}</p>
                                    <div style={{
                                        background: 'rgba(191, 148, 86, 0.1)',
                                        padding: '10px 14px',
                                        borderRadius: '10px',
                                        fontSize: '12px',
                                        color: 'var(--color-accent)',
                                        fontWeight: '700',
                                        letterSpacing: '-0.01em'
                                    }}>
                                        📈 {useCase.metrics}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Final Quote CTA */}
                <div style={{ marginTop: '30px', display: 'flex', gap: '15px' }}>
                    <Link to="/contact" style={{ flex: 1, textDecoration: 'none' }}>
                        <button style={{
                            width: '100%',
                            background: '#ffffff',
                            color: '#000000',
                            border: 'none',
                            padding: '12px',
                            borderRadius: '14px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            fontSize: '14px',
                            transition: 'all 0.3s ease'
                        }}>
                            Request Quote
                        </button>
                    </Link>
                    <button
                        onClick={onClose}
                        style={{
                            flex: 1,
                            background: 'transparent',
                            color: 'var(--color-text)',
                            border: '1px solid var(--color-glass-border)',
                            padding: '12px',
                            borderRadius: '14px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            fontSize: '14px',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        Close Details
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
};

const Products = () => {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const isMobile = useMobile();

    const packagingPacks = [
        { title: "Aquaculture Grade", weight: "50 KG Pack", img: "/textures/bag_aquaculture.jpg", label: "Specially formulated for shrimp and marine cultivation." },
        { title: "Pickling Superior", weight: "50 KG Pack", img: "/textures/bag_pickling.jpg", label: "High-density preservation crystals, minimal moisture.", highlight: true },
        { title: "Non-Iodised Crystal", weight: "50 KG Pack", img: "/textures/bag_crystal_new.jpg", label: "Artisanal raw solar salt with zero chemical additives." }
    ];

    const schemaData = {
        "@context": "https://schema.org",
        "@graph": products.map(p => ({
            "@type": "Product",
            "name": p.name,
            "description": p.desc,
            "image": p.image,
            "category": p.category,
            "brand": {
                "@type": "Brand",
                "name": "Ramesh Salt"
            },
            "offers": {
                "@type": "AggregateOffer",
                "priceCurrency": "INR",
                "lowPrice": "0",
                "offerCount": "1",
                "availability": "https://schema.org/InStock",
                "seller": {
                    "@type": "Organization",
                    "name": "Ramesh Salt"
                }
            }
        }))
    };

    return (
        <div style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--color-dark)', paddingBottom: '100px', color: 'var(--color-text)' }}>
            <script type="application/ld+json">
                {JSON.stringify(schemaData)}
            </script>
            <div style={{ padding: '0 24px', maxWidth: '1024px', margin: '0 auto' }}>

                {/* Page Header */}
                <header style={{ margin: '60px 0 80px', textAlign: 'center' }}>
                    <span style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-accent)' }}>Mineral Catalog</span>
                    <motion.h1
                        initial={{ opacity: 0, y: -15 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{
                            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                            marginBottom: '15px',
                            fontFamily: 'var(--font-heading)',
                            fontWeight: '800',
                            letterSpacing: '-0.035em'
                        }}
                    >
                        Which Salt is Right for <br />
                        <span style={{
                            display: 'inline-block',
                            background: 'linear-gradient(135deg, var(--color-text) 0%, var(--color-text-muted) 60%, var(--color-accent) 100%)',
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>Your Production?</span>
                    </motion.h1>
                    <p style={{ color: 'var(--color-text-muted)', maxWidth: '580px', margin: '0 auto', fontSize: '14px', lineHeight: '1.6' }}>
                        From bulk chemical dye execution baths to high-integrity culinary salting, we engineer sodium-chloride crystals that satisfy precise industrial tolerances.
                    </p>
                </header>

                {/* Refined 2D Bento Packaging Portfolio Showcase */}
                <div style={{ marginBottom: '80px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <span style={{ fontSize: '10px', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-accent)' }}>Premium Standard</span>
                        <h3 style={{ fontSize: '24px', fontFamily: 'var(--font-heading)', fontWeight: '600', color: 'var(--color-text)', marginTop: '5px', letterSpacing: '-0.02em' }}>Export Packaging Portfolio</h3>
                    </div>
                    
                    {/* Bento Grid Packaging Cards */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: isMobile ? '1fr' : '1fr 1.2fr 1fr',
                        gap: '24px',
                        alignItems: 'center'
                    }}>
                        {packagingPacks.map((pack, index) => (
                            <div
                                key={index}
                                style={{
                                    background: 'var(--color-card-bg)',
                                    backdropFilter: 'saturate(180%) blur(20px)',
                                    WebkitBackdropFilter: 'saturate(180%) blur(20px)',
                                    borderRadius: '28px',
                                    padding: '30px',
                                    border: pack.highlight ? '1px solid var(--color-accent)' : '1px solid var(--color-card-border)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    textAlign: 'center',
                                    boxShadow: '0 20px 40px var(--color-card-shadow)',
                                    minHeight: pack.highlight ? '460px' : '410px',
                                    position: 'relative'
                                }}
                            >
                                {pack.highlight && (
                                    <span style={{
                                        position: 'absolute',
                                        top: '20px',
                                        background: 'var(--color-accent)',
                                        color: '#000000',
                                        padding: '4px 10px',
                                        fontSize: '9px',
                                        fontWeight: '700',
                                        borderRadius: '10px',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.05em'
                                    }}>
                                        Signature Grade
                                    </span>
                                )}
                                
                                <img
                                    src={pack.img}
                                    alt={pack.title}
                                    style={{
                                        width: pack.highlight ? '190px' : '150px',
                                        height: 'auto',
                                        borderRadius: '8px',
                                        marginBottom: '20px',
                                        boxShadow: '0 15px 30px var(--color-card-shadow)',
                                        transform: pack.highlight ? 'scale(1.05)' : 'none',
                                        transition: 'transform 0.3s ease'
                                    }}
                                />
                                
                                <h4 style={{ fontSize: '16px', color: 'var(--color-text)', fontWeight: '600', marginBottom: '4px', letterSpacing: '-0.015em' }}>{pack.title}</h4>
                                <span style={{ fontSize: '11px', color: 'var(--color-accent)', fontWeight: '600', marginBottom: '8px', display: 'block' }}>{pack.weight}</span>
                                <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', lineHeight: '1.5', margin: 0 }}>{pack.label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Product Catalog Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '30px'
                }}>
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} onClick={setSelectedProduct} />
                    ))}
                </div>

                {/* Shipment Logistics Planner Tool */}
                <ShipmentCalculator />

                {/* Specification Modals */}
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
