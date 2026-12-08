import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { clubConfig } from '../../data/clubConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const ClubGallery: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();

  const photos = clubConfig.gallery.photos;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + photos.length) % photos.length));
  }, [photos.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeIndex, goPrev, goNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="gallery"
      className="relative bg-[#F7F8FA] py-24 sm:py-32 lg:py-36 border-b border-[#E2E5E9]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <div className="mb-12 sm:mb-16 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-2.5 rounded-sm bg-[#090A0C] px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF38]" />
              <span className="font-accent text-[10px] font-bold uppercase tracking-[0.24em] text-[#C6FF38]">
                {clubConfig.gallery.eyebrow}
              </span>
            </div>

            <h2 className="font-display text-[clamp(2.8rem,6vw,5.4rem)] uppercase leading-[0.9] tracking-[-0.02em] text-[#090A0C]">
              INSIDE THE{' '}
              <span className="inline-block bg-[#C6FF38] px-2.5 text-[#090A0C]">OCTANE</span> WORLD.
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#5A626D]">
            {clubConfig.gallery.subtext}
          </p>
        </div>

        {/* Editorial Masonry Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 auto-rows-[250px] sm:auto-rows-[270px]">
          {photos.map((photo, idx) => {
            const spanClass =
              idx === 0
                ? 'lg:col-span-5 lg:row-span-1'
                : idx === 1
                ? 'lg:col-span-4 lg:row-span-2'
                : idx === 2
                ? 'lg:col-span-3 lg:row-span-1'
                : idx === 3
                ? 'lg:col-span-5 lg:row-span-1'
                : idx === 4
                ? 'lg:col-span-3 lg:row-span-1'
                : 'sm:col-span-2 lg:col-span-12 lg:row-span-1';

            return (
              <motion.button
                key={photo.id}
                type="button"
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.05 }}
                onClick={() => setActiveIndex(idx)}
                className={`group relative overflow-hidden rounded-sm border border-[#E2E5E9] bg-white p-1.5 text-left shadow-[0_12px_32px_rgba(9,10,12,0.05)] transition-all duration-300 hover:border-[#090A0C] hover:shadow-[0_20px_48px_rgba(9,10,12,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF38] ${spanClass}`}
                aria-label={`Open ${photo.caption} in lightbox`}
              >
                <div className="relative h-full w-full overflow-hidden rounded-sm bg-[#141619]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C]/95 via-[#090A0C]/35 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-sm border border-white/25 bg-[#090A0C]/75 text-[#F7F8FA] opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 group-hover:border-[#C6FF38] group-hover:bg-[#C6FF38] group-hover:text-[#090A0C]">
                    <Expand className="h-4 w-4" />
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <span className="font-accent text-[10px] font-bold uppercase tracking-[0.24em] text-[#C6FF38]">
                      {photo.category}
                    </span>
                    <p className="mt-1 font-display text-2xl uppercase tracking-[0.02em] text-[#F7F8FA]">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-white/95 p-4 sm:p-8 backdrop-blur-2xl"
            role="dialog"
            aria-modal="true"
            aria-label={photos[activeIndex].caption}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-sm border border-[#E2E5E9] bg-white text-[#090A0C] shadow-sm transition-colors hover:border-[#090A0C] hover:bg-[#C6FF38]"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photograph"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-sm border border-[#E2E5E9] bg-white/95 text-[#090A0C] shadow-sm transition-colors hover:border-[#090A0C] hover:bg-[#C6FF38]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next photograph"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-sm border border-[#E2E5E9] bg-white/95 text-[#090A0C] shadow-sm transition-colors hover:border-[#090A0C] hover:bg-[#C6FF38]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={photos[activeIndex].id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="relative flex max-h-[85vh] max-w-5xl flex-col items-center"
            >
              <img
                src={photos[activeIndex].src}
                alt={photos[activeIndex].alt}
                className="max-h-[72vh] w-auto rounded-sm border border-[#E2E5E9] object-contain shadow-[0_24px_64px_rgba(9,10,12,0.14)]"
              />
              <div className="mt-5 text-center">
                <span className="inline-block rounded-sm bg-[#090A0C] px-2.5 py-1 font-accent text-[10px] font-bold uppercase tracking-[0.22em] text-[#C6FF38]">
                  {photos[activeIndex].category} · 0{activeIndex + 1} / 0{photos.length}
                </span>
                <p className="mt-2 font-display text-2xl sm:text-3xl uppercase text-[#090A0C]">
                  {photos[activeIndex].caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
