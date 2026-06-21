import { Star, Quote, Award } from 'lucide-react';

type Review = {
  name: string;
  role: string;
  rating: number;
  text: string;
  avatar: string;
  date: string;
};

const reviews: Review[] = [
  {
    name: 'Haritha GB',
    role: 'Local Guide · Google Maps',
    rating: 5,
    text: 'We tried the family combo, which included varieties from the starter to the ice cream. The BBQ chicken was awesome. If you\'re a group of 4–5 or wanna treat your friends this is the best combo!',
    avatar: 'H',
    date: 'Recent',
  },
  {
    name: 'Arun Kumar',
    role: 'Local Guide · Google Maps',
    rating: 5,
    text: 'An absolute delight! From the warm and inviting ambiance to the friendly staff, the experience was exceptional in every way. I will definitely be coming back for more!',
    avatar: 'A',
    date: 'Recent',
  },
  {
    name: 'Selvi S',
    role: 'Google Reviewer',
    rating: 4.5,
    text: 'Food was hot and good... good customer service! The food tastes great and the service persons are so friendly. Would recommend to anyone looking for a great family meal.',
    avatar: 'S',
    date: 'Recent',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(i => {
        const filled = i <= Math.floor(rating);
        const half = !filled && i === Math.ceil(rating) && rating % 1 !== 0;
        return (
          <Star
            key={i}
            className={`w-4 h-4 ${filled || half ? 'text-amber-400 fill-amber-400' : 'text-gray-600'}`}
          />
        );
      })}
    </div>
  );
}

const avatarColors = ['bg-amber-500', 'bg-blue-600', 'bg-emerald-600'];

export default function Reviews() {
  return (
    <section id="reviews" className="bg-[#111111] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-amber-500 text-sm font-semibold tracking-widest uppercase">Customer Reviews</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
            What Our Guests Say
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Real words from real families. Join 1,800+ happy guests who've made Namma Food Park their go-to spot.
          </p>
        </div>

        {/* Overall Rating Banner */}
        <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/5 border border-amber-500/20 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6 mb-14">
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="text-6xl font-bold text-amber-400 leading-none">4.6</div>
              <div className="text-gray-400 text-sm mt-1">out of 5</div>
            </div>
            <div>
              <div className="flex gap-1 mb-2">
                {[1, 2, 3, 4, 5].map(i => (
                  <Star key={i} className={`w-6 h-6 ${i <= 4 ? 'text-amber-400 fill-amber-400' : 'text-amber-400 fill-amber-400 opacity-60'}`} />
                ))}
              </div>
              <p className="text-white font-semibold text-lg">Based on 1,866 Google Reviews</p>
              <p className="text-gray-400 text-sm mt-1">Consistently rated Chennai's best family dining destination</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-6 py-4">
            <Award className="w-8 h-8 text-amber-400" />
            <div>
              <p className="text-white font-semibold text-sm">Top Rated</p>
              <p className="text-gray-400 text-xs">Google Local Favorite</p>
            </div>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <div
              key={review.name}
              className="bg-[#1a1a1a] border border-white/5 hover:border-amber-500/30 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-500/10 relative flex flex-col"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-amber-500/20 absolute top-6 right-6" />

              {/* Stars */}
              <StarRating rating={review.rating} />

              {/* Review text */}
              <p className="text-gray-300 text-sm leading-relaxed mt-4 flex-1 italic">
                "{review.text}"
              </p>

              {/* Reviewer */}
              <div className="flex items-center gap-3 mt-6 pt-6 border-t border-white/5">
                <div className={`w-10 h-10 rounded-full ${avatarColors[idx % avatarColors.length]} flex items-center justify-center text-white font-bold text-base flex-shrink-0`}>
                  {review.avatar}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{review.name}</p>
                  <p className="text-gray-500 text-xs">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google Reviews CTA */}
        <div className="text-center mt-12">
          <a
            href="https://www.google.com/search?q=Namma+Food+Park+Chennai+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-medium transition-colors border-b border-amber-400/30 hover:border-amber-300/60 pb-0.5"
          >
            View all 1,866 reviews on Google
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
