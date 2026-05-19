import { motion, AnimatePresence } from 'motion/react';
import { EventType, THEMES } from '../types';
import { ArrowLeft, Play, Sparkles, Utensils, Music, Users, Camera, Palette } from 'lucide-react';
import { useState } from 'react';

interface EventDetailProps {
  type: EventType;
  onBack: () => void;
  key?: string;
}

export const EventDetail = ({ type, onBack }: EventDetailProps) => {
  if (!type) return null;
  const theme = THEMES[type];

  const renderSpecificContent = () => {
    switch (type) {
      case 'wedding':
        return <WeddingExperience />;
      case 'birthday':
        return <BirthdayExperience />;
      case 'haldi':
        return <HaldiExperience />;
      case 'mehendi':
        return <MehendiExperience />;
      case 'corporate':
        return <CorporateExperience />;
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pb-20 relative overflow-hidden transition-colors duration-1000"
    >
      {/* Dynamic Background Overlays */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-0 right-0 w-[800px] h-[800px] blur-[150px] opacity-10"
          style={{ backgroundColor: 'var(--color-marigold)' }}
        />
        <motion.div 
          animate={{ scale: [1.2, 1, 1.2], rotate: [10, 0, 10] }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-0 left-0 w-[600px] h-[600px] blur-[120px] opacity-10"
          style={{ backgroundColor: 'var(--color-sandalwood)' }}
        />
      </div>

      <nav className="fixed top-0 left-0 right-0 z-50 p-8 flex justify-between items-center mix-blend-multiply">
        <motion.button
          whileHover={{ x: -10 }}
          onClick={onBack}
          className="flex items-center gap-3 text-deep-maroon font-serif italic text-lg"
        >
          <ArrowLeft size={20} />
          <span>Home</span>
        </motion.button>
        <span className="text-[10px] tracking-[0.5em] uppercase opacity-40 font-bold">Utsav Luxury • {theme.name}</span>
      </nav>

      <section className="pt-40 px-6 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-center mb-32"
        >
          <span className="text-marigold uppercase tracking-[0.6em] text-[10px] mb-6 block font-bold">A Digital Invitation</span>
          <h1 className="text-6xl md:text-9xl font-serif text-deep-maroon leading-none mb-8">
            The {theme.name} <br />
            <span className="italic opacity-60">Experience</span>
          </h1>
          <p className="text-deep-maroon/60 font-serif italic text-2xl max-w-2xl mx-auto">
            {theme.tagline}
          </p>
        </motion.div>

        {renderSpecificContent()}
      </section>

      {/* Final CTA */}
      <section className="py-40 text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-4xl md:text-6xl font-serif text-deep-maroon mb-10">
            Let’s Create A {theme.name} People Will Talk About For Years.
          </h2>
          <button className="px-12 py-5 rounded-full border border-deep-maroon/20 hover:bg-deep-maroon hover:text-ivory silk-transition text-lg font-serif italic relative overflow-hidden group">
            <span className="relative z-10">Begin The Conversation</span>
            <motion.div 
              className="absolute inset-0 bg-marigold -translate-y-full group-hover:translate-y-0 silk-transition -z-0"
            />
          </button>
        </motion.div>
      </section>
    </motion.div>
  );
};

const WeddingExperience = () => {
  return (
    <div className="space-y-40">
      {/* Featured Mandap Section */}
      <section className="relative h-[40vh] md:h-[60vh] rounded-[40px] overflow-hidden grayscale aspect-[4/5] md:aspect-video group">
        <img 
          src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop" 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[3s]" 
          id="wedding-mandap-img"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-red-900/80 to-transparent flex flex-col justify-end p-6 md:p-12 text-ivory">
          <h3 className="text-3xl md:text-5xl font-serif italic mb-4">The Sacred Scarlet</h3>
          <p className="max-w-md font-sans text-[10px] md:text-sm tracking-widest uppercase opacity-80">Where two paths become a shared legacy in gold.</p>
        </div>
        
        {/* Animated Jasmine Strings placeholder */}
        <div className="absolute top-0 right-10 flex gap-4 pointer-events-none">
          {[1,2,3,4,5].map(i => (
             <motion.div 
               key={i}
               animate={{ y: [0, 10, 0], rotate: [-1, 1, -1] }}
               transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
               className="w-[1px] h-[300px] bg-white/30 relative"
             >
               <div className="absolute top-10 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white/60 blur-[1px]"></div>
               <div className="absolute top-20 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white/60 blur-[1px]"></div>
               <div className="absolute top-40 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white/60 blur-[1px]"></div>
             </motion.div>
          ))}
        </div>
      </section>

      {/* Grid Features */}
      <div className="grid md:grid-cols-2 gap-20">
        <div className="space-y-6">
          <Utensils className="text-marigold" size={32} />
          <h3 className="text-4xl font-serif">A Culinary Voyage</h3>
          <p className="text-deep-maroon/70 leading-relaxed font-sans text-sm tracking-wide">
            From the warmth of a live banana leaf meal to the decadent theatre of artisanal 
            desserts, our catering is an exploration of memory and taste.
          </p>
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="h-64 rounded-2xl bg-sandalwood/20 flex items-center justify-center border border-sandalwood/10 backdrop-blur-sm relative group overflow-hidden"
          >
             <span className="text-xs tracking-[0.5em] uppercase opacity-40 group-hover:opacity-100 transition-opacity">Floating Delicacies</span>
             <motion.div 
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute top-1/4 left-1/4 w-12 h-12 bg-white/30 rounded-full blur-xl"
             />
          </motion.div>
        </div>
        
        <div className="space-y-6">
          <Music className="text-marigold" size={32} />
          <h3 className="text-4xl font-serif">Rhythm & Soul</h3>
          <p className="text-deep-maroon/70 leading-relaxed font-sans text-sm tracking-wide">
            Curated soundscapes that travel from morning mantras to the euphoric energy of 
            the dance floor. Our entertainment is heartbeat-driven.
          </p>
          <div className="h-64 rounded-2xl bg-petal-pink/10 flex items-center justify-center border border-petal-pink/10 backdrop-blur-sm grayscale group hover:grayscale-0 transition-all duration-700">
             <div className="w-16 h-16 rounded-full bg-ivory flex items-center justify-center text-marigold shadow-xl cursor-pointer">
                <Play fill="currentColor" size={24} className="translate-x-0.5" />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const BirthdayExperience = () => {
  const [balloons, setBalloons] = useState(() => Array.from({length: 8}).map((_, i) => ({id: i, popped: false})));
  
  const popBalloon = (id: number) => {
    setBalloons(prev => prev.map(b => b.id === id ? {...b, popped: true} : b));
  };

  return (
    <div className="space-y-32">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {['Neon Night', 'Electric Blue', 'Hot Pink Gala'].map((age) => (
          <motion.div
            key={age}
            whileHover={{ y: -10, scale: 1.05 }}
            className="p-10 rounded-[32px] bg-white shadow-xl border border-blue-100 text-center group transition-all duration-300 hover:bg-cyan-50"
          >
            <h4 className="text-3xl font-serif mb-4">{age}</h4>
            <p className="text-xs uppercase tracking-widest opacity-40 mb-8">Vibrant Aesthetic</p>
            <div className="w-full h-40 bg-blue-500/5 rounded-2xl mb-8 flex items-center justify-center relative overflow-hidden">
               <motion.div 
                 animate={{ scale: [1, 1.5, 1], rotate: [0, 360] }}
                 transition={{ duration: 3, repeat: Infinity }}
                 className="w-20 h-20 rounded-full bg-cyan-400/20 blur-xl"
               ></motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center">
        <h3 className="font-serif italic text-3xl mb-12 text-blue-900">Exhilarating Pop</h3>
        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
          {balloons.map((b) => (
            <AnimatePresence key={b.id}>
              {!b.popped && (
                <motion.div
                  exit={{ scale: 3, opacity: 0, rotate: 180 }}
                  onClick={() => popBalloon(b.id)}
                  whileHover={{ scale: 1.2 }}
                  className={`w-12 h-16 md:w-16 md:h-20 rounded-t-full rounded-b-lg cursor-pointer shadow-lg animate-bounce`}
                  style={{ 
                    backgroundColor: ['#FF00FF', '#00FFFF', '#FFD700', '#ADFF2F'][b.id % 4],
                    animationDuration: `${0.5 + Math.random()}s`
                  }}
                />
              )}
            </AnimatePresence>
          ))}
        </div>
      </div>
    </div>
  );
};

const HaldiExperience = () => {
  return (
    <div className="space-y-20 relative">
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="grid md:grid-cols-2 gap-10"
      >
        <div className="aspect-square bg-haldi/20 rounded-[80px] flex items-center justify-center p-20 relative overflow-hidden">
           <img 
              src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800&auto=format&fit=crop" 
              className="w-full h-full object-cover rounded-[40px] shadow-2xl relative z-10" 
           />
           {/* Floating Marigolds */}
           <motion.div 
              animate={{ y: [0, -20, 0], rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity }}
              className="absolute top-10 left-10 w-12 h-12 bg-marigold rounded-full"
           />
        </div>
        <div className="flex flex-col justify-center space-y-8">
           <h3 className="text-6xl font-serif text-deep-maroon">Joyful <br/> <span className="italic">Chaos.</span></h3>
           <p className="text-deep-maroon/70 text-lg leading-relaxed">
             Haldi functions are messy, loud, and alive. Our design reflects that sunlit 
             energy via warm marigold gradients, turmeric textures, and water ripple 
             animations that respond to your touch.
           </p>
           <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-haldi"></div>
              <div className="w-12 h-12 rounded-full bg-marigold"></div>
              <div className="w-12 h-12 rounded-full bg-ivory border border-sandalwood"></div>
           </div>
        </div>
      </motion.div>
    </div>
  );
};

const MehendiExperience = () => {
  return (
    <div className="space-y-20">
      <div className="text-center">
        <Palette className="mx-auto text-pista mb-6" size={40} />
        <h3 className="text-5xl font-serif mb-10 text-deep-maroon">Patterns of Grace</h3>
      </div>
      <div className="relative h-[400px] border border-pista/20 rounded-[40px] flex items-center justify-center overflow-hidden bg-ivory">
        {/* SVG Drawing Animation Placeholder */}
        <svg width="400" height="400" viewBox="0 0 100 100" className="text-pista opacity-20">
          <motion.path
            d="M50 50 Q75 25 100 50 T50 50 T0 50 T50 50"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
        <span className="absolute text-pista font-serif italic text-xl">The Art of Storytelling through Stains</span>
      </div>
    </div>
  );
};

const CorporateExperience = () => {
  return (
     <div className="grid md:grid-cols-2 gap-10">
        <div className="p-12 bg-white rounded-[40px] border border-sandalwood/10 shadow-sm space-y-6">
           <Users className="text-deep-maroon" />
           <h3 className="text-3xl font-serif">Immersive Connection</h3>
           <p className="text-sm tracking-wide opacity-70">Elevating brand narratives through sensory experiences.</p>
        </div>
        <div className="p-12 bg-ivory rounded-[40px] border border-sandalwood/10 shadow-sm space-y-6">
           <Camera className="text-deep-maroon" />
           <h3 className="text-3xl font-serif">Digital Reach</h3>
           <p className="text-sm tracking-wide opacity-70">Cinematic capture and live-streaming of premium conferences.</p>
        </div>
     </div>
  );
};
