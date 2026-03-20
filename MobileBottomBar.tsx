import { Link } from 'react-router-dom';
import { MessageCircle, CalendarHeart } from 'lucide-react';

export default function MobileBottomBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-gray-200 z-40 flex justify-between items-center px-4 py-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      <a
        href="https://wa.me/917351730970"
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 text-ink font-medium py-2 rounded-lg bg-white border border-gray-200 hover:border-[#25D366] transition-colors mr-2"
      >
        <MessageCircle size={20} className="text-[#25D366]" />
        <span>Chat Now</span>
      </a>
      <Link
        to="/contact"
        className="flex-1 flex items-center justify-center gap-2 bg-gold text-white font-medium py-2 rounded-lg shadow-sm ml-2"
      >
        <CalendarHeart size={20} />
        <span>Get Quote</span>
      </Link>
    </div>
  );
}
