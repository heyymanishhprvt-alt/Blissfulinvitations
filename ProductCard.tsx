import React from 'react';
import { motion } from 'motion/react';
import { Play, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProductCard({ item, index }: { key?: React.Key, item: any, index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex flex-col items-center text-center w-full"
    >
      <div className="relative w-full aspect-[9/16] rounded-3xl overflow-hidden shadow-sm group cursor-pointer mb-4">
        <img 
          src={item.images[0]} 
          alt={item.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors flex items-center justify-center">
           <div className="w-16 h-16 rounded-full bg-black/40 flex items-center justify-center text-white backdrop-blur-sm">
             <Play size={32} className="ml-1" fill="currentColor" />
           </div>
        </div>
      </div>
      
      <h3 className="text-sm md:text-base font-medium text-ink px-2 leading-snug mb-4 min-h-[2.5rem] flex items-center justify-center">
        {item.title}
      </h3>
      
      <Link 
        to="/contact" 
        className="inline-flex items-center gap-2 text-gold font-medium hover:text-gold-dark transition-colors border-b border-gold/30 hover:border-gold pb-1 text-sm"
      >
        Customize this design <ArrowRight size={14} />
      </Link>
    </motion.div>
  );
}
