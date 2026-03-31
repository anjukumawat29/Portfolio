import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaArrowUpRightFromSquare, FaFolderOpen } from 'react-icons/fa6';

const projects = [
  {
    title: 'EduVision — AI Classroom Monitoring & Attention Analysis',
    desc: 'Real-time AI system for student attention analysis and classroom behaviour monitoring. Uses computer vision to track head pose, gaze direction, and engagement levels with live dashboard analytics for educators.',
    tags: ['Python', 'OpenCV', 'MediaPipe', 'YOLOv8'],
    github: 'https://github.com/anjukumawat29',
  },
  {
    title: 'Heart Attack Predictor',
    desc: 'Healthcare ML system for heart attack risk prediction using Random Forest achieving 95% accuracy. Includes complete data preprocessing pipelines, feature engineering, and a GUI-based desktop deployment with Tkinter.',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'Tkinter'],
    github: 'https://github.com/anjukumawat29',
  },
  {
    title: 'AI-Powered Chatbot',
    desc: 'LLM-powered conversational system using LLaMA3 via Groq API, with advanced prompt engineering, real-time response handling, task automation (web search, system commands), and scalable FastAPI backend.',
    tags: ['Python', 'FastAPI', 'LLaMA3', 'Groq API'],
    github: 'https://github.com/anjukumawat29',
  },
  {
    title: 'TravaHome — Travel Listing App',
    desc: 'Full-stack Airbnb-like travel platform with MVC architecture. User authentication, category filtering, review system, image uploads via Cloudinary, geocoding with MapTiler, and listing dashboards.',
    tags: ['Node.js', 'Express', 'MongoDB', 'EJS'],
    github: 'https://github.com/anjukumawat29',
  },
  {
    title: 'ECG Signal Processing System',
    desc: 'Real-time ECG signal analysis for accurate BPM detection and clinical feature extraction. Integrated with LLM-based post-processing for structured healthcare data interpretation.',
    tags: ['Python', 'Signal Processing', 'OCR/HTR', 'LLM'],
    github: 'https://github.com/anjukumawat29',
  },
  {
    title: 'ADAS Computer Vision Pipeline',
    desc: 'Building real-time computer vision pipelines for Advanced Driver Assistance Systems — implementing object detection algorithms for road-scene analysis and optimization at Blazonlabs Infotech.',
    tags: ['Python', 'OpenCV', 'YOLO', 'Deep Learning'],
    github: 'https://github.com/anjukumawat29',
  },
];

export default function Projects() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="projects" ref={ref}>
      <div className="container">
        <div className="projects-header">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            My Projects
          </motion.h2>
        </div>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <motion.div
              className="project-card"
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -5 }}
            >
              <div className="project-header">
                <FaFolderOpen className="project-folder" />
                <div className="project-links-icons">
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="project-link-icon" title="GitHub">
                    <FaGithub />
                  </a>
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noopener noreferrer" className="project-link-icon" title="Demo">
                      <FaArrowUpRightFromSquare />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.desc}</p>

              <div className="project-tags">
                {p.tags.map(t => <span className="project-tag" key={t}>{t}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
