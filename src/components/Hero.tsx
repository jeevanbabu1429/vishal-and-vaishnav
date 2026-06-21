import { Star, Truck, UtensilsCrossed, MapPin, ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d0d0d]/80 via-[#0d0d0d]/60 to-[#0d0d0d]/90" />

      {/* Decorative warm glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-amber-900/20 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-32 pt-40">
        {/* Rating badge */}
        <div className="inline-flex items-center gap-2 bg-amber-500/15 border border-amber-500/30 rounded-full px-5 py-2 mb-8 backdrop-blur-sm">
          <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
          <span className="text-amber-300 text-sm font-medium">Chennai's Favorite Family Restaurant</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 tracking-tight">
          Delicious Moments,{' '}
          <span className="text-amber-400 relative">
            Shared with Family
            <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 8" fill="none">
              <path d="M2 6 Q150 2 298 6" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </span>
        </h1>

        {/* Sub-headline */}
        <p className="text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Experience Chennai's favorite Chinese &amp; Indian fusion comfort food in a warm, photogenic atmosphere.
        </p>

        {/* Badges */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <span className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-white text-sm font-medium">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            4.6 · 1,800+ Reviews
          </span>
          <span className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-white text-sm font-medium">
            <UtensilsCrossed className="w-4 h-4 text-amber-400" />
            Dine-in &amp; Drive-through
          </span>
          <span className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-white text-sm font-medium">
            <Truck className="w-4 h-4 text-amber-400" />
            No-contact Delivery
          </span>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollTo('#menu')}
            className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-white font-semibold px-8 py-4 rounded-xl text-base transition-all duration-200 shadow-xl shadow-amber-500/25 hover:shadow-amber-400/40 hover:-translate-y-0.5 active:scale-95"
          >
            Explore Menu
          </button>
          <a
            href="https://maps.google.com/?q=200+Feet+Radial+Rd,+S.+Kolathur,+Zamin+Pallavaram,+Chennai"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-8 py-4 rounded-xl text-base transition-all duration-200 backdrop-blur-sm hover:-translate-y-0.5 active:scale-95"
          >
            <MapPin className="w-5 h-5 text-amber-400" />
            Get Directions
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollTo('#menu')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-amber-400 transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
}
