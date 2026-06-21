import { Users, Zap, Camera, MapPin, CheckCircle } from 'lucide-react';

const features = [
  {
    icon: Users,
    title: 'Family-Centric Experience',
    description:
      'Perfect for groups of 4–5 with our famous value "Family Combos". Every corner of our restaurant is designed for shared moments and lasting memories.',
    highlights: ['Family Combo Packages', 'Group-friendly seating', 'Kid-friendly menu options'],
  },
  {
    icon: Zap,
    title: 'Budget-Friendly & Premium Taste',
    description:
      'High-quality, hot, and spicy food that doesn\'t break the bank. We believe great food should be accessible to every family — without compromise.',
    highlights: ['Starters from ₹200', 'Premium ingredients', 'Generous portions'],
  },
  {
    icon: Camera,
    title: 'Photogenic & Instagrammable',
    description:
      'A clean, neat, and highly Instagrammable interior. Every dish is plated with care, and every corner of the restaurant is camera-ready.',
    highlights: ['Aesthetic interiors', 'Beautiful plating', 'Well-lit ambiance'],
  },
];

export default function About() {
  return (
    <section id="about" className="bg-[#141414] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-amber-500 text-sm font-semibold tracking-widest uppercase">About Us</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
            More Than Just a Meal
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Namma Food Park is where the warmth of South Indian hospitality meets the bold flavors of Indo-Chinese cuisine — all in one beautifully welcoming space.
          </p>
        </div>

        {/* Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Image collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/67468/pexels-photo-67468.jpeg?auto=compress&cs=tinysrgb&w=600&q=80"
                alt="Restaurant interior"
                className="rounded-2xl w-full h-64 object-cover"
              />
              <img
                src="https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=600&q=80"
                alt="Food presentation"
                className="rounded-2xl w-full h-64 object-cover mt-8"
              />
              <img
                src="https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=600&q=80"
                alt="Family dining"
                className="rounded-2xl w-full h-48 object-cover -mt-8"
              />
              <img
                src="https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=600&q=80"
                alt="Cooking"
                className="rounded-2xl w-full h-48 object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-4 bg-amber-500 text-white rounded-2xl px-6 py-4 shadow-2xl shadow-amber-500/30">
              <div className="text-3xl font-bold">4.6</div>
              <div className="text-xs font-medium opacity-90">Google Rating</div>
            </div>
          </div>

          {/* Text content */}
          <div className="lg:pl-8">
            <h3 className="text-3xl font-bold text-white mb-5 leading-snug">
              Chennai's Warmest Dining Destination
            </h3>
            <p className="text-gray-400 text-base leading-relaxed mb-6">
              Nestled in the heart of South Chennai, Namma Food Park was born from a simple dream — to serve incredible food in a space that feels like home. We blend the bold flavors of Indo-Chinese cuisine with the comfort of South Indian classics.
            </p>
            <p className="text-gray-400 text-base leading-relaxed mb-8">
              Every dish is made with fresh ingredients, prepared with passion, and served with a smile. From our legendary Signature Chicken Biryani to the unforgettable Coconut Pudding — we put heart into every plate.
            </p>

            {/* Location card */}
            <div className="bg-[#1e1e1e] border border-white/10 rounded-2xl p-5 flex gap-4 items-start">
              <div className="w-10 h-10 bg-amber-500/15 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPin className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm mb-1">Our Location</p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  200 Feet Radial Rd, S. Kolathur, Zamin Pallavaram,<br />
                  Old Pallavaram, Chennai, Tamil Nadu 600117
                </p>
                <a
                  href="https://maps.google.com/?q=200+Feet+Radial+Rd,+S.+Kolathur,+Zamin+Pallavaram,+Chennai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-amber-400 hover:text-amber-300 text-sm font-medium transition-colors"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-[#1a1a1a] border border-white/5 hover:border-amber-500/30 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-500/10 group"
              >
                <div className="w-12 h-12 bg-amber-500/10 group-hover:bg-amber-500/20 rounded-2xl flex items-center justify-center mb-6 transition-colors">
                  <Icon className="w-6 h-6 text-amber-500" />
                </div>
                <h4 className="text-white font-bold text-xl mb-3">{feature.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed mb-5">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.highlights.map(h => (
                    <li key={h} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
