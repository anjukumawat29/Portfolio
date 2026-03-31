import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  transition: { duration: 0.5, delay, ease: [0.4, 0, 0.2, 1] },
});

const stats = [
  { num: '9.7', label: 'CGPA' },
  { num: '5+', label: 'Projects' },
  { num: '1+', label: 'Publication' },
];

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section id="about" ref={ref}>
      <div className="container">
        <div className="about-grid">
          {/* Left text */}
          <div className="about-text">
            <motion.h2
              className="section-title"
              {...fadeUp(0)}
              animate={inView ? { opacity: 1, y: 0 } : {}}
            >
              About me
            </motion.h2>

            <motion.p {...fadeUp(0.1)} animate={inView ? { opacity: 1, y: 0 } : {}}>
              Hi there! I&apos;m Anju, a <strong>Computer Science student</strong> at Rajasthan College of Engineering for Women, with deep expertise in <strong>AI, Machine Learning</strong>, and software development.
            </motion.p>
            <motion.p {...fadeUp(0.2)} animate={inView ? { opacity: 1, y: 0 } : {}}>
              I build <strong>real-time computer vision</strong> pipelines for ADAS, <strong>ECG signal processing</strong> systems, <strong>OCR/HTR pipelines</strong>, and <strong>healthcare ML models</strong> that genuinely improve lives.
            </motion.p>
            <motion.p {...fadeUp(0.3)} animate={inView ? { opacity: 1, y: 0 } : {}}>
              I published a research paper at <strong>NCEPST 2025</strong> on deepfake analysis and am a <strong>Goldman Sachs Catalyst Program</strong> alumna.
            </motion.p>

            <div className="about-stats">
              {stats.map((s, i) => (
                <motion.div
                  className="stat-card"
                  key={s.label}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.08 }}
                  whileHover={{ y: -3, borderColor: 'rgba(35,206,107,0.5)' }}
                >
                  <div className="stat-number">{s.num}</div>
                  <div className="stat-label">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </div>


        </div>
      </div>
    </section>
  );
}
