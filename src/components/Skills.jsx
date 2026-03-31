import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const categories = [
  {
    name: 'AI / ML / Data Science',
    skills: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'OpenCV', 'MediaPipe', 'YOLOv8', 'Signal Processing', 'OCR/HTR', 'LLM Integration'],
  },
  {
    name: 'Web Development',
    skills: ['JavaScript', 'React', 'Node.js', 'Express.js', 'Django', 'FastAPI', 'HTML/CSS', 'Bootstrap', 'EJS'],
  },
  {
    name: 'Databases & Tools',
    skills: ['MongoDB', 'MySQL', 'Git / GitHub', 'Postman', 'n8n', 'Cloudinary', 'MapTiler'],
  },
  {
    name: 'Languages',
    skills: ['Python', 'Java', 'JavaScript', 'C', 'SQL'],
  },
];

export default function Skills() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="skills" ref={ref}>
      <div className="container">
        <div className="skills-header">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            Skills
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Technologies I use to design, build, and deploy intelligent systems.
          </motion.p>
        </div>

        <div className="skills-categories">
          {categories.map((cat, ci) => (
            <motion.div
              className="skill-category"
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.2 + ci * 0.1 }}
            >
              <h3>{cat.name}</h3>
              <div className="skill-tags">
                {cat.skills.map((s, si) => (
                  <motion.span
                    className="skill-tag"
                    key={s}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.3 + ci * 0.1 + si * 0.03 }}
                    whileHover={{ y: -2, scale: 1.05 }}
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
