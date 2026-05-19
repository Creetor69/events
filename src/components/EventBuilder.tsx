import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Sparkles, MapPin, Users, Palette, Calendar } from 'lucide-react';

export const EventBuilder = () => {
  const [step, setStep] = useState(1);
  const [config, setConfig] = useState({
    type: 'South Indian Traditional',
    guestCount: '300-500',
    theme: 'Temple Heritage',
    colors: 'Gold & Cream'
  });

  const getPreviewImage = () => {
    if (config.type.includes('South Indian')) return "https://images.unsplash.com/photo-1595928607828-6fd918349bb8?q=80&w=800&auto=format&fit=crop";
    if (config.type.includes('Modern')) return "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=800&auto=format&fit=crop";
    return "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop";
  };

  return (
    <section className="py-40 max-w-7xl mx-auto px-6">
      <div className="bg-white rounded-[60px] border border-sandalwood/20 overflow-hidden shadow-2xl flex flex-col lg:flex-row">
        
        {/* Step Forms */}
        <div className="lg:w-1/2 p-12 md:p-20 flex flex-col justify-between">
           <div>
              <span className="text-marigold font-bold tracking-[0.4em] text-[10px] mb-6 block uppercase">Event Architect</span>
              <h2 className="text-4xl md:text-5xl font-serif text-deep-maroon mb-12">Narrate Your Dream.</h2>
              
              <div className="space-y-12">
                 <div className="space-y-4">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40">I am planning a</label>
                    <div className="flex flex-wrap gap-3">
                       {['South Indian Traditional', 'Modern Palace', 'Floral Garden'].map(t => (
                          <button 
                            key={t}
                            onClick={() => setConfig({...config, type: t})}
                            className={`px-6 py-3 rounded-full border silk-transition text-xs tracking-widest ${config.type === t ? 'bg-deep-maroon text-ivory border-deep-maroon' : 'border-sandalwood/30 text-deep-maroon/60'}`}
                          >
                             {t}
                          </button>
                       ))}
                    </div>
                 </div>

                 <div className="space-y-4">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40">For about</label>
                    <div className="flex flex-wrap gap-3">
                       {['100-300', '300-500', '500-1000+'].map(g => (
                          <button 
                            key={g}
                            onClick={() => setConfig({...config, guestCount: g})}
                            className={`px-6 py-3 rounded-full border silk-transition text-xs tracking-widest ${config.guestCount === g ? 'bg-deep-maroon text-ivory border-deep-maroon' : 'border-sandalwood/30 text-deep-maroon/60'}`}
                          >
                             {g} Guests
                          </button>
                       ))}
                    </div>
                 </div>

                  <div className="space-y-4">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40">With a palette of</label>
                    <div className="flex flex-wrap gap-4">
                       {[
                         { name: 'Gold & Cream', primary: '#E2B49A', secondary: '#FEFAF6' },
                         { name: 'Rose & Ivory', primary: '#FFB7C5', secondary: '#FEFAF6' },
                         { name: 'Zesty Turmeric', primary: '#F7D08A', secondary: '#FEF9E7' },
                         { name: 'Jasmine Mist', primary: '#A1BBA1', secondary: '#F1F8F1' }
                       ].map(c => (
                          <button 
                            key={c.name}
                            onClick={() => setConfig({...config, colors: c.name})}
                            className={`group relative flex flex-col items-center gap-2 silk-transition`}
                          >
                             <div 
                               className={`w-12 h-12 rounded-full border-2 p-1 silk-transition ${config.colors === c.name ? 'border-deep-maroon scale-110' : 'border-transparent opacity-60 hover:opacity-100'}`}
                             >
                                <div className="w-full h-full rounded-full flex overflow-hidden">
                                   <div className="w-1/2 h-full" style={{ backgroundColor: c.primary }}></div>
                                   <div className="w-1/2 h-full" style={{ backgroundColor: c.secondary }}></div>
                                </div>
                             </div>
                             <span className={`text-[10px] tracking-widest uppercase transition-opacity ${config.colors === c.name ? 'opacity-100 font-bold' : 'opacity-0 group-hover:opacity-40'}`}>
                                {c.name.split(' ')[0]}
                             </span>
                          </button>
                       ))}
                    </div>
                 </div>
              </div>
           </div>

           <div className="mt-20 pt-10 border-t border-sandalwood/20 flex items-center justify-between">
              <div className="font-serif italic text-xl">Creating your memory...</div>
              <button className="w-16 h-16 rounded-full bg-marigold text-ivory flex items-center justify-center shadow-lg hover:scale-110 silk-transition">
                 <Sparkles size={24} />
              </button>
           </div>
        </div>

        {/* Live Preview Screen */}
        <div className="lg:w-1/2 min-h-[500px] bg-cream relative overflow-hidden group">
           <AnimatePresence mode="wait">
             <motion.div
               key={config.type + config.colors}
               initial={{ opacity: 0, scale: 1.1 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 1.05 }}
               transition={{ duration: 1.2 }}
               className="absolute inset-0"
             >
                <img src={getPreviewImage()} className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all duration-[2s]" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-10 text-ivory bg-deep-maroon/20">
                   <motion.div
                     initial={{ y: 20, opacity: 0 }}
                     animate={{ y: 0, opacity: 1 }}
                     transition={{ delay: 0.5 }}
                   >
                     <p className="text-[10px] tracking-[0.6em] uppercase mb-4 font-bold opacity-80">Mood Preview</p>
                     <h3 className="text-4xl md:text-5xl font-serif mb-6">{config.type}</h3>
                     <div className="w-20 h-[1px] bg-marigold mx-auto mb-6"></div>
                     <p className="font-serif italic text-lg opacity-90">"{config.colors} accents with {config.theme} soul."</p>
                   </motion.div>
                </div>
             </motion.div>
           </AnimatePresence>

           {/* Animated Motifs based on selection */}
           <div className="absolute bottom-10 right-10 flex gap-4 pointer-events-none">
              {config.type.includes('South Indian') && (
                 <motion.div 
                   animate={{ rotate: 360 }}
                   transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                   className="text-ivory/30"
                 >
                    <svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                       <circle cx="12" cy="12" r="10" strokeWidth="0.5" />
                       <path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" strokeWidth="0.5" />
                    </svg>
                 </motion.div>
              )}
           </div>
        </div>
      </div>
    </section>
  );
};
