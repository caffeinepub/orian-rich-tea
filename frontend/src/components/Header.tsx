import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ShoppingCart, Menu, X, Phone } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { totalItems, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Shop', href: '/shop' },
    { label: 'Our Story', href: '/about' },
    { label: 'Blog', href: '/blog' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-tea-dark/95 backdrop-blur-sm shadow-tea">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src="/assets/OR LOGO 800BY800.png"
              alt="Orian Rich™ — From Soil to Soul"
              className="h-10 md:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className="text-tea-cream/80 hover:text-tea-gold font-sans text-sm tracking-wide uppercase transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Tap to call - mobile only */}
            <a
              href="tel:+911800123456"
              className="md:hidden flex items-center gap-1 text-tea-gold/80 hover:text-tea-gold transition-colors"
              aria-label="Call us"
            >
              <Phone className="w-5 h-5" />
            </a>

            {/* Cart */}
            <button
              onClick={openCart}
              className="relative p-2 text-tea-cream/80 hover:text-tea-gold transition-colors"
              aria-label="Open cart"
            >
              <ShoppingCart className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-tea-gold text-tea-dark text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 text-tea-cream/80 hover:text-tea-gold transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden border-t border-tea-gold/20 py-4 space-y-3 animate-fade-in">
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className="block text-tea-cream/80 hover:text-tea-gold font-sans text-sm tracking-wide uppercase py-2 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+911800123456"
              className="flex items-center gap-2 text-tea-gold/80 hover:text-tea-gold text-sm py-2 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>1800-123-456 (Support)</span>
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
