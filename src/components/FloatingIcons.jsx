import { useMemo } from 'react';

const icons = [
  '🐍', '☕', '⚛️', '📜', '🎨', '🅱️',
  '🟢', '🍃', '📊', '🔢', '🤖', '⚡',
  '🖥️', '📮', '🗄️', '🌐', '🔬', '💡',
  '🧠', '👁️', '🏃', '📈', '🔧', '📄',
];

export default function FloatingIcons() {
  const items = useMemo(() => {
    return icons.map((icon, i) => {
      const left = Math.random() * 95;
      const size = 1.2 + Math.random() * 1.4;
      const duration = 18 + Math.random() * 28;
      const delay = -(Math.random() * duration);
      const opacity = 0.08 + Math.random() * 0.12;
      return (
        <span
          key={i}
          className="floating-icon"
          style={{
            left: `${left}%`,
            fontSize: `${size}rem`,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
            opacity,
          }}
        >
          {icon}
        </span>
      );
    });
  }, []);

  return <div className="floating-icons">{items}</div>;
}
