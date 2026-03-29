import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-cream border-t border-gold/10 pt-20 pb-10">
      <div className="container mx-auto px-6 max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 mb-16 text-center md:text-left">
        
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start">
          <Link href="/" className="text-2xl font-serif text-gold tracking-widest uppercase font-bold mb-6 block">
            L&apos;Exquise
          </Link>
          <p className="font-sans text-sm tracking-wide text-cream/60 leading-relaxed uppercase">
            A symphony of flavors. <br/>
            Redefining fine dining in Batam <br/> with unrivaled elegance.
          </p>
        </div>

        {/* Location & Times */}
        <div className="flex flex-col items-center md:items-start">
          <h4 className="font-serif text-gold tracking-[0.2em] uppercase mb-6">Contact & Hours</h4>
          <ul className="space-y-4 text-sm tracking-wide text-cream/60 uppercase">
            <li className="flex items-start md:items-center justify-center md:justify-start gap-3">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold mt-1 md:mt-0 flex-shrink-0"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              <span>Nagoya Hill Superblock, Batam, Indonesia</span>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-3">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              <span>+62 811 777 999</span>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-3">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              <span>reservations@lexquise.co.id</span>
            </li>
            <li className="pt-4 text-cream/40 text-xs">
              Open Daily: 18:00 &mdash; 23:00 (Dinner Only)
            </li>
          </ul>
        </div>

        {/* Social & Links */}
        <div className="flex flex-col items-center md:items-start">
          <h4 className="font-serif text-gold tracking-[0.2em] uppercase mb-6">Stay Connected</h4>
          <div className="flex gap-6 mb-8">
            <a href="#" className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center text-gold hover:bg-gold hover:text-charcoal transition-colors duration-300">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
          </div>
          <div className="flex gap-4 text-xs tracking-widest text-cream/40 uppercase">
            <Link href="#" className="hover:text-gold transition-colors">Privacy</Link>
            <span>|</span>
            <Link href="#" className="hover:text-gold transition-colors">Terms</Link>
          </div>
        </div>

      </div>

      <div className="text-center border-t border-gold/10 pt-8 mt-8 text-xs tracking-[0.2em] uppercase text-cream/30">
        &copy; {new Date().getFullYear()} L&apos;Exquise Fine Dining. All Rights Reserved.
      </div>
    </footer>
  );
}
