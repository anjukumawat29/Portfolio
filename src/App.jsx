import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MobileMenu from './components/MobileMenu';
import FloatingIcons from './components/FloatingIcons';
import ScrollSection from './components/ScrollSection';
import './index.css';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <FloatingIcons />
      <AnimatePresence>
        {menuOpen && <MobileMenu close={() => setMenuOpen(false)} />}
      </AnimatePresence>
      <Navbar menuOpen={menuOpen} toggleMenu={() => setMenuOpen(v => !v)} />
      <ScrollSection><Hero /></ScrollSection>
      <ScrollSection><About /></ScrollSection>
      <ScrollSection><Skills /></ScrollSection>
      <ScrollSection><Projects /></ScrollSection>
      <ScrollSection><Experience /></ScrollSection>
      <ScrollSection><Contact /></ScrollSection>
      <Footer />
    </>
  );
}

export default App;
