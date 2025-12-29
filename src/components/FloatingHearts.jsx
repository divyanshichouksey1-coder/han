import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useEffect, useState } from 'react';

const FloatingHearts = () => {
  const [windowHeight, setWindowHeight] = useState(1000);

  useEffect(() => {
    const updateHeight = () => {
      setWindowHeight(window.innerHeight);
    };
    
    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  const hearts = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 30 + 35,
    duration: Math.random() * 10 + 15,
    delay: Math.random() * 5,
    x: Math.random() * 100,
    opacity: Math.random() * 0.3 + 0.7,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute bottom-0"
          style={{
            left: `${heart.x}%`,
          }}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: -windowHeight - 100,
            opacity: [0, heart.opacity, heart.opacity, 0],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <Heart
            size={heart.size}
            className="text-rose fill-rose/60"
            style={{ filter: 'drop-shadow(0 2px 8px rgba(232, 180, 184, 0.6))' }}
          />
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;

