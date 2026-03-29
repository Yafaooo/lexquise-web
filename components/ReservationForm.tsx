"use client";

import { motion } from "framer-motion";

export default function ReservationForm() {
  return (
    <section id="reservations" className="py-24 md:py-36 bg-[#181818]">
      <div className="container mx-auto px-6 max-w-4xl relative">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
           className="border border-gold/40 p-10 md:p-20 relative bg-charcoal"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif text-gold tracking-[0.2em] uppercase mb-4 text-shadow">Reservations</h2>
            <p className="tracking-widest uppercase text-cream/70 text-sm">Secure your table for an evening of perfection</p>
          </div>

          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col">
                <label className="text-[10px] tracking-widest uppercase text-gold mb-2">Full Nume</label>
                <input type="text" className="bg-transparent border-b border-gold/30 focus:border-gold outline-none py-2 text-cream font-light transition-colors" placeholder="John Doe" />
              </div>
              <div className="flex flex-col">
                <label className="text-[10px] tracking-widest uppercase text-gold mb-2">Phone</label>
                <input type="tel" className="bg-transparent border-b border-gold/30 focus:border-gold outline-none py-2 text-cream font-light transition-colors" placeholder="+62 812 XXXX XXXX" />
              </div>
              <div className="flex flex-col">
                <label className="text-[10px] tracking-widest uppercase text-gold mb-2">Date</label>
                <input type="date" className="bg-transparent border-b border-gold/30 focus:border-gold outline-none py-2 text-cream font-light transition-colors [&::-webkit-calendar-picker-indicator]:filter-[invert(1)]" />
              </div>
              <div className="flex flex-col">
                <label className="text-[10px] tracking-widest uppercase text-gold mb-2">Guests</label>
                <select className="bg-transparent border-b border-gold/30 focus:border-gold outline-none py-2 text-cream font-light transition-colors appearance-none">
                  <option className="bg-charcoal">2 Guests</option>
                  <option className="bg-charcoal">3 Guests</option>
                  <option className="bg-charcoal">4 Guests</option>
                  <option className="bg-charcoal">5+ Guests (VIP)</option>
                </select>
              </div>
            </div>
            
            <div className="pt-8 text-center">
              <button type="button" className="bg-transparent hover:bg-gold text-gold hover:text-charcoal border border-gold px-12 py-4 uppercase tracking-[0.2em] transition-all duration-300 transform hover:-translate-y-1 w-full md:w-auto">
                Confirm Booking
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
