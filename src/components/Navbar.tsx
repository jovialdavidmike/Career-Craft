import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { SCHOOL_CONTENT } from '../data/schoolContent';
import { AcademyCrest } from './AcademyCrest';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Academics', href: '#academics' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Admissions', href: '#admissions' },
  { label: 'Partner With Us', href: '#partners' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E4E2DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line School Brand Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-[#0B1F3A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8922A] rounded-sm"
        >
          {SCHOOL_CONTENT.identity.logoImage ? (
            <img
              src={SCHOOL_CONTENT.identity.logoImage}
              alt={`${SCHOOL_CONTENT.identity.name} logo`}
              className="w-10 h-10 rounded-lg object-contain shrink-0"
              referrerPolicy="no-referrer"
            />
          ) : (
            <AcademyCrest className="w-8 h-8 shrink-0" variant="navy" />
          )}
          <span className="font-display text-lg sm:text-xl font-semibold tracking-tight whitespace-nowrap">
            {SCHOOL_CONTENT.identity.name}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-[#334155]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-[#0B1F3A] hover:border-[#C8922A] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8922A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#admissions"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 min-h-[40px] text-xs sm:text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#122D52] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8922A]"
          >
            Apply / Enquire
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0B1F3A] hover:bg-[#F8F7F3] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8922A]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="lg:hidden bg-white border-b border-[#E4E2DC] px-4 py-4 space-y-1 shadow-sm"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-3 min-h-[44px] text-sm font-medium text-[#0B1F3A] hover:bg-[#F8F7F3] rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#admissions"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center w-full px-4 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#122D52] rounded-lg transition-colors"
            >
              Apply / Enquire
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
