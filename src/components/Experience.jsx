import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const items = [
  {
    date: 'Nov 2025 – Present',
    title: 'AI/ML Intern — Computer Vision',
    org: 'Blazonlabs Infotech Pvt. Ltd.',
    details: [
      'Building real-time computer vision pipelines for ADAS — object detection for road-scene analysis',
      'Developed ECG signal processing system for BPM detection and clinical feature extraction',
      'Built OCR/HTR text extraction pipelines with LLM-based post-processing',
    ],
  },
  {
    date: 'Jul 2024 – Aug 2024',
    title: 'Machine Learning Intern',
    org: 'Edureka Learning Center',
    details: [
      'Built heart disease prediction model using ML with full data preprocessing',
      'Feature engineering, model selection, and performance tuning',
    ],
  },
  {
    date: '2024',
    title: 'GenAI Powered Data Analytics Job Simulation',
    org: 'Tata Group — via Forage',
    details: [
      'Completed GenAI-powered data analytics simulation with real Tata Group datasets',
      'Data visualization, insight generation, and executive-level reporting using AI workflows',
    ],
  },
  {
    date: '2022 – 2026',
    title: 'B.Tech — Computer Science & Engineering',
    org: 'Rajasthan College of Engineering for Women',
    details: ['CGPA: 9.63 / 10', 'Higher Secondary (XII): 99.40%', 'Secondary (X): 93.33%'],
  },
  {
    date: '2025',
    title: 'Research Publication — NCEPST 2025',
    org: 'National Conference',
    details: ['"Deepfake Uncovered: Analyzing Cases and Crafting Solutions"'],
  },
  {
    date: '2024',
    title: 'Goldman Sachs Catalyst Program',
    org: 'Goldman Sachs',
    details: ['Selected for industry mentorship & leadership development program'],
  },
];

export default function Experience() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="experience" ref={ref}>
      <div className="container">
        <div className="exp-header">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            Experience & Education
          </motion.h2>
        </div>

        <div className="timeline">
          {items.map((item, i) => (
            <motion.div
              className="tl-item"
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="tl-dot" />
              <div className="tl-date">{item.date}</div>
              <div className="tl-title">{item.title}</div>
              <div className="tl-org">{item.org}</div>
              <div className="tl-desc">
                <ul>
                  {item.details.map((d, j) => <li key={j}>{d}</li>)}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
