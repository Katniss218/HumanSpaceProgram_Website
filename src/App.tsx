import React, { useEffect, useState } from 'react';
import { MemoryRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Features from './pages/Features';
import Gallery from './pages/Gallery';
import Download from './pages/Download';
import Blog from './pages/Blog';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Cookies from './pages/Cookies';
import StarField from './components/ui/StarField';
import Rat from './components/ui/Rat';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [showRat, setShowRat] = useState(false);

  useEffect(() => {
    const handleRatToggle = () => setShowRat(prev => !prev);
    window.addEventListener('toggle-rat', handleRatToggle);
    return () => window.removeEventListener('toggle-rat', handleRatToggle);
  }, []);

  return (
    <Router>
      <div className="flex flex-col min-h-screen text-white font-sans selection:bg-space-accent selection:text-space-900 relative">
        <StarField enabled={true} density={150} />
        <Rat show={showRat} />
        <ScrollToTop />
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/features" element={<Features />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/download" element={<Download />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/cookies" element={<Cookies />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;