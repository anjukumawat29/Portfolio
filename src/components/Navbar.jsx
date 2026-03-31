import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Navbar({ menuOpen, toggleMenu }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Home', href: '#hero' },
    { label: 'About Me', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={scrolled ? 'scrolled' : ''}>
      <div className="nav-inner">
        <motion.div
          className="nav-logo"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          &lt;<span>Anju Kumawat</span>/&gt;
        </motion.div>

        <div className="nav-links">
          {links.map(l => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </div>

        <a href="https://drive.google.com/file/d/1f9vNBiXDRd8lhBT0HE8H2KP1NiDzv1XT/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="nav-cta" style={{ marginLeft: '1rem' }}>Resume</a>

        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={toggleMenu}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}
