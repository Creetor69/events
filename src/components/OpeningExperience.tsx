import { motion } from 'motion/react';
import { Petals } from './Petals';

interface OpeningExperienceProps {
  onEnter: () => void;
  key?: string;
}

export const OpeningExperience = ({ onEnter }: OpeningExperienceProps) => {
  return (
    <div className="fixed inset-0 bg-ivory flex flex-col items-center justify-center z-[100] overflow-hidden">
      <Petals />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="text-center px-6"
      >
        <h1 className="text-4xl md:text-6xl text-deep-maroon font-serif italic mb-8 tracking-wide">
          “Every Celebration Has A Heartbeat.”
        </h1>
        
        <div className="relative group cursor-pointer" onClick={onEnter} id="enter-website-seal">
          <motion.div
            animate={{ 
              rotate: [0, 5, -5, 0],
              scale: [1, 1.02, 1]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-32 h-32 md:w-40 md:h-40 rounded-full invitation-seal flex items-center justify-center p-4 relative z-10"
          >
            <div className="w-full h-full rounded-full flex flex-col items-center justify-center text-deep-maroon">
              <span className="text-[10px] uppercase tracking-[0.2em] font-sans text-center px-4 leading-tight">
                Step Into <br/> The Light
              </span>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileHover={{ opacity: 1, scale: 1.2 }}
            className="absolute inset-0 rounded-full bg-rose-gold/20 blur-xl -z-10 transition-all duration-700"
          />
        </div>
      </motion.div>

      {/* Traditional Motif Illustration */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.05 }}
        transition={{ delay: 1, duration: 3 }}
        className="absolute inset-0 pointer-events-none flex items-center justify-center"
      >
        <svg width="800" height="800" viewBox="0 0 100 100" className="text-marigold animate-[spin_120s_linear_infinite]">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.1" strokeDasharray="1 2" />
          <path d="M50 5 L55 45 L95 50 L55 55 L50 95 L45 55 L5 50 L45 45 Z" fill="none" stroke="currentColor" strokeWidth="0.2" />
          {/* Add more mandala-like paths if needed */}
        </svg>
      </motion.div>
    </div>
  );
};
