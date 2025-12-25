import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Lenis from '@studio-freight/lenis';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import GlobalReach from './pages/GlobalReach';
import Contact from './pages/Contact';

import MagicParticles from './components/MagicParticles';
import FAB from './components/FAB';
import Loader from './components/Loader';
import Cursor from './components/Cursor';
import LiveDashboard from './components/LiveDashboard';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Smooth Scroll Integration
    const lenis = new Lenis({
      duration: 2.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Loader Timeout (Simulate asset loading)
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Cursor />

        <AnimatePresence mode="wait">
          {loading && <Loader key="loader" />}
        </AnimatePresence>

        {!loading && (
          <>
            <MagicParticles />
            <LiveDashboard />
            <FAB />
            <Navbar />
            <main style={{ flex: 1, position: 'relative', zIndex: 10 }}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/global-reach" element={<GlobalReach />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </main>
            <Footer />
          </>
        )}
      </div>
    </Router>
  );
}

export default App;
