import { Link } from 'react-router-dom';
import { Instagram, Mail, Phone, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-cream py-16 px-4 sm:px-6 lg:px-8 font-sans text-ink border-t border-gray-200">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
        
        {/* Cards Section */}
        <div>
          <h3 className="text-xl font-semibold mb-6">Cards</h3>
          <div className="flex flex-col gap-3 text-sm font-medium text-charcoal/80">
            <Link to="/designs" className="hover:text-gold transition-colors">Wedding</Link>
            <Link to="/designs" className="hover:text-gold transition-colors">Birthday</Link>
            <Link to="/designs" className="hover:text-gold transition-colors">Engagement</Link>
            <Link to="/designs" className="hover:text-gold transition-colors">Baby shower</Link>
            <Link to="/designs" className="hover:text-gold transition-colors">Anniversary</Link>
            <Link to="/designs" className="hover:text-gold transition-colors">House Warming</Link>
          </div>
        </div>

        {/* Quick Links Section */}
        <div className="lg:col-span-2">
          <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
          <div className="grid grid-cols-2 gap-4 text-sm font-medium text-charcoal/80">
            <div className="flex flex-col gap-3">
              <Link to="/about" className="hover:text-gold transition-colors">About Us</Link>
              <Link to="/contact" className="hover:text-gold transition-colors">Contact Us</Link>
              <Link to="/terms" className="hover:text-gold transition-colors">Terms & Conditions</Link>
              <Link to="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link>
            </div>
            <div className="flex flex-col gap-3">
              <Link to="/refund" className="hover:text-gold transition-colors">Refund Policy</Link>
              <Link to="/login" className="hover:text-gold transition-colors">Login/Signup</Link>
              <Link to="/pricing" className="hover:text-gold transition-colors">Pricing</Link>
              <Link to="/designs" className="hover:text-gold transition-colors">Latest Invitations</Link>
            </div>
          </div>
        </div>

        {/* Contact Us Section */}
        <div>
          <h3 className="text-xl font-semibold mb-6">Contact Us</h3>
          <div className="flex flex-col gap-4 text-sm font-medium text-charcoal/80">
            <div className="flex items-center gap-3">
              <Phone size={18} className="text-gold" />
              <span>+91 7351730970</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-gold" />
              <span className="break-all">main.blissfulinvitations@gmail.com</span>
            </div>
          </div>
        </div>

        {/* Social Section */}
        <div>
          <h3 className="text-xl font-semibold mb-6">Social</h3>
          <div className="flex items-center gap-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-charcoal/80 hover:text-[#1877F2] transition-colors">
              <Facebook size={24} fill="currentColor" strokeWidth={0} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-charcoal/80 hover:text-[#E1306C] transition-colors">
              <Instagram size={24} />
            </a>
          </div>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4 text-sm font-medium text-charcoal/60">
        <p>© 2026 Blissful Invitations. All Rights Reserved.</p>
        <div className="flex items-center gap-4">
          <Link to="/terms" className="hover:text-gold transition-colors">Terms</Link>
          <Link to="/privacy" className="hover:text-gold transition-colors">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
