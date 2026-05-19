import { motion } from 'motion/react';
import { EventType, THEMES } from '../types';
import { Sparkles, Bell, PartyPopper, Palette, Briefcase } from 'lucide-react';

interface EventSelectorProps {
  onSelect: (type: EventType) => void;
}

const icons = {
  wedding: Bell,
  birthday: PartyPopper,
  haldi: Sparkles,
  mehendi: Palette,
  corporate: Briefcase,
};

export const EventSelector = ({ onSelect }: EventSelectorProps) => {
  const eventTypes: EventType[] = ['wedding', 'birthday', 'haldi', 'mehendi', 'corporate'];

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {eventTypes.map((type, index) => {
          if (!type) return null;
          const theme = THEMES[type];
          const Icon = icons[type];
          
          return (
            <motion.div
              key={type}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              whileHover={{ y: -10 }}
              onClick={() => onSelect(type)}
              className="relative group cursor-pointer w-full"
            >
              <div 
                className="h-[400px] md:h-[460px] rounded-t-[80px] md:rounded-t-[100px] rounded-b-3xl overflow-hidden relative shadow-sm hover:shadow-xl transition-all duration-700 border border-sandalwood/20 backdrop-blur-sm"
                style={{ backgroundColor: `${theme.colors.bg}` }}
              >
                <div className="absolute inset-0 p-6 md:p-10 flex flex-col items-center text-center justify-center z-10">
                  <div 
                    className="w-12 h-12 mb-6 flex items-center justify-center transition-transform duration-700 group-hover:scale-110"
                    style={{ color: theme.colors.accent }}
                  >
                    <Icon size={32} strokeWidth={1} />
                  </div>
                  
                  <span 
                    className="text-[9px] uppercase tracking-[0.4em] mb-3 font-sans font-medium"
                    style={{ color: theme.colors.accent }}
                  >
                    {type === 'haldi' ? 'The Sunlit Joy' : 
                     type === 'wedding' ? 'The Sacred Vow' : 
                     type === 'mehendi' ? 'The Blooming Ritual' : 'The Celebration'}
                  </span>
                  
                  <h3 className="text-3xl font-serif italic mb-6 text-deep-maroon">{theme.name}</h3>
                  
                  <p className="text-[11px] font-sans leading-relaxed text-muted-brown opacity-80 max-w-[200px]">
                    {theme.tagline}
                  </p>

                  <motion.div
                    className="w-12 h-12 rounded-full border border-sandalwood/30 mt-10 flex items-center justify-center group-hover:bg-ivory silk-transition"
                  >
                    <span className="text-[8px] uppercase tracking-widest text-deep-maroon">Explore</span>
                  </motion.div>
                </div>

                {/* Subtle Image Background hover */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.05 }}
                  className="absolute inset-0 bg-cover bg-center -z-0"
                  style={{ backgroundImage: `url('https://images.unsplash.com/photo-1544006659-f0b21f04cb1d?q=80&w=800&auto=format&fit=crop')` }}
                />
              </div>
              
              {/* Floating detail beneath */}
              <div className="mt-6 flex items-center gap-4 px-2">
                <span className="h-[1px] flex-grow bg-sandalwood/30"></span>
                <span className="text-[9px] uppercase tracking-[0.6em] text-deep-maroon/40 whitespace-nowrap">View Story</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
