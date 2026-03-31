import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedinIn, FaEnvelope, FaWhatsapp } from 'react-icons/fa6';

/* Typing effect */
function useTyping(strings, speed = 80, delSpeed = 40, hold = 2200) {
  const [text, setText] = useState('');
  const [idx, setIdx] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const cur = strings[idx];
    let t;
    if (!del) {
      if (text.length < cur.length) t = setTimeout(() => setText(cur.slice(0, text.length + 1)), speed);
      else t = setTimeout(() => setDel(true), hold);
    } else {
      if (text.length > 0) t = setTimeout(() => setText(cur.slice(0, text.length - 1)), delSpeed);
      else { setDel(false); setIdx((idx + 1) % strings.length); }
    }
    return () => clearTimeout(t);
  }, [text, del, idx, strings, speed, delSpeed, hold]);

  return text;
}

const roles = [
  'AI/ML Engineer',
  'Computer Vision Developer',
  'Healthcare AI Researcher',
  'Full-Stack Developer',
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] },
});

export default function Hero() {
  const typed = useTyping(roles);

  return (
    <section className="hero" id="hero">
      <div className="container">
        <div className="hero-grid">
          {/* Left text */}
          <div>
            <motion.p className="hero-hello" {...fadeUp(0)}>
              Hello <span className="wave">👋</span>, I&apos;m
            </motion.p>

            <motion.h1 className="hero-name" {...fadeUp(0.1)}>
              Anju Kumawat
            </motion.h1>

            <motion.h3 className="hero-role" {...fadeUp(0.2)}>
              {typed}<span className="cursor" />
            </motion.h3>

            <motion.p className="hero-exp" {...fadeUp(0.3)}>
              B.Tech CSE · CGPA 9.7
            </motion.p>

            <motion.a
              href="#contact"
              className="btn-primary"
              {...fadeUp(0.4)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Contact
            </motion.a>

            <motion.div className="hero-social" {...fadeUp(0.5)}>
              {[
                { icon: <FaLinkedinIn />, href: 'https://linkedin.com/in/anju-kumawat-4a601427b' },
                { icon: <FaGithub />, href: 'https://github.com/anjukumawat29' },
                { icon: <FaWhatsapp />, href: 'https://wa.me/' },
                { icon: <FaEnvelope />, href: 'mailto:anjukumawat1004@gmail.com' },
              ].map((s, i) => (
                <motion.a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  whileHover={{ y: -3, scale: 1.15 }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right illustration / avatar */}
          <motion.div
            className="hero-avatar"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <img src="/profile.png" alt="Anju Kumawat" className="hero-illustration" style={{ borderRadius: '50%', border: '4px solid var(--green)' }} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
