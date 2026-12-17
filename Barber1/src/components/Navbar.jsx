import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { NAV_LINKS, BUSINESS_INFO } from '../data/salonData';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-soft border-b border-salon-sage/15 py-3'
          : 'bg-salon-sage-dark/80 backdrop-blur-md border-b border-white/10 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-salon-crimson rounded-md"
          aria-label="Scissors Magic Men's Beauty Salon Home"
        >
          <BrandMark variant={scrolled ? 'dark' : 'light'} compact />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-salon-crimson after:transition-all hover:after:w-full ${
                scrolled
                  ? 'text-salon-ink hover:text-salon-crimson'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={BUSINESS_INFO.phoneHref}
            className={`inline-flex items-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-full border transition-colors ${
              scrolled
                ? 'border-salon-sage/30 text-salon-ink hover:border-salon-sage hover:bg-salon-mist'
                : 'border-white/25 text-white hover:bg-white/10'
            }`}
          >
            <Phone className="w-3.5 h-3.5 text-salon-crimson" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <a
            href="#appointment"
            className="inline-flex items-center gap-2 bg-salon-crimson hover:bg-salon-crimson-dark text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-crimson transition-all hover:-translate-y-0.5"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Appointment</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`lg:hidden p-2 rounded-lg transition-colors ${
            scrolled
              ? 'text-salon-ink hover:bg-salon-mist'
              : 'text-white hover:bg-white/10'
          }`}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-white border-b border-salon-sage/20 shadow-card"
          >
            <div className="px-4 py-5 space-y-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="block px-4 py-2.5 rounded-lg text-base font-medium text-salon-ink hover:bg-salon-mist hover:text-salon-crimson transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 mt-3 border-t border-salon-sage/15 flex flex-col gap-2.5">
                <a
                  href="#appointment"
                  onClick={handleNavClick}
                  className="w-full inline-flex items-center justify-center gap-2 bg-salon-crimson hover:bg-salon-crimson-dark text-white text-sm font-semibold px-5 py-3 rounded-full shadow-crimson transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment</span>
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 border border-salon-sage/30 text-salon-ink text-sm font-semibold px-5 py-3 rounded-full hover:bg-salon-mist transition-colors"
                >
                  <Phone className="w-4 h-4 text-salon-crimson" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
