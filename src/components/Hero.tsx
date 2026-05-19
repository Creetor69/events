import { motion } from 'motion/react';

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-20 px-6 overflow-hidden">
      {/* Decorative Traditional Motifs */}
      <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full border border-sandalwood opacity-10 pointer-events-none flex items-center justify-center">
        <div className="w-64 h-64 rounded-full border border-sandalwood flex items-center justify-center">
          <div className="w-48 h-48 rounded-full border border-sandalwood"></div>
        </div>
      </div>
      
      <div className="absolute top-1/2 -right-40 w-80 h-80 rounded-full border border-sandalwood opacity-5 pointer-events-none flex items-center justify-center">
        <div className="w-64 h-64 rounded-full border border-sandalwood"></div>
      </div>

      <div className="text-center max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-8 flex items-center justify-center gap-4"
        >
          <span className="w-12 h-[1px] bg-marigold"></span>
          <span className="font-sans text-[10px] uppercase tracking-[0.4em] text-marigold font-medium">Event Curators & Visionaries</span>
          <span className="w-12 h-[1px] bg-marigold"></span>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          className="text-6xl md:text-8xl text-deep-maroon font-serif leading-tight mb-10"
        >
          Every Celebration <br/> Has A <span className="text-marigold italic">Heartbeat.</span>
        </motion.h1>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="flex flex-col items-center gap-6"
        >
          <p className="text-muted-brown text-sm md:text-base max-w-lg mx-auto leading-relaxed tracking-wide font-sans">
            From the soft hum of jasmine strings to the golden horizon of marigolds, 
            we architect experiences that resonate with the soul.
          </p>
          
          <div className="w-[1px] h-20 bg-gradient-to-b from-marigold to-transparent mt-10 opacity-30"></div>
        </motion.div>
      </div>

      {/* Background Text Hint */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[120px] md:text-[200px] font-serif font-black opacity-[0.02] whitespace-nowrap pointer-events-none uppercase">
        Festive Chaos & Warmth
      </div>
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] bg-marigold/20 rounded-full blur-[120px] -z-10" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.15, 0.1]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute -bottom-1/4 -left-1/4 w-[800px] h-[800px] bg-sandalwood/20 rounded-full blur-[150px] -z-10" 
      />
    </section>
  );
};
