"use client";

import { motion } from "framer-motion";

export default function OurStory() {
  return (
    <section id="story" className="py-24 md:py-36 bg-charcoal text-center px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-4xl mx-auto z-10 relative">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, amount: 0.8 }}
           transition={{ duration: 1 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif text-gold tracking-widest uppercase mb-12">The Heritage</h2>
          
          <div className="relative border border-gold/30 p-8 md:p-16">
            <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-gold -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-gold leading-none translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-gold -translate-x-1/2 translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-gold translate-x-1/2 translate-y-1/2"></div>
            
            <p className="font-sans text-cream text-lg leading-loose uppercase tracking-[0.15em] font-light">
              Founded on the belief that dining is an orchestrally arranged experience, L&apos;Exquise has proudly graced Batam with uncompromised elegance. 
              Our chefs harmonize locally-sourced ingredients with avant-garde culinary techniques to paint a masterpiece upon every plate.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
