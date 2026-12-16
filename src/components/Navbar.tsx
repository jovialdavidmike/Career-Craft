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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-[#D8E3EE] transition-[background-color,box-shadow] duration-200 ${
        scrolled
          ? 'bg-white/98 backdrop-blur-md shadow-[0_6px_24px_-10px_rgba(19,43,79,0.16)]'
          : 'bg-white/95 backdrop-blur-sm shadow-none'
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8 transition-[height] duration-200 ${
          scrolled ? 'h-14' : 'h-16'
        }`}
      >
        {/* Zone 1: Single-line School Brand Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-[#132B4F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B91C1C] rounded-sm"
        >
          {SCHOOL_CONTENT.identity.logoImage ? (
            <img
              src={SCHOOL_CONTENT.identity.logoImage}
              alt={`${SCHOOL_CONTENT.identity.name} logo`}
              className={`rounded-lg object-contain shrink-0 transition-transform duration-200 ${
                scrolled ? 'w-9 h-9' : 'w-10 h-10'
              }`}
              referrerPolicy="no-referrer"
            />
          ) : (
            <AcademyCrest className="w-8 h-8 shrink-0" variant="navy" />
          )}
          <span className="font-display text-lg sm:text-xl font-semibold tracking-tight whitespace-nowrap">
            {SCHOOL_CONTENT.identity.name}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links with gold underline sweep */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-[#334155]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link-sweep whitespace-nowrap shrink-0 py-1 hover:text-[#132B4F] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B91C1C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#admissions"
            className="btn-shine hidden sm:inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-xs sm:text-sm font-semibold text-white bg-[#132B4F] hover:bg-[#1B3B6B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
          >
            Apply / Enquire
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#132B4F] hover:bg-[#F4F8FC] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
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
          className="lg:hidden bg-white border-b border-[#D8E3EE] px-4 py-4 space-y-1 shadow-sm"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-3 min-h-[44px] text-sm font-medium text-[#132B4F] hover:bg-[#F4F8FC] rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#admissions"
              onClick={() => setMobileOpen(false)}
              className="btn-shine flex items-center justify-center w-full px-4 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-lg transition-colors"
            >
              Apply / Enquire
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
