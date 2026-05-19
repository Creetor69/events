/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { OpeningExperience } from './components/OpeningExperience';
import { Hero } from './components/Hero';
import { EventSelector } from './components/EventSelector';
import { EventDetail } from './components/EventDetail';
import { EventType, THEMES } from './types';
import { Petals } from './components/Petals';
import { Confetti } from './components/Confetti';
import { Services, BehindTheScenes } from './components/Services';
import { EventBuilder } from './components/EventBuilder';
import { ContactForm } from './components/ContactForm';

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<EventType>(null);
  const [mood, setMood] = useState<EventType>(null);

  const handleEnter = () => {
    setHasEntered(true);
  };

  const handleEventSelect = (type: EventType) => {
    setSelectedEvent(type);
    setMood(type);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
     setSelectedEvent(null);
     setMood(null);
     window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Detect which section is in view to update scroll mood
  useEffect(() => {
    if (selectedEvent) return; // Don't override if an event is explicitly selected

    const sections = {
      'hero': 'wedding',
      'curated-celebrations': 'corporate',
      'selector': 'haldi',
      'services': 'mehendi',
      'builder': 'birthday',
      'bts': 'haldi',
      'contact': 'wedding'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id as keyof typeof sections;
          if (sections[sectionId]) {
            setMood(sections[sectionId] as EventType);
          }
        }
      });
    }, { threshold: 0.3 });

    Object.keys(sections).forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [selectedEvent, hasEntered]);

  // Sync global CSS variables with current mood
  useEffect(() => {
    const root = document.documentElement;
    const activeMood = selectedEvent || mood;
    
    // Determine transition speed based on mood
    const transitionTime = activeMood === 'birthday' ? '0.5s' : '1.5s';
    root.style.setProperty('--silk-speed', transitionTime);

    if (activeMood && THEMES[activeMood]) {
      const theme = THEMES[activeMood];
      root.style.setProperty('--color-ivory', theme.colors.bg);
      root.style.setProperty('--color-deep-maroon', theme.colors.foreground);
      root.style.setProperty('--color-marigold', theme.colors.primary);
      root.style.setProperty('--color-sandalwood', theme.colors.secondary);
      root.style.setProperty('--color-accent-gold', theme.colors.accent);
    } else {
      root.style.setProperty('--color-ivory', '#FEFAF6');
      root.style.setProperty('--color-deep-maroon', '#4A3728');
      root.style.setProperty('--color-marigold', '#E2B49A');
      root.style.setProperty('--color-sandalwood', '#E2B49A');
      root.style.setProperty('--color-accent-gold', '#D4AF37');
    }
  }, [selectedEvent, mood]);

  return (
    <div className="relative min-h-screen silk-transition">
      <AnimatePresence mode="wait">
        {!hasEntered ? (
          <OpeningExperience key="opening" onEnter={handleEnter} />
        ) : (
          <motion.main
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="relative"
          >
            {mood === 'birthday' && <Confetti />}
            {mood !== 'birthday' && <Petals />}
            
            <AnimatePresence mode="wait">
              {!selectedEvent ? (
                <motion.div
                  key="main-content"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.8 }}
                >
                  <div id="hero">
                    <Hero />
                  </div>
                  
                  <div id="curated-celebrations" className="px-6 max-w-7xl mx-auto py-20 text-center">
                    <h2 className="text-4xl md:text-6xl font-serif text-deep-maroon mb-20 italic">Curated Celebrations</h2>
                  </div>
                  
                  <div id="selector">
                    <EventSelector onSelect={handleEventSelect} />
                  </div>
                  
                  <div id="services">
                    <Services />
                  </div>
                  
                  <div id="builder">
                    <EventBuilder />
                  </div>
                  
                  <div id="bts">
                    <BehindTheScenes />
                  </div>

                  <div id="contact">
                    <ContactForm />
                  </div>
                  
                  {/* Floating Footer Quote */}
                  <footer className="py-20 px-12 border-t border-sandalwood/20 flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="flex items-center gap-4">
                      <div className="w-2 h-2 rounded-full bg-sandalwood animate-pulse"></div>
                      <span className="font-sans text-[9px] uppercase tracking-[0.3em] text-muted-brown">Handcrafted in Udaipur</span>
                    </div>

                    <p className="font-serif italic text-2xl text-deep-maroon max-w-lg text-center">
                      “Every Celebration Has A Heartbeat.”
                    </p>

                    <div className="flex gap-8">
                      <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-muted-brown border-b border-sandalwood pb-1 cursor-pointer hover:text-accent-gold hover:border-accent-gold transition-colors">View Portfolio</span>
                    </div>
                  </footer>
                </motion.div>
              ) : (
                <EventDetail 
                  key={`detail-${selectedEvent}`}
                  type={selectedEvent} 
                  onBack={handleBackToHome} 
                />
              )}
            </AnimatePresence>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
