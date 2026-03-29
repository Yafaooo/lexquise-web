"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const mockMenu = [
  {
    category: "Appetizers",
    items: [
      { name: "Caviar & Blinis", desc: "Imperial Osetra, Crème Fraîche, Chives", price: "$120", image: "/images/caviar.png" },
      { name: "Scallop Carpaccio", desc: "Truffle Vinaigrette, Micro Greens, Sea Salt", price: "$45", image: "/images/scallop.png" }
    ]
  },
  {
    category: "Main Course",
    items: [
      { name: "Wagyu A5 Striploin", desc: "Smoked Pomme Purée, Asparagus, Bordelaise", price: "$195", image: "/images/wagyu.png" },
      { name: "Chilean Sea Bass", desc: "Miso Glaze, Bok Choy, Yuzu Beurre Blanc", price: "$85", image: "/images/seabass.png" }
    ]
  },
  {
    category: "Desserts",
    items: [
      { name: "Gold Leaf Opera Cake", desc: "Dark Chocolate, Espresso, 24k Gold", price: "$35", image: "/images/cake.png" }
    ]
  }
];

export default function DigitalMenu() {
  return (
    <section id="menu" className="py-24 bg-charcoal text-cream relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-serif text-center text-gold tracking-widest uppercase mb-20 text-shadow">
          Gastronomic Canvas
        </h2>

        <div className="space-y-24">
          {mockMenu.map((section, idx) => (
            <div key={idx} className="mb-16">
              <h3 className="text-2xl font-serif text-gold/80 uppercase tracking-[0.3em] mb-12 text-center">
                &mdash; {section.category} &mdash;
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
                {section.items.map((item, id) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8 }}
                    key={id} 
                    className="group"
                  >
                    <div className="relative h-[300px] md:h-[400px] w-full mb-6 overflow-hidden border border-gold/20">
                      <Image 
                        src={item.image} 
                        alt={item.name} 
                        fill
                        className="object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                      />
                    </div>
                    <div className="flex justify-between items-end border-b border-gold/30 pb-4 mb-3">
                      <h4 className="font-serif text-xl md:text-2xl tracking-wide uppercase text-cream">{item.name}</h4>
                      <span className="font-serif text-xl tracking-widest text-gold">{item.price}</span>
                    </div>
                    <p className="font-sans text-sm tracking-widest uppercase text-cream/60">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
