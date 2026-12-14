import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Collections', href: '#collections' },
  { label: 'Electrical', href: '#electrical' },
  { label: 'Atelier', href: '#atelier' },
  { label: 'Projects', href: '#projects' },
  { label: 'Specifications', href: '#specifications' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#121110]/95 backdrop-blur-md border-b border-[#F8F6F1]/10'
          : 'bg-gradient-to-b from-[#121110]/80 to-transparent'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#hero"
          className="font-display text-xl md:text-2xl font-medium tracking-wide text-[#F8F6F1] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A76E]"
        >
          Sky City Luxury Light
        </a>

        {/* Zone 2: 5 Single-line Nav Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-normal text-[#F8F6F1]/80 hover:text-[#C9A76E] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A76E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#consultation"
            className="hidden sm:inline-flex items-center justify-center min-w-[168px] px-5 py-2.5 text-xs font-medium tracking-wider uppercase text-[#121110] bg-[#C9A76E] hover:bg-[#D8BA85] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F6F1]"
          >
            Book Consultation
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#F8F6F1] border border-[#F8F6F1]/20 hover:border-[#C9A76E] transition-colors duration-150 shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#121110] border-b border-[#F8F6F1]/12 px-6 py-6">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-base text-[#F8F6F1]/85 hover:text-[#C9A76E] py-1 border-b border-[#F8F6F1]/8 transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#consultation"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center w-full py-3 text-xs font-medium tracking-wider uppercase text-[#121110] bg-[#C9A76E]"
            >
              Book Consultation
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
