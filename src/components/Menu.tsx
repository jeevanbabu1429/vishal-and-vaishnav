import { useState } from 'react';
import { Star, Flame, Leaf } from 'lucide-react';

type MenuItem = {
  name: string;
  price: number;
  description: string;
  badge?: string;
  veg?: boolean;
  spicy?: boolean;
  image: string;
};

type Category = {
  id: string;
  label: string;
  items: MenuItem[];
};

const categories: Category[] = [
  {
    id: 'starters',
    label: 'Starters / Indo-Chinese',
    items: [
      {
        name: 'Chilli Chicken',
        price: 320,
        description: 'Crispy fried chicken tossed in fiery Indo-Chinese chilli sauce with capsicum & spring onions.',
        spicy: true,
        image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=400&q=80',
      },
      {
        name: 'Paneer Manchurian',
        price: 280,
        description: 'Soft paneer cubes in a tangy Manchurian gravy — a crowd-pleasing vegetarian delight.',
        veg: true,
        image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=400&q=80',
      },
      {
        name: 'Awesome BBQ Chicken',
        price: 380,
        description: 'Smoky, charcoal-grilled BBQ chicken with our house-special marinade. A must-try!',
        badge: 'Bestseller',
        spicy: true,
        image: 'https://images.pexels.com/photos/410648/pexels-photo-410648.jpeg?auto=compress&cs=tinysrgb&w=400&q=80',
      },
    ],
  },
  {
    id: 'mains',
    label: 'Mains & Biryani',
    items: [
      {
        name: 'Signature Chicken Biryani',
        price: 450,
        description: 'Aromatic basmati rice layered with spiced chicken, slow-cooked to perfection. Our pride.',
        badge: 'Chef\'s Choice',
        spicy: true,
        image: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=400&q=80',
      },
      {
        name: 'Mutton Biryani',
        price: 580,
        description: 'Tender mutton pieces with fragrant dum-cooked basmati rice and caramelized onions.',
        spicy: true,
        image: 'https://images.pexels.com/photos/7426860/pexels-photo-7426860.jpeg?auto=compress&cs=tinysrgb&w=400&q=80',
      },
      {
        name: 'Mutton Chukka',
        price: 520,
        description: 'Dry-style tender mutton cooked with bold South Indian spices and curry leaves.',
        spicy: true,
        image: 'https://images.pexels.com/photos/6210764/pexels-photo-6210764.jpeg?auto=compress&cs=tinysrgb&w=400&q=80',
      },
      {
        name: 'Veg Fried Rice',
        price: 240,
        description: 'Wok-tossed basmati rice with fresh vegetables, soy sauce, and aromatic seasonings.',
        veg: true,
        image: 'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=400&q=80',
      },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts & Favorites',
    items: [
      {
        name: 'Signature Coconut Pudding',
        price: 180,
        description: 'Velvety, chilled coconut pudding with a hint of vanilla. Customers call it life-changing!',
        badge: 'Must-Try!',
        veg: true,
        image: 'https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=400&q=80',
      },
      {
        name: 'Panna Cotta',
        price: 220,
        description: 'Silky Italian-inspired panna cotta with fresh berry coulis. Elegantly simple.',
        veg: true,
        image: 'https://images.pexels.com/photos/3026804/pexels-photo-3026804.jpeg?auto=compress&cs=tinysrgb&w=400&q=80',
      },
      {
        name: 'Fresh Juices',
        price: 120,
        description: 'Seasonal fresh-pressed juices — mango, watermelon, lime, and more. Cool and refreshing.',
        veg: true,
        image: 'https://images.pexels.com/photos/338713/pexels-photo-338713.jpeg?auto=compress&cs=tinysrgb&w=400&q=80',
      },
    ],
  },
];

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <div className="group bg-[#1e1e1e] rounded-2xl overflow-hidden border border-white/5 hover:border-amber-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col">
      <div className="relative h-48 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1e1e1e]/80 to-transparent" />
        <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
          {item.badge && (
            <span className="bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
              <Star className="w-3 h-3 fill-white" />
              {item.badge}
            </span>
          )}
          {item.veg && (
            <span className="bg-green-600/90 text-white text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
              <Leaf className="w-3 h-3" />
              Veg
            </span>
          )}
        </div>
        {item.spicy && (
          <div className="absolute top-3 right-3">
            <span className="bg-red-600/80 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
              <Flame className="w-3 h-3" />
              Spicy
            </span>
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-white font-bold text-lg mb-1">{item.name}</h3>
        <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-4">{item.description}</p>
        <div className="mt-auto">
          <span className="text-amber-400 font-bold text-xl">₹{item.price}</span>
        </div>
      </div>
    </div>
  );
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('starters');
  const activeItems = categories.find(c => c.id === activeCategory)?.items ?? [];

  return (
    <section id="menu" className="bg-[#111111] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-amber-500 text-sm font-semibold tracking-widest uppercase">Our Specialties</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
            Crafted with Love &amp; Spice
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Every dish is made fresh, packed with flavor, and served with the warmth of family.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/25'
                  : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeItems.map(item => (
            <MenuCard key={item.name} item={item} />
          ))}
        </div>

        {/* Family Combo Banner */}
        <div className="mt-16 rounded-2xl overflow-hidden relative">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg?auto=compress&cs=tinysrgb&w=1200&q=80')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d]/95 via-[#0d0d0d]/70 to-[#0d0d0d]/20" />
          <div className="relative z-10 p-10 sm:p-14 max-w-lg">
            <span className="inline-block bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">
              Family Special
            </span>
            <h3 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              Family Combo
            </h3>
            <p className="text-gray-300 text-base mb-6 leading-relaxed">
              Perfect for groups of 4–5. Starters, mains, and desserts — all in one incredible value pack. Starting from <span className="text-amber-400 font-bold">₹1,200</span>.
            </p>
            <a
              href="tel:+91"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-amber-500/30"
            >
              Inquire Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
