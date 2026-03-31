import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function ScrollSection({ children, id }) {
  const ref = useRef(null);
  
  // Track this specific section's scroll progress through the viewport
  const { scrollYProgress } = useScroll({
    target: ref,
    // Start tracking when top of section enters bottom of viewport
    // Stop tracking when bottom of section exits top of viewport
    offset: ["start end", "end start"]
  });

  // Smoothly interpolate the scale and opacity based on scroll position
  // 0.0 -> Section just appeared at bottom: Small & Transparent
  // 0.2 -> Section is fully visible: Normal size & Opaque
  // 0.8 -> Section still fully visible: Normal size & Opaque
  // 1.0 -> Section is leaving at top: Shrinks & Fades out
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <motion.div ref={ref} style={{ scale, opacity }} className="scroll-section-wrapper">
      {children}
    </motion.div>
  );
}
