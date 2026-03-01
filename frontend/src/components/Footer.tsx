import { Link } from '@tanstack/react-router';
import { Leaf, Heart } from 'lucide-react';
import { SiFacebook, SiInstagram, SiYoutube } from 'react-icons/si';

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'orian-rich-tea');

  return (
    <footer className="bg-tea-dark text-tea-cream/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-6 h-6 text-tea-gold" />
              <div>
                <span className="font-serif text-xl font-bold text-tea-gold block leading-none">Orian</span>
                <span className="text-xs text-tea-gold/60 tracking-widest uppercase leading-none">Rich Tea</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-tea-cream/60 mb-6">
              Handpicked from the finest estates. Every sip tells a story of tradition, care, and unmatched quality.
            </p>
            <div className="flex gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-tea-cream/50 hover:text-tea-gold transition-colors" aria-label="Facebook">
                <SiFacebook className="w-5 h-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-tea-cream/50 hover:text-tea-gold transition-colors" aria-label="Instagram">
                <SiInstagram className="w-5 h-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-tea-cream/50 hover:text-tea-gold transition-colors" aria-label="YouTube">
                <SiYoutube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links 1 */}
          <div>
            <h4 className="font-serif text-tea-gold font-semibold mb-4 text-base">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-tea-cream/60 hover:text-tea-gold transition-colors">
                  Our Story
                </Link>
              </li>
              {['FAQs', 'Shipping & Returns', 'Contact Us'].map(item => (
                <li key={item}>
                  <a href="#" className="text-tea-cream/60 hover:text-tea-gold transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links 2 */}
          <div>
            <h4 className="font-serif text-tea-gold font-semibold mb-4 text-base">Legal</h4>
            <ul className="space-y-2 text-sm">
              {['Privacy Policy', 'Terms & Conditions'].map(item => (
                <li key={item}>
                  <a href="#" className="text-tea-cream/60 hover:text-tea-gold transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-tea-gold font-semibold mb-4 text-base">Stay Connected</h4>
            <p className="text-sm text-tea-cream/60 mb-3">Get exclusive offers and tea tips in your inbox.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-tea-cream/10 border border-tea-gold/20 rounded px-3 py-2 text-sm text-tea-cream placeholder:text-tea-cream/30 focus:outline-none focus:border-tea-gold/50"
              />
              <button className="bg-tea-gold text-tea-dark px-3 py-2 rounded text-sm font-bold hover:bg-tea-amber transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-tea-gold/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-tea-cream/40">
          <span>© {year} Orian Rich Tea. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Built with <Heart className="w-3 h-3 text-tea-gold fill-tea-gold" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-tea-gold/70 hover:text-tea-gold transition-colors"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
