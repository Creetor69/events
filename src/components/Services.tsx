import { motion } from 'motion/react';
import { Flower, Camera, Utensils, Music, Sparkles, MapPin } from 'lucide-react';

const services = [
  { 
    name: 'Decoration', 
    icon: Flower, 
    desc: 'Floral architectures that breathe.', 
    hoverEffect: 'Flowers bloom slowly'
  },
  { 
    name: 'Cinematography', 
    icon: Camera, 
    desc: 'Memories captured in light.', 
    hoverEffect: 'Flash transition'
  },
  { 
    name: 'Catering', 
    icon: Utensils, 
    desc: 'Artisanal culinary dialogues.', 
    hoverEffect: 'Steam animation'
  },
  { 
    name: 'Entertainment', 
    icon: Music, 
    desc: 'Curated auditory landscapes.', 
    hoverEffect: 'Stage lights'
  },
  { 
    name: 'Curation', 
    icon: Sparkles, 
    desc: 'Concierge for every nuance.', 
    hoverEffect: 'Golden glow'
  },
  { 
    name: 'Destination', 
    icon: MapPin, 
    desc: 'Global canvases for your story.', 
    hoverEffect: 'Soft zoom'
  }
];

export const Services = () => {
  return (
    <section className="py-40 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-24">
        <h2 className="text-5xl md:text-7xl font-serif text-deep-maroon mb-6 italic">The Artistry</h2>
        <p className="text-deep-maroon/50 tracking-[0.3em] uppercase text-xs font-bold">Tangible Craft for Intangible Moments</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, i) => (
          <motion.div
            key={service.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -5 }}
            className="p-10 rounded-[40px] bg-white border border-sandalwood/10 shadow-sm relative overflow-hidden group cursor-pointer"
          >
            <div className="relative z-10">
              <service.icon className="text-marigold group-hover:scale-110 transition-transform duration-500 mb-8" size={32} />
              <h3 className="text-3xl font-serif mb-4 text-deep-maroon">{service.name}</h3>
              <p className="text-sm opacity-60 leading-relaxed max-w-[200px]">{service.desc}</p>
            </div>

            {/* Tactile Hover Animation Placeholders */}
            <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
               <span className="text-[10px] uppercase tracking-widest text-marigold font-bold">{service.hoverEffect}</span>
            </div>
            
            {/* Soft Background Fill On Hover */}
            <motion.div 
              className="absolute inset-0 bg-cream -z-0 translate-y-full group-hover:translate-y-0 silk-transition"
            />
            
            {/* Service specific visual hints */}
            {service.name === 'Decoration' && (
               <motion.div 
                 animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
                 transition={{ duration: 5, repeat: Infinity }}
                 className="absolute -bottom-10 -right-10 w-40 h-40 bg-petal-pink rounded-full blur-[40px]"
               />
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export const BehindTheScenes = () => {
  return (
    <section className="py-40 bg-ivory/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <span className="text-marigold uppercase tracking-[0.4em] text-xs font-bold">The Quiet Effort</span>
            <h2 className="text-5xl md:text-7xl font-serif text-deep-maroon">Effort Builds <br /> <span className="italic">Trust.</span></h2>
            <p className="text-deep-maroon/70 max-w-md leading-relaxed text-lg">
              Indian families trust what they see happening overnight. From decorators 
              threading 50,000 jasmine flowers to stage-lighting testing that lasts 12 hours. 
              We show the work, so you can enjoy the magic.
            </p>
            <button className="text-deep-maroon font-serif italic text-xl border-b border-deep-maroon pb-1 hover:text-marigold hover:border-marigold transition-colors">
              Watch The Process
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-4">
                <div className="h-64 rounded-3xl bg-sandalwood/20 animate-pulse overflow-hidden grayscale">
                   <img src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover" />
                </div>
                <div className="h-48 rounded-3xl bg-petal-pink/10 overflow-hidden grayscale">
                   <img src="https://images.unsplash.com/photo-1544006659-f0b21f04cb1d?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover" />
                </div>
             </div>
             <div className="space-y-4 pt-12">
                <div className="h-48 rounded-3xl bg-lavender/20 overflow-hidden grayscale">
                   <img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover" />
                </div>
                <div className="h-64 rounded-3xl bg-haldi/10 overflow-hidden grayscale">
                   <img src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover" />
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};
