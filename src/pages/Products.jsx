import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import ShipmentCalculator from '../components/ShipmentCalculator';
import useMobile from '../hooks/useMobile';
import { products } from '../data/products';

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
            <Link
                to={`/products/${product.slug}`}
                onClick={(e) => e.stopPropagation()}
                aria-label={`${product.name} full details`}
                style={{ color: 'var(--color-accent)', fontSize: '13px', fontWeight: '600', textDecoration: 'none' }}
            >
                Full Details &rarr;
            </Link>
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

    return (
        <div style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--color-dark)', paddingBottom: '100px', color: 'var(--color-text)' }}>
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
