import { useState } from 'react';
import { motion } from 'motion/react';
import { Play, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const categories = [
  { name: 'All', img: 'https://picsum.photos/seed/all/150/150?blur=1' },
  { name: 'Hindu', img: 'https://picsum.photos/seed/hindu/150/150' },
  { name: 'Muslim', img: 'https://picsum.photos/seed/muslim/150/150' },
  { name: 'Sikh', img: 'https://picsum.photos/seed/sikh/150/150' },
  { name: 'Christian', img: 'https://picsum.photos/seed/christian/150/150' },
  { name: 'Nikah', img: 'https://picsum.photos/seed/nikah/150/150' },
  { name: 'Walima', img: 'https://picsum.photos/seed/walima/150/150' },
  { name: 'Birthday', img: 'https://picsum.photos/seed/birthday/150/150' },
  { name: 'Engagement', img: 'https://picsum.photos/seed/engagement/150/150' },
  { name: 'Baby Shower', img: 'https://picsum.photos/seed/baby/150/150' },
];

const portfolio = [
  { 
    id: 1, 
    type: 'video', 
    category: 'Hindu', 
    images: ['https://picsum.photos/seed/wed1a/600/800', 'https://picsum.photos/seed/wed1b/600/800', 'https://picsum.photos/seed/wed1c/600/800'], 
    title: 'The Grand Palace',
    price: '$149'
  },
  { 
    id: 2, 
    type: 'static', 
    category: 'Muslim', 
    images: ['https://picsum.photos/seed/wed2a/600/800', 'https://picsum.photos/seed/wed2b/600/800'], 
    title: 'Modern Elegance',
    price: '$99'
  },
  { 
    id: 3, 
    type: 'video', 
    category: 'Sikh', 
    images: ['https://picsum.photos/seed/wed3a/600/800', 'https://picsum.photos/seed/wed3b/600/800', 'https://picsum.photos/seed/wed3c/600/800'], 
    title: 'Heritage Love',
    price: '$129'
  },
  { 
    id: 4, 
    type: 'static', 
    category: 'Christian', 
    images: ['https://picsum.photos/seed/wed4a/600/800', 'https://picsum.photos/seed/wed4b/600/800'], 
    title: 'Playful Romance',
    price: '$89'
  },
  { 
    id: 5, 
    type: 'static', 
    category: 'Nikah', 
    images: ['https://picsum.photos/seed/wed5a/600/800', 'https://picsum.photos/seed/wed5b/600/800'], 
    title: 'Regal Affair',
    price: '$119'
  },
  { 
    id: 6, 
    type: 'video', 
    category: 'Walima', 
    images: ['https://picsum.photos/seed/wed6a/600/800', 'https://picsum.photos/seed/wed6b/600/800', 'https://picsum.photos/seed/wed6c/600/800'], 
    title: 'Clean Slate',
    price: '$139'
  },
  { 
    id: 7, 
    type: 'static', 
    category: 'Birthday', 
    images: ['https://picsum.photos/seed/wed7a/600/800', 'https://picsum.photos/seed/wed7b/600/800'], 
    title: 'Spring Blossom',
    price: '$79'
  },
  { 
    id: 8, 
    type: 'video', 
    category: 'Engagement', 
    images: ['https://picsum.photos/seed/wed8a/600/800', 'https://picsum.photos/seed/wed8b/600/800'], 
    title: 'Classic Ivory',
    price: '$109'
  },
  { 
    id: 9, 
    type: 'static', 
    category: 'Baby Shower', 
    images: ['https://picsum.photos/seed/wed9a/600/800', 'https://picsum.photos/seed/wed9b/600/800'], 
    title: 'Midnight Garden',
    price: '$69'
  },
];

export default function Designs() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredPortfolio = activeFilter === 'All' ? portfolio : portfolio.filter(item => item.category === activeFilter);

  return (
    <div className="min-h-screen bg-ivory text-charcoal font-sans pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif font-medium mb-4 text-ink"
          >
            Our <span className="text-gold italic">Collection</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-charcoal/70 max-w-2xl mx-auto text-lg"
          >
            Browse our handcrafted digital invitations for every special occasion.
          </motion.p>
        </div>

        {/* Circle Menu Categories */}
        <div className="mb-16 -mx-4 sm:mx-0">
          <div className="flex overflow-x-auto hide-scrollbar px-4 sm:px-0 pb-4 snap-x snap-mandatory">
            <div className="flex gap-6 sm:gap-8 mx-auto min-w-max">
              {categories.map((category, idx) => (
                <motion.button
                  key={category.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => setActiveFilter(category.name)}
                  className="flex flex-col items-center gap-3 snap-center group outline-none"
                >
                  <div 
                    className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 transition-all duration-300 ${
                      activeFilter === category.name 
                        ? 'bg-gradient-to-tr from-gold to-blush-dark shadow-md scale-110' 
                        : 'bg-transparent hover:bg-gray-200'
                    }`}
                  >
                    <div className="w-full h-full rounded-full overflow-hidden border-2 border-white bg-white">
                      <img 
                        src={category.img} 
                        alt={category.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                  <span className={`text-sm font-medium transition-colors ${
                    activeFilter === category.name ? 'text-ink font-semibold' : 'text-charcoal/70 group-hover:text-ink'
                  }`}>
                    {category.name}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid Portfolio */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mb-20">
          {filteredPortfolio.map((item, index) => (
            <ProductCard key={item.id} item={item} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-blush/30 rounded-3xl p-10 sm:p-12 text-center border border-blush-dark/20"
        >
          <h2 className="text-3xl font-serif font-medium mb-4 text-ink">Didn't find exactly what you're looking for?</h2>
          <p className="text-charcoal/70 mb-8 max-w-xl mx-auto">
            We offer fully custom designs tailored specifically to your love story, wedding theme, and personal style.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-ink text-ivory rounded-full font-medium shadow-lg hover:shadow-xl hover:bg-charcoal transition-all hover:-translate-y-1"
          >
            Discuss Custom Design
          </Link>
        </motion.div>

      </div>
    </div>
  );
}
