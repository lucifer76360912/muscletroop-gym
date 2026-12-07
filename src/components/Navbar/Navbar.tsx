import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight, Phone, MapPin } from 'lucide-react';
import { gymConfig } from '../../data/gymConfig';
import { BrandLogo } from '../BrandLogo/BrandLogo';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const offsets = gymConfig.navigation.map((item) => {
        const el = document.querySelector(item.href);
        if (!el) return { href: item.href, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { href: item.href, top: Math.abs(rect.top - 140) };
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
          scrolled
            ? 'bg-[#08090B]/85 backdrop-blur-xl border-b border-white/10 py-3.5'
            : 'bg-gradient-to-b from-[#08090B]/80 via-[#08090B]/30 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Left: Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF36] rounded-sm"
            aria-label="MUSCLETROOP GYM Home"
          >
            <BrandLogo />
          </a>

          {/* Centre: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {gymConfig.navigation.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className={`relative py-1 font-display text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-300 group focus-visible:outline-none focus-visible:text-[#C6FF36] ${
                    isActive ? 'text-[#C6FF36]' : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 bottom-0 h-[1.5px] bg-[#C6FF36] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#membership"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#membership');
              }}
              className="hidden sm:inline-flex items-center gap-2 rounded-sm bg-[#C6FF36] px-4 py-2.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-[#08090B] transition-all duration-300 hover:bg-[#D7FF73] hover:shadow-[0_0_24px_rgba(198,255,54,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF36]"
            >
              JOIN THE GYM
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-[#111316]/90 text-white transition-colors hover:border-[#C6FF36] hover:text-[#C6FF36] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF36]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer - Ergonomic One-Hand Bottom-Weighted Layout */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#08090B]/95 backdrop-blur-2xl lg:hidden flex flex-col justify-between pt-24 pb-8 px-6"
          >
            <div className="flex flex-col gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#C6FF36] mb-2">
                NAVIGATION
              </p>
              {gymConfig.navigation.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className={`flex items-center justify-between border-b border-white/10 py-3.5 font-display text-2xl font-bold uppercase tracking-tight ${
                    activeSection === item.href ? 'text-[#C6FF36]' : 'text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-normal tracking-[0.2em] text-[#A1A1AA]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </div>

            {/* Bottom Thumb-Reach Zone for One-Hand Mobile Operation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.35 }}
              className="space-y-4 pt-6 border-t border-white/10"
            >
              <div className="flex items-start gap-2.5 text-xs text-[#A1A1AA]">
                <MapPin className="h-4 w-4 text-[#C6FF36] shrink-0 mt-0.5" />
                <span>{gymConfig.location.fullAddress}</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={gymConfig.contact.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-sm border border-white/15 bg-[#17191D] py-3.5 font-display text-xs font-bold uppercase tracking-wider text-white"
                >
                  <Phone className="h-4 w-4 text-[#C6FF36]" />
                  CALL NOW
                </a>
                <a
                  href="#membership"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('#membership');
                  }}
                  className="flex items-center justify-center gap-2 rounded-sm bg-[#C6FF36] py-3.5 font-display text-xs font-bold uppercase tracking-wider text-[#08090B]"
                >
                  JOIN THE GYM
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
