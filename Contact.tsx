import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    type: 'Video Invite',
    budget: '₹499 - ₹799',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log(formData);
    alert('Thank you for your inquiry! We will get back to you soon.');
  };

  return (
    <div className="min-h-screen bg-ivory text-charcoal font-sans pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif font-medium mb-4 text-ink"
          >
            Let's <span className="text-gold italic">Connect</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-charcoal/70 max-w-2xl mx-auto text-lg"
          >
            We'd love to hear about your big day. Fill out the form below and we'll be in touch shortly.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-10"
          >
            <div>
              <h3 className="text-2xl font-serif font-medium mb-6 text-ink">Get in Touch</h3>
              <p className="text-charcoal/70 mb-8 leading-relaxed">
                Whether you have a question about our packages, want to discuss a custom design, or are ready to book, our team is here to help.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-blush flex items-center justify-center text-gold-dark shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-medium text-ink mb-1">Phone / WhatsApp</h4>
                  <p className="text-charcoal/70">+91 7351730970</p>
                  <p className="text-sm text-charcoal/50 mt-1">Mon-Fri, 10am - 6pm</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-blush flex items-center justify-center text-gold-dark shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-medium text-ink mb-1">Email</h4>
                  <p className="text-charcoal/70">main.blissfulinvitations@gmail.com</p>
                  <p className="text-sm text-charcoal/50 mt-1">We reply within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-blush flex items-center justify-center text-gold-dark shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-medium text-ink mb-1">Studio</h4>
                  <p className="text-charcoal/70">Bijnor, Uttar Pradesh</p>
                  <p className="text-sm text-charcoal/50 mt-1">Available worldwide digitally</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-cream p-8 md:p-10 rounded-3xl border border-gray-200"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-2">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all bg-white"
                  placeholder="e.g. Riya & Aman"
                />
              </div>

              <div>
                <label htmlFor="date" className="block text-sm font-medium text-charcoal mb-2">Wedding Date</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all bg-white"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="type" className="block text-sm font-medium text-charcoal mb-2">Type of Invite</label>
                  <select
                    id="type"
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all bg-white appearance-none"
                  >
                    <option>Static E-Card</option>
                    <option>Video Invite</option>
                    <option>Full Suite (Multi-event)</option>
                    <option>Custom Animation</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="budget" className="block text-sm font-medium text-charcoal mb-2">Budget Range</label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all bg-white appearance-none"
                  >
                    <option>Under ₹499</option>
                    <option>₹499 - ₹799</option>
                    <option>₹799 - ₹1299</option>
                    <option>₹1300+</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-2">Tell us about your vision</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all bg-white resize-none"
                  placeholder="Theme, colors, special requests..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-ink text-ivory rounded-xl font-medium hover:bg-charcoal transition-all flex items-center justify-center gap-2"
              >
                Submit Inquiry <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
