import { motion, AnimatePresence } from 'motion/react';
import { useState, useMemo } from 'react';

/**
 * Petals animation component
 */
export const Petals = () => {
  const petals = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: -20,
      size: 10 + Math.random() * 20,
      duration: 10 + Math.random() * 20,
      delay: Math.random() * 20,
      rotate: Math.random() * 360,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ y: -20, x: `${petal.x}vw`, rotate: petal.rotate, opacity: 0 }}
          animate={{
            y: '110vh',
            x: `${petal.x + (Math.random() * 20 - 10)}vw`,
            rotate: petal.rotate + 360,
            opacity: [0, 0.4, 0.4, 0],
          }}
          transition={{
            duration: petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: "linear",
          }}
          className="absolute"
        >
          <svg
            width={petal.size}
            height={petal.size}
            viewBox="0 0 24 24"
            fill="none"
            className="text-marigold opacity-30"
          >
            <path
              d="M12 2C12 2 15 8 18 11C21 14 21 18 18 20C15 22 12 22 12 22C12 22 9 22 6 20C3 18 3 14 6 11C9 8 12 2 12 2Z"
              fill="currentColor"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};
