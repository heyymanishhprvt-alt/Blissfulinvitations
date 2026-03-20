import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Play, CheckCircle2, Heart, Star, ArrowRight, Instagram, Mail, Calendar, MessageSquare, Palette, Zap, Globe, Users } from 'lucide-react';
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
    type: 'video', 
    category: 'Hindu', 
    images: ['https://picsum.photos/seed/wed7a/600/800', 'https://picsum.photos/seed/wed7b/600/800'], 
    title: 'Golden Mandap',
    price: '$159'
  },
  { 
    id: 8, 
    type: 'video', 
    category: 'Muslim', 
    images: ['https://picsum.photos/seed/wed8a/600/800', 'https://picsum.photos/seed/wed8b/600/800'], 
    title: 'Emerald Night',
    price: '$149'
  },
];

export default function Home() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredPortfolio = activeFilter === 'All' ? portfolio : portfolio.filter(item => item.category === activeFilter);

  return (
    <div className="min-h-screen bg-ivory text-charcoal font-sans overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/weddinghero/1920/1080?blur=4"
            alt="Elegant Wedding Background"
            className="w-full h-full object-cover opacity-60 mix-blend-multiply"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ivory via-ivory/70 to-ivory"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          {/* Subtle background glow for text readability */}
          <div className="absolute inset-0 bg-ivory/60 blur-3xl -z-10 rounded-[100%] scale-150"></div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-blush text-charcoal/80 text-sm font-medium tracking-wider uppercase mb-6 shadow-sm border border-blush-dark/30">
              Blissful Invitations
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-medium leading-tight mb-6 text-ink drop-shadow-sm">
              Royal Elegant Modern <br />
              Wedding Invitations
            </h1>
            <p className="text-lg md:text-xl text-charcoal/80 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Blend tradition with modern digital elegance. Custom video and digital invites crafted to make your first impression unforgettable.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://wa.me/917351730970"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-white text-ink border border-gray-200 rounded-full font-medium shadow-sm hover:border-[#25D366] transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                <MessageSquare size={18} className="text-[#25D366]" /> Chat on WhatsApp
              </a>
              <a
                href="https://instagram.com/blissfulinvitations_"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-white text-ink border border-gray-200 rounded-full font-medium shadow-sm hover:border-[#E1306C] hover:text-[#E1306C] transition-all flex items-center justify-center gap-2"
              >
                <Instagram size={18} /> See Instagram
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. OUR BEST WORKS SECTION */}
      <section className="py-24 bg-white border-b border-gold/10" id="best-works">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-medium mb-4 text-ink">Our Best Works</h2>
            <p className="text-charcoal/70 max-w-2xl mx-auto">A curated selection of our most loved and exquisite invitation designs.</p>
          </div>
          
          <div className="flex overflow-x-auto hide-scrollbar gap-4 sm:gap-6 pb-8 snap-x snap-mandatory -mx-6 px-6 sm:mx-0 sm:px-0">
            {portfolio.slice(0, 6).map((item, index) => (
              <div key={`best-${item.id}`} className="w-[260px] sm:w-[300px] shrink-0 snap-center">
                <ProductCard item={item} index={index} />
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/designs"
              className="inline-flex items-center gap-2 px-8 py-4 bg-ink text-white rounded-full font-medium shadow-lg hover:shadow-xl hover:bg-charcoal transition-all hover:-translate-y-1"
            >
              View All Designs <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. OUR WEDDING COLLECTIONS SECTION */}
      <section className="py-24 px-6 max-w-7xl mx-auto" id="designs">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-medium mb-4 text-ink">Our Wedding Collections</h2>
          <p className="text-charcoal/70 max-w-2xl mx-auto">Explore our curated collection of elegant digital invitations.</p>
        </div>

        {/* Circle Menu Categories */}
        <div className="mb-16 -mx-6 sm:mx-0">
          <div className="flex overflow-x-auto hide-scrollbar px-6 sm:px-0 pb-4 snap-x snap-mandatory">
            <div className="flex gap-6 sm:gap-8 mx-auto min-w-max">
              {categories.map((category, idx) => (
                <motion.button
                  key={category.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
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
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {filteredPortfolio.map((item, index) => (
            <ProductCard key={item.id} item={item} index={index} />
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
          <div className="flex flex-col items-center gap-3 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 w-full sm:w-auto">
            <h3 className="text-xl font-serif font-medium text-ink">Muslim Wedding Invitations</h3>
            <a href="https://wa.me/917351730970" target="_blank" rel="noopener noreferrer" className="px-6 py-2 bg-white text-ink border border-gray-200 rounded-full font-medium hover:border-[#25D366] transition-colors text-sm flex items-center gap-2">
              <MessageSquare size={14} className="text-[#25D366]" /> Order Now
            </a>
          </div>
          <div className="flex flex-col items-center gap-3 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 w-full sm:w-auto">
            <h3 className="text-xl font-serif font-medium text-ink">Hindu Wedding Invitations</h3>
            <a href="https://wa.me/917351730970" target="_blank" rel="noopener noreferrer" className="px-6 py-2 bg-white text-ink border border-gray-200 rounded-full font-medium hover:border-[#25D366] transition-colors text-sm flex items-center gap-2">
              <MessageSquare size={14} className="text-[#25D366]" /> Order Now
            </a>
          </div>
        </div>

        <div className="text-center">
          <Link
            to="/designs"
            className="inline-flex items-center gap-2 text-gold font-medium hover:text-gold-dark transition-colors border-b border-gold/30 hover:border-gold pb-1"
          >
            View Full Portfolio <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* 4. INSTAGRAM PROOF SECTION */}
      <section className="py-24 bg-cream border-y border-gold/10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#E1306C]/10 text-[#E1306C] mb-6 shadow-sm">
            <Instagram size={32} />
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-medium mb-4 text-ink">Loved by couples across Instagram</h2>
          <p className="text-charcoal/70 mb-12 max-w-xl mx-auto">Join thousands of happy couples who chose Blissful Invitations for their big day.</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <img
                  src={`https://picsum.photos/seed/ig${i}/400/400`}
                  alt="Instagram Proof"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>

          <a
            href="https://instagram.com/blissfulinvitations_"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-ink rounded-full font-medium shadow-sm hover:shadow-md border border-gray-200 transition-all hover:-translate-y-1 hover:text-[#E1306C] hover:border-[#E1306C]"
          >
            <Instagram size={20} /> Follow us on Instagram
          </a>
        </div>
      </section>

      {/* 4. WHY CHOOSE US (Running Banner) */}
      <section className="py-8 bg-ink border-y border-gold/20 overflow-hidden" id="why-choose-us">
        <div className="flex w-max animate-marquee">
          {[...Array(2)].map((_, arrayIndex) => (
            <div key={arrayIndex} className="flex items-center">
              {[
                { icon: "✨", title: "Starting at just ₹799/-", desc: "Premium designs" },
                { icon: "🎨", title: "Fully Customized", desc: "Tailored to your story" },
                { icon: "⚡", title: "Super Fast Delivery", desc: "Quickly & on time" },
                { icon: "🌍", title: "Millions of Reach", desc: "Loved across India" },
                { icon: "🤝", title: "Trusted by Hundreds", desc: "Happy couples" },
                { icon: "⭐", title: "Rated 4.9/5 on Google", desc: "Top-rated service" }
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-4 px-8">
                  <span className="text-3xl">{feature.icon}</span>
                  <div className="flex flex-col">
                    <span className="text-lg font-serif font-medium text-gold">{feature.title}</span>
                    <span className="text-sm text-ivory/70">{feature.desc}</span>
                  </div>
                  <span className="text-ivory/20 ml-8 text-2xl">•</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 5. ABOUT US & RECOGNITION */}
      <section className="py-24 bg-ink text-ivory px-6" id="about">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* About Us & Founder */}
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6 text-ivory">About Us</h2>
              <div className="mb-10">
                <h3 className="text-2xl font-serif text-blush mb-3">Founder & CEO – Zaid Rasheed Idrisi</h3>
                <p className="text-ivory/80 leading-relaxed text-lg">
                  With 5+ years of expertise in Digital Wellbeing, Computer Systems and Creative Designing, Zaid founded Blissful Invitations to blend tradition with modern digital elegance. Based in Bijnor, Uttar Pradesh, he leads a passionate team dedicated to redefining wedding invitations.
                </p>
              </div>
              
              <div className="mb-10">
                <h3 className="text-2xl font-serif text-blush mb-3">Our Team</h3>
                <p className="text-ivory/80 leading-relaxed text-lg">
                  A group of creative designers & professionals delivering premium invitations that capture hearts. Known for creativity, professionalism, and on-time delivery, we ensure your special day begins beautifully.
                </p>
              </div>
            </div>

            {/* Recognition */}
            <div className="bg-charcoal/50 rounded-3xl p-8 md:p-12 border border-ivory/10 relative">
              <div className="absolute top-0 right-8 -translate-y-1/2 bg-blush text-ink px-6 py-2 rounded-full text-sm font-medium tracking-wider shadow-lg">
                Our Recognition
              </div>
              <h3 className="text-3xl font-serif mb-8 text-ivory">Trusted Excellence</h3>
              <ul className="space-y-6 text-lg text-ivory/90">
                <li className="flex items-start gap-4">
                  <CheckCircle2 size={24} className="text-blush shrink-0 mt-1" /> 
                  <span>Millions of impressions across India</span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle2 size={24} className="text-blush shrink-0 mt-1" /> 
                  <span>
                    Google Profile:{' '}
                    <a href="#" className="text-blush hover:text-blush-dark underline underline-offset-4">
                      View Profile
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle2 size={24} className="text-blush shrink-0 mt-1" /> 
                  <span>Rated 4.9/5 ⭐ by happy customers</span>
                </li>
              </ul>
              <div className="mt-10 pt-8 border-t border-ivory/10">
                <a
                  href="https://wa.me/917351730970"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-full bg-white text-ink border border-gray-200 text-center hover:border-[#25D366] transition-colors shadow-sm font-medium flex items-center justify-center gap-2"
                >
                  <MessageSquare size={20} className="text-[#25D366]" /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS SECTION */}
      <section className="py-24 px-6 max-w-7xl mx-auto bg-ivory">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-medium mb-4 text-ink">Words of Love</h2>
          <p className="text-charcoal/70 max-w-2xl mx-auto">What our couples say about their experience.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Riya & Aman", text: "The video invite was absolutely magical! It perfectly captured our story and our guests couldn't stop praising it." },
            { name: "Sarah & David", text: "Professional, creative, and so easy to work with. The luxury suite exceeded all our expectations." },
            { name: "Priya & Rahul", text: "They understood exactly what we wanted. The soft elegant theme was executed flawlessly. Highly recommend!" }
          ].map((review, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative">
              <div className="flex gap-1 text-gold mb-4">
                {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
              </div>
              <p className="text-charcoal/80 italic mb-6 leading-relaxed">"{review.text}"</p>
              <p className="font-serif font-medium text-ink">— {review.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. FINAL CTA SECTION */}
      <section className="relative py-32 px-6 overflow-hidden flex items-center justify-center text-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/weddingcta/1920/800?blur=6"
            alt="Romantic Background"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blush/80 via-ivory/90 to-blush/80"></div>
        </div>
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-serif font-medium mb-6 text-ink leading-tight">
            Let’s create your <span className="text-gold italic">perfect</span> wedding invite
          </h2>
          <p className="text-lg text-charcoal/70 mb-10 max-w-xl mx-auto">
            Ready to start your journey with us? Get in touch today and let's bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/917351730970"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-white text-ink border border-gray-200 rounded-full font-medium shadow-sm hover:border-[#25D366] transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare size={20} className="text-[#25D366]" /> Chat on WhatsApp
            </a>
            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-ink text-ivory rounded-full font-medium shadow-lg hover:shadow-xl hover:bg-charcoal transition-all flex items-center justify-center gap-2"
            >
              Start Your Order <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      {/* 10. CONTACT / QUICK FORM */}
      <section className="py-24 px-6 max-w-7xl mx-auto bg-ivory" id="contact">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6 text-ink">Ready to begin?</h2>
            <p className="text-charcoal/70 mb-8 max-w-md text-lg">
              Fill out the form with your details, and we'll get back to you within 24 hours to discuss your dream invitation.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blush flex items-center justify-center text-gold-dark">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-medium text-ink">Email Us</h4>
                  <p className="text-charcoal/70 text-sm">main.blissfulinvitations@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blush flex items-center justify-center text-gold-dark">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <h4 className="font-medium text-ink">WhatsApp</h4>
                  <p className="text-charcoal/70 text-sm">+91 7351730970</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-cream p-8 md:p-10 rounded-3xl border border-gray-200">
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Inquiry submitted!'); }}>
              <div>
                <label htmlFor="quick-name" className="block text-sm font-medium text-charcoal mb-2">Your Name</label>
                <input type="text" id="quick-name" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all bg-white" placeholder="e.g. Riya & Aman" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="quick-date" className="block text-sm font-medium text-charcoal mb-2">Wedding Date</label>
                  <input type="date" id="quick-date" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all bg-white" />
                </div>
                <div>
                  <label htmlFor="quick-type" className="block text-sm font-medium text-charcoal mb-2">Type of Invite</label>
                  <select id="quick-type" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all bg-white appearance-none">
                    <option>Video Invite</option>
                    <option>Static E-Card</option>
                    <option>Full Suite</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="quick-budget" className="block text-sm font-medium text-charcoal mb-2">Budget Range</label>
                <select id="quick-budget" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all bg-white appearance-none">
                  <option>Under ₹499</option>
                  <option>₹499 - ₹799</option>
                  <option>₹799 - ₹1299</option>
                  <option>₹1300+</option>
                </select>
              </div>
              <div>
                <label htmlFor="quick-message" className="block text-sm font-medium text-charcoal mb-2">Message</label>
                <textarea id="quick-message" rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all bg-white resize-none" placeholder="Tell us about your vision..."></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-ink text-ivory rounded-xl font-medium hover:bg-charcoal transition-all">
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
