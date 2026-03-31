import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaEnvelope, FaPhone, FaPaperPlane } from 'react-icons/fa6';

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.12, triggerOnce: true });
  const [status, setStatus] = useState('idle');
  const [form, setForm] = useState({ email: '', message: '' });

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.email || !form.message) return;
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setForm({ email: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" ref={ref} className="contact-section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Contact
        </motion.h2>
        <motion.p
          className="contact-sub"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Ready to get started on your project?
        </motion.p>
        <motion.p
          className="contact-desc"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          Contact me now for a Free consultation.
        </motion.p>

        <motion.div
          className="contact-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <motion.a
            href="mailto:anjukumawat1004@gmail.com"
            className="contact-btn"
            whileHover={{ scale: 1.03, y: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            <FaEnvelope className="icon" /> anjukumawat1004@gmail.com
          </motion.a>
          <motion.a
            href="https://linkedin.com/in/anju-kumawat-4a601427b"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-btn"
            whileHover={{ scale: 1.03, y: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            <FaPhone className="icon" /> LinkedIn Profile
          </motion.a>
        </motion.div>

        <motion.p
          className="form-title"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          Get in touch using the form
        </motion.p>

        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          <div className="form-group">
            <input
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <textarea
              name="message"
              placeholder="Send a message to get started."
              value={form.message}
              onChange={handleChange}
            />
          </div>

          <motion.button
            type="submit"
            className="btn-submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            disabled={status === 'sending'}
          >
            {status === 'idle' && <><FaPaperPlane /> SUBMIT</>}
            {status === 'sending' && <>Sending...</>}
            {status === 'sent' && <>✓ Message Sent!</>}
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
