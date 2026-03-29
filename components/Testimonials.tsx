"use client";

import { motion } from "framer-motion";

const quotes = [
  { text: "L'Exquise doesn't just serve food; they curate memories. A majestic experience in Batam.", author: "Eleanor V." },
  { text: "Impeccable from the first greeting to the final sip of espresso. The standard of true luxury.", author: "Julian S." },
  { text: "A genuine masterpiece. The Wagyu preparation transcends culinary norms.", author: "Alexander M." }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-charcoal relative overflow-hidden">
      <div className="container mx-auto px-6 text-center max-w-5xl">
        <h2 className="text-3xl font-serif text-gold tracking-widest uppercase mb-20 text-shadow">Société</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {quotes.map((quote, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.8 }}
              key={idx} 
              className="px-6 flex flex-col items-center"
            >
              <span className="text-5xl text-gold/30 font-serif leading-none mb-4">&ldquo;</span>
              <p className="font-light tracking-wide text-sm leading-loose uppercase text-cream/80 mb-8 italic">
                {quote.text}
              </p>
              <div className="mt-auto items-center flex flex-col">
                <div className="w-8 h-[1px] bg-gold mb-4"></div>
                <span className="text-xs tracking-[0.2em] font-serif text-gold uppercase">{quote.author}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
