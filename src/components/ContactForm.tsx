import { motion } from 'motion/react';
import { Send } from 'lucide-react';

export const ContactForm = () => {
  return (
    <section className="py-40 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-marigold font-bold tracking-[0.4em] text-[10px] mb-6 block uppercase">Ceremonial Inquiry</span>
          <h2 className="text-5xl md:text-7xl font-serif text-deep-maroon italic">When Does The Memory Begin?</h2>
        </div>

        <form className="space-y-12">
          <div className="grid md:grid-cols-2 gap-12">
             <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40">What Are We Celebrating?</label>
                <input 
                  type="text" 
                  placeholder="Wedding / Birthday / Gala" 
                  className="w-full bg-transparent border-b border-sandalwood/30 py-4 focus:border-marigold outline-none font-serif text-xl italic silk-transition"
                />
             </div>
             <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40">How Should People Feel?</label>
                <input 
                  type="text" 
                  placeholder="Enchanted / Joyful / Inspired" 
                  className="w-full bg-transparent border-b border-sandalwood/30 py-4 focus:border-marigold outline-none font-serif text-xl italic silk-transition"
                />
             </div>
          </div>

          <div className="space-y-4">
             <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40">The Dream Budget</label>
             <div className="flex gap-4 flex-wrap">
                {['Luxury', 'Ultra Luxury', 'Experimental'].map(b => (
                   <label key={b} className="flex items-center gap-2 cursor-pointer group">
                      <input type="radio" name="budget" className="hidden peer" />
                      <div className="w-4 h-4 rounded-full border border-sandalwood peer-checked:bg-marigold peer-checked:border-marigold silk-transition"></div>
                      <span className="text-sm font-serif italic group-hover:text-marigold transition-colors">{b}</span>
                   </label>
                ))}
             </div>
          </div>

          <div className="pt-10 flex justify-center">
             <button className="flex items-center gap-4 px-12 py-5 rounded-full bg-deep-maroon text-ivory hover:bg-marigold transition-colors group">
                <span className="font-serif italic text-xl">Send Your Invitation</span>
                <Send size={18} className="group-hover:translate-x-2 silk-transition" />
             </button>
          </div>
        </form>
      </div>
    </section>
  );
};
