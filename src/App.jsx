import { Routes, Route } from 'react-router-dom';
import { useState, useEffect, lazy, Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';
import Lenis from '@studio-freight/lenis';
import useMobile from './hooks/useMobile';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import FAB from './components/FAB';
import Loader from './components/Loader';
import Cursor from './components/Cursor';
import AnalyticsTracker from './components/AnalyticsTracker';
import SeoManager from './components/SeoManager';
import ScrollToTop from './components/ScrollToTop';
import './styles/content-pages.css';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Products = lazy(() => import('./pages/Products'));
const GlobalReach = lazy(() => import('./pages/GlobalReach'));
const Contact = lazy(() => import('./pages/Contact'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Thoothukudi = lazy(() => import('./pages/Thoothukudi'));
const NotFound = lazy(() => import('./pages/NotFound'));

function App() {
  const [loading, setLoading] = useState(true);
  const isMobile = useMobile();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2, // Refined duration for slightly speedier and snappier smooth scrolling
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 1400);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
      <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <SeoManager />
        <ScrollToTop />
        <AnalyticsTracker />
        {!isMobile && <Cursor />}

        <AnimatePresence mode="wait">
          {loading && <Loader key="loader" />}
        </AnimatePresence>

        {/* Always rendered, under the loader, so the content is in the page's HTML */}
            <FAB />
            <Navbar />
            <main style={{ flex: 1, position: 'relative', zIndex: 10 }}>
              <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/global-reach" element={<GlobalReach />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/products/:slug" element={<ProductDetail />} />
                  <Route path="/salt-manufacturer-thoothukudi" element={<Thoothukudi />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
      </div>
  );
}

export default App;
