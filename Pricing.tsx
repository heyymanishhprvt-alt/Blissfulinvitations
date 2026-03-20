import { motion } from 'motion/react';
import { CheckCircle2, HelpCircle, ArrowRight, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Pricing() {
  const faqs = [
    {
      q: "How long does it take to receive the final design?",
      a: "For basic and premium packages, you will receive the first draft within 3-5 business days. Luxury custom suites may take 7-10 days depending on complexity."
    },
    {
      q: "Can I request changes after the design is delivered?",
      a: "Yes! Each package includes a set number of revisions. Basic includes 2, Premium includes 4, and Luxury includes unlimited revisions until you are completely satisfied."
    },
    {
      q: "Do you provide printing services?",
      a: "We specialize exclusively in digital invitations (e-cards and videos) designed for WhatsApp, Email, and social media sharing. We provide high-resolution files if you wish to print them locally."
    },
    {
      q: "Can we use our own music for the video invite?",
      a: "Absolutely. You can provide your preferred song, or we can suggest beautiful royalty-free tracks that match your wedding theme."
    }
  ];

  return (
    <div className="min-h-screen bg-ivory text-charcoal font-sans pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif font-medium mb-4 text-ink"
          >
            Investment <span className="text-gold italic">Packages</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-charcoal/70 max-w-2xl mx-auto text-lg"
          >
            Transparent pricing for premium, handcrafted digital wedding invitations. Choose the perfect package for your special day.
          </motion.p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
          
          {/* Simple Designs */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl p-10 border border-gray-100 shadow-sm hover:shadow-xl transition-all flex flex-col relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blush/30 rounded-bl-full -z-10"></div>
            <h3 className="text-2xl font-serif mb-2 text-ink">Simple Designs</h3>
            <p className="text-charcoal/60 text-sm mb-6">Elegant & Budget Friendly</p>
            <div className="text-5xl font-light mb-8 text-ink">₹399<span className="text-2xl text-charcoal/40">+</span></div>
            <ul className="space-y-4 mb-10 flex-1 text-charcoal/80">
              <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-gold shrink-0 mt-0.5" /> <span>₹399 – Single Function</span></li>
              <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-gold shrink-0 mt-0.5" /> <span>₹499 – Two Functions</span></li>
              <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-gold shrink-0 mt-0.5" /> <span>₹599 – Three Functions</span></li>
              <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-gold shrink-0 mt-0.5" /> <span>+ ₹100 for each additional function</span></li>
            </ul>
            <Link to="/contact" className="w-full py-4 rounded-full border-2 border-ink text-ink text-center hover:bg-ink hover:text-white transition-colors font-medium">
              Select Simple
            </Link>
          </motion.div>

          {/* Standard Designs */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl p-10 border border-gray-100 shadow-sm hover:shadow-xl transition-all flex flex-col relative overflow-hidden"
          >
            <h3 className="text-2xl font-serif mb-2 text-ink">Standard Designs</h3>
            <p className="text-charcoal/60 text-sm mb-6">Enhanced Visuals & Transitions</p>
            <div className="text-5xl font-light mb-8 text-ink">₹499<span className="text-2xl text-charcoal/40">+</span></div>
            <ul className="space-y-4 mb-10 flex-1 text-charcoal/80">
              <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-gold shrink-0 mt-0.5" /> <span>₹499 – Single Function</span></li>
              <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-gold shrink-0 mt-0.5" /> <span>₹599 – Two Functions</span></li>
              <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-gold shrink-0 mt-0.5" /> <span>₹699 – Three Functions</span></li>
              <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-gold shrink-0 mt-0.5" /> <span>+ ₹100 for each additional function</span></li>
            </ul>
            <Link to="/contact" className="w-full py-4 rounded-full border-2 border-ink text-ink text-center hover:bg-ink hover:text-white transition-colors font-medium">
              Select Standard
            </Link>
          </motion.div>

          {/* Premium Designs (Highlighted) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-ink text-ivory rounded-3xl p-10 border border-gold relative transform md:-translate-y-6 shadow-2xl flex flex-col"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold text-white px-6 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest shadow-md">
              Most Popular
            </div>
            <h3 className="text-2xl font-serif mb-2 text-gold-light mt-2">Premium Designs</h3>
            <p className="text-ivory/60 text-sm mb-6">Cinematic & Royal Experience</p>
            <div className="text-5xl font-light mb-8">₹799<span className="text-2xl text-ivory/40">+</span></div>
            <ul className="space-y-4 mb-10 flex-1 text-ivory/90">
              <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-gold shrink-0 mt-0.5" /> <span>₹799 – Single Function</span></li>
              <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-gold shrink-0 mt-0.5" /> <span>₹899 – Two Functions</span></li>
              <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-gold shrink-0 mt-0.5" /> <span>+ ₹100 per additional function</span></li>
            </ul>
            <Link to="/contact" className="w-full py-4 rounded-full bg-gold text-white text-center hover:bg-gold-dark transition-colors shadow-lg font-medium">
              Select Premium
            </Link>
          </motion.div>

          {/* Premium 3D Designs */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-3xl p-10 border border-gray-100 shadow-sm hover:shadow-xl transition-all flex flex-col relative overflow-hidden"
          >
            <h3 className="text-2xl font-serif mb-2 text-ink">Premium 3D</h3>
            <p className="text-charcoal/60 text-sm mb-6">Luxury 3D Effects & Premium Animations</p>
            <div className="text-5xl font-light mb-8 text-ink">₹1199<span className="text-2xl text-charcoal/40">+</span></div>
            <ul className="space-y-4 mb-10 flex-1 text-charcoal/80">
              <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-gold shrink-0 mt-0.5" /> <span>₹1199 – Two Functions</span></li>
              <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-gold shrink-0 mt-0.5" /> <span>₹1299 – Three Functions</span></li>
              <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-gold shrink-0 mt-0.5" /> <span>+ ₹100 per additional function</span></li>
            </ul>
            <Link to="/contact" className="w-full py-4 rounded-full border-2 border-ink text-ink text-center hover:bg-ink hover:text-white transition-colors font-medium">
              Select Premium 3D
            </Link>
          </motion.div>

          {/* Ultra Luxury Shooted Designs */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-3xl p-10 border border-gray-100 shadow-sm hover:shadow-xl transition-all flex flex-col relative overflow-hidden lg:col-span-2"
          >
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold/10 rounded-tr-full -z-10"></div>
            <h3 className="text-2xl font-serif mb-2 text-ink">Ultra Luxury Shooted Designs</h3>
            <p className="text-charcoal/60 text-sm mb-6">Fully Customized Shooted Video</p>
            <div className="text-5xl font-light mb-8 text-ink">₹2699<span className="text-2xl text-charcoal/40">+</span></div>
            <ul className="space-y-4 mb-10 flex-1 text-charcoal/80">
              <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-gold shrink-0 mt-0.5" /> <span>Starting from ₹2699</span></li>
              <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-gold shrink-0 mt-0.5" /> <span>Fully customized video shoot</span></li>
              <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-gold shrink-0 mt-0.5" /> <span>Premium cinematography</span></li>
            </ul>
            <Link to="/contact" className="w-full py-4 rounded-full border-2 border-ink text-ink text-center hover:bg-ink hover:text-white transition-colors font-medium">
              Select Ultra Luxury
            </Link>
          </motion.div>
        </div>

        {/* Add-Ons Section */}
        <div className="max-w-4xl mx-auto mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-blush/20 p-8 rounded-2xl border border-blush/50"
          >
            <h3 className="text-2xl font-serif font-medium mb-6 text-ink text-center">Add-Ons (If Required)</h3>
            <ul className="space-y-4 text-charcoal/80 max-w-2xl mx-auto">
              <li className="flex justify-between items-center border-b border-charcoal/10 pb-3">
                <span>QR Code / Location Link</span>
                <span className="font-medium text-ink">₹50</span>
              </li>
              <li className="flex justify-between items-center border-b border-charcoal/10 pb-3">
                <span>Custom Design (Not from Profile)</span>
                <span className="font-medium text-ink">Charges Applicable</span>
              </li>
              <li className="flex justify-between items-center pb-2">
                <span>Changes After Final Delivery</span>
                <span className="font-medium text-ink">₹150</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* FAQs */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-medium mb-4 text-ink">Frequently Asked Questions</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {faqs.map((faq, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
              >
                <div className="flex gap-4 items-start mb-4">
                  <HelpCircle size={24} className="text-gold shrink-0 mt-1" />
                  <h4 className="text-lg font-medium text-ink">{faq.q}</h4>
                </div>
                <p className="text-charcoal/70 pl-10 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 text-center">
          <p className="text-xl text-charcoal/80 mb-6 font-serif italic">Still have questions?</p>
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-ink font-medium hover:text-[#25D366] transition-colors border-b border-gray-300 hover:border-[#25D366] pb-1"
          >
            <MessageSquare size={16} className="text-[#25D366]" /> Chat with us on WhatsApp <ArrowRight size={16} />
          </a>
        </div>

      </div>
    </div>
  );
}
