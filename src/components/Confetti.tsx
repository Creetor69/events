import { motion } from 'motion/react';
import { useMemo } from 'react';

/**
 * Confetti animation component specifically for Birthday mood
 */
export const Confetti = () => {
  const pieces = useMemo(() => {
    return Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: -20,
      size: 6 + Math.random() * 10,
      duration: 1.5 + Math.random() * 2,
      delay: Math.random() * 3,
      rotate: Math.random() * 720,
      color: ['#FF00FF', '#00FFFF', '#FFD700', '#FF1493', '#FFFFFF'][Math.floor(Math.random() * 5)],
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[60]">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -20, x: `${p.x}vw`, rotate: p.rotate, opacity: 0 }}
          animate={{
            y: '110vh',
            x: `${p.x + (Math.random() * 10 - 5)}vw`,
            rotate: p.rotate + 720,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeIn",
          }}
          className="absolute"
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          }}
        />
      ))}
    </div>
  );
};
