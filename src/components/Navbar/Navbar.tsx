import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Menu, Phone, X } from 'lucide-react';
import { clubConfig } from '../../data/clubConfig';
import { BrandLogo } from '../BrandLogo/BrandLogo';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const offsets = clubConfig.navigation.map((item) => {
        const el = document.querySelector(item.href);
        if (!el) return { href: item.href, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { href: item.href, top: Math.abs(rect.top - 150) };
      });

      const closest = offsets.reduce((a, b) => (a.top < b.top ? a : b));
      if (closest) setActiveSection(closest.href);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || mobileOpen
            ? 'bg-white/95 backdrop-blur-xl border-b border-[#E2E5E9] py-3.5 shadow-[0_8px_30px_rgba(9,10,12,0.06)]'
            : 'bg-gradient-to-b from-[#090A0C]/65 via-[#090A0C]/25 to-transparent border-b border-white/10 py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Left: Custom Text Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF38] rounded-sm"
            aria-label="Octane Wellness Club Home"
          >
            <BrandLogo tone={scrolled || mobileOpen ? 'dark' : 'light'} />
          </a>

          {/* Centre: Minimal Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {clubConfig.navigation.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className={`relative py-1.5 font-accent text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 group focus-visible:outline-none ${
                    scrolled
                      ? isActive
                        ? 'text-[#090A0C]'
                        : 'text-[#5A626D] hover:text-[#090A0C]'
                      : isActive
                      ? 'text-[#C6FF38]'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 bottom-0 h-[2px] bg-[#C6FF38] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: JOIN OCTANE CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#membership"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#membership');
              }}
              className={`hidden sm:inline-flex items-center gap-2 rounded-sm px-4 py-2.5 font-accent text-[11px] font-bold uppercase tracking-[0.16em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF38] ${
                scrolled
                  ? 'bg-[#090A0C] text-[#F7F8FA] hover:bg-[#C6FF38] hover:text-[#090A0C]'
                  : 'bg-[#C6FF38] text-[#090A0C] hover:bg-[#D7FF73] shadow-[0_8px_24px_rgba(198,255,54,0.28)]'
              }`}
            >
              JOIN OCTANE
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-sm border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF38] ${
                scrolled || mobileOpen
                  ? 'border-[#E2E5E9] bg-white text-[#090A0C] hover:border-[#090A0C]'
                  : 'border-white/25 bg-[#090A0C]/50 text-white backdrop-blur-md hover:border-[#C6FF38]'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Full-Screen Luxury White Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-40 bg-white lg:hidden flex flex-col justify-between pt-24 pb-8 px-6"
          >
            <div className="flex flex-col gap-1">
              <p className="font-accent text-[10px] font-semibold uppercase tracking-[0.26em] text-[#5A626D] mb-3">
                OCTANE · SECTOR 17 CHANDIGARH
              </p>
              {clubConfig.navigation.map((item, idx) => {
                const isActive = activeSection === item.href;
                return (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.35 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.href);
                    }}
                    className={`group flex items-center justify-between border-b border-[#E2E5E9] py-3 font-display text-4xl uppercase tracking-tight transition-colors ${
                      isActive ? 'text-[#090A0C]' : 'text-[#24282D] hover:text-[#090A0C]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          isActive ? 'bg-[#C6FF38]' : 'bg-transparent group-hover:bg-[#C6FF38]'
                        }`}
                      />
                      {item.label}
                    </span>
                    <span className="font-accent text-[11px] font-semibold tracking-[0.2em] text-[#8D969F]">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, duration: 0.35 }}
              className="space-y-4 pt-6 border-t border-[#E2E5E9]"
            >
              <div className="flex items-start gap-2.5 text-xs text-[#5A626D]">
                <MapPin className="h-4 w-4 text-[#090A0C] shrink-0 mt-0.5" />
                <span>{clubConfig.location.fullAddress}</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={clubConfig.contact.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-sm border border-[#E2E5E9] bg-[#F7F8FA] py-3.5 font-accent text-xs font-bold uppercase tracking-[0.14em] text-[#090A0C]"
                >
                  <Phone className="h-4 w-4" />
                  CALL NOW
                </a>
                <a
                  href="#membership"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('#membership');
                  }}
                  className="flex items-center justify-center gap-2 rounded-sm bg-[#C6FF38] py-3.5 font-accent text-xs font-bold uppercase tracking-[0.14em] text-[#090A0C]"
                >
                  JOIN OCTANE
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
