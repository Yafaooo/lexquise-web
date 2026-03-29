"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image Setup */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed object-cover"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-charcoal/60" /> {/* Dark overlay for text readability */}
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-6 flex flex-col items-center"
        >
          <span className="block h-[1px] w-24 bg-gold mb-8 mx-auto" />
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-cream tracking-wider mb-6 text-shadow">
            A Symphony of <br/> <span className="gold-gradient-text italic">Flavors</span>
          </h1>
          <p className="text-sm md:text-lg text-cream/80 font-light tracking-[0.2em] uppercase max-w-2xl mx-auto leading-relaxed">
            Where culinary art meets uncompromising elegance. <br className="hidden md:block"/> An unforgettable dining experience awaits you in Batam.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-12"
        >
          <a href="#reservations" className="inline-block border border-gold text-gold px-10 py-4 uppercase tracking-widest text-sm hover:bg-gold hover:text-charcoal transition-all duration-500">
            Reserve a Table
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-xs tracking-widest text-gold mb-2 uppercase">Discover</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-[1px] h-12 bg-gold"
        />
      </motion.div>
    </section>
  );
}
