import { UtensilsCrossed, Heart, Star } from 'lucide-react';

export default function Footer() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#080808] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
                <UtensilsCrossed className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="block font-bold text-white text-lg">Namma Food Park</span>
                <span className="block text-amber-400 text-xs font-medium tracking-widest uppercase">The Family Restaurant</span>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-sm mb-5">
              Chennai's warmest dining destination — serving families with love, spice, and incredible Indo-Chinese fusion since our founding.
            </p>
            <div className="flex items-center gap-2 text-sm">
              <div className="flex">
                {[1, 2, 3, 4, 5].map(i => (
                  <Star key={i} className={`w-4 h-4 ${i <= 4 ? 'text-amber-400 fill-amber-400' : 'text-amber-400 fill-amber-400 opacity-60'}`} />
                ))}
              </div>
              <span className="text-gray-400">4.6 · 1,866 Google Reviews</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-white font-semibold text-sm mb-5 uppercase tracking-wider">Quick Links</h5>
            <ul className="space-y-3">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Our Menu', href: '#menu' },
                { label: 'About Us', href: '#about' },
                { label: 'Reviews', href: '#reviews' },
                { label: 'Contact', href: '#contact' },
              ].map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={e => { e.preventDefault(); scrollTo(link.href); }}
                    className="text-gray-500 hover:text-amber-400 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu Categories */}
          <div>
            <h5 className="text-white font-semibold text-sm mb-5 uppercase tracking-wider">Menu</h5>
            <ul className="space-y-3">
              {[
                'Starters / Indo-Chinese',
                'Biryani & Mains',
                'Desserts',
                'Fresh Juices',
                'Family Combos',
              ].map(item => (
                <li key={item}>
                  <a
                    href="#menu"
                    onClick={e => { e.preventDefault(); scrollTo('#menu'); }}
                    className="text-gray-500 hover:text-amber-400 text-sm transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Closing note */}
        <div className="border-t border-white/5 pt-8 pb-4">
          <p className="text-center text-amber-400/80 text-base font-medium mb-4 italic">
            "Thank you for letting us serve you. We look forward to seeing you again soon!"
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-gray-600 text-xs">
              © {new Date().getFullYear()} Namma Food Park. All rights reserved.
            </p>
            <p className="text-gray-600 text-xs flex items-center gap-1.5">
              Made with <Heart className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> for family moments
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
