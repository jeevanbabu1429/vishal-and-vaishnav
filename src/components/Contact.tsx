import { MapPin, Clock, Phone, Instagram, Facebook, ExternalLink, Mail } from 'lucide-react';

const hours = [
  { day: 'Monday – Friday', time: '11:00 AM – 10:30 PM' },
  { day: 'Saturday', time: '10:00 AM – 11:00 PM' },
  { day: 'Sunday', time: '10:00 AM – 11:00 PM' },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-[#0d0d0d] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-amber-500 text-sm font-semibold tracking-widest uppercase">Find Us</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
            Come Visit Us
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            We'd love to have you over. Walk in or book a table — we're always ready to serve.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Map placeholder */}
          <div className="rounded-2xl overflow-hidden h-96 relative bg-[#1a1a1a] border border-white/10">
            <iframe
              title="Namma Food Park Location"
              src="https://maps.google.com/maps?q=200+Feet+Radial+Rd,+S.+Kolathur,+Zamin+Pallavaram,+Chennai,+Tamil+Nadu+600117&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Overlay CTA */}
            <div className="absolute bottom-4 left-4 right-4">
              <a
                href="https://maps.google.com/?q=W5XR+GV+Chennai"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-xl shadow-amber-500/30 w-full"
              >
                <MapPin className="w-5 h-5" />
                Get Directions
                <ExternalLink className="w-4 h-4 opacity-70" />
              </a>
            </div>
          </div>

          {/* Info panels */}
          <div className="space-y-5">
            {/* Address */}
            <div className="bg-[#1a1a1a] border border-white/5 rounded-2xl p-6 flex gap-4 items-start hover:border-amber-500/20 transition-colors">
              <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-amber-500" />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Address</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  200 Feet Radial Rd, S. Kolathur,<br />
                  Zamin Pallavaram, Old Pallavaram,<br />
                  Chennai, Tamil Nadu 600117
                </p>
                <p className="text-gray-500 text-xs mt-1">Plus Code: W5XR+GV</p>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-[#1a1a1a] border border-white/5 rounded-2xl p-6 flex gap-4 items-start hover:border-amber-500/20 transition-colors">
              <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-amber-500" />
              </div>
              <div className="w-full">
                <h4 className="text-white font-semibold mb-3">Operating Hours</h4>
                <div className="space-y-2">
                  {hours.map(h => (
                    <div key={h.day} className="flex justify-between items-center text-sm">
                      <span className="text-gray-400">{h.day}</span>
                      <span className="text-white font-medium">{h.time}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 inline-flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 rounded-full px-3 py-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-green-400 text-xs font-medium">Open Now</span>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-[#1a1a1a] border border-white/5 rounded-2xl p-6 flex gap-4 items-start hover:border-amber-500/20 transition-colors">
              <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-amber-500" />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Phone & Reservations</h4>
                <a
                  href="tel:+91"
                  className="text-amber-400 hover:text-amber-300 text-sm font-medium transition-colors"
                >
                  Call to Reserve a Table
                </a>
                <p className="text-gray-500 text-xs mt-1">Walk-ins welcome too!</p>
              </div>
            </div>

            {/* Social */}
            <div className="bg-[#1a1a1a] border border-white/5 rounded-2xl p-6 flex gap-4 items-start hover:border-amber-500/20 transition-colors">
              <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-amber-500" />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-3">Follow Us</h4>
                <div className="flex gap-3">
                  <a
                    href="#"
                    className="flex items-center gap-2 bg-white/5 hover:bg-pink-600/20 border border-white/10 hover:border-pink-500/30 rounded-lg px-4 py-2 text-gray-300 hover:text-pink-400 text-sm font-medium transition-all duration-200"
                  >
                    <Instagram className="w-4 h-4" />
                    Instagram
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-2 bg-white/5 hover:bg-blue-600/20 border border-white/10 hover:border-blue-500/30 rounded-lg px-4 py-2 text-gray-300 hover:text-blue-400 text-sm font-medium transition-all duration-200"
                  >
                    <Facebook className="w-4 h-4" />
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
