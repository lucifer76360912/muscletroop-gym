import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { gymConfig } from '../../data/gymConfig';

export const Gallery: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const photos = gymConfig.galleryPhotos;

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
      className="relative border-t border-white/10 bg-[#111316] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <div className="mb-12 sm:mb-16 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#C6FF36]">
              07 · REAL GYM PHOTOGRAPHY
            </p>
            <h2 className="font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-white">
              INSIDE <span className="text-[#C6FF36]">MUSCLETROOP.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#A1A1AA]">
            Authentic photographs from our training floor and facility in Kurali, Punjab. Tap any
            frame to inspect in full screen.
          </p>
        </div>

        {/* Asymmetric Masonry-Style Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 auto-rows-[240px] sm:auto-rows-[260px]">
          {photos.map((photo, idx) => {
            const gridSpanClass =
              idx === 0
                ? 'lg:col-span-5 lg:row-span-2'
                : idx === 1
                ? 'lg:col-span-4 lg:row-span-2'
                : idx === 2
                ? 'lg:col-span-3 lg:row-span-1'
                : idx === 3
                ? 'lg:col-span-3 lg:row-span-1'
                : 'sm:col-span-2 lg:col-span-12 lg:row-span-1';

            return (
              <motion.button
                key={photo.id}
                type="button"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                onClick={() => setActiveIndex(idx)}
                className={`group relative overflow-hidden rounded-sm border border-white/10 bg-[#17191D] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF36] ${gridSpanClass}`}
                aria-label={`Open ${photo.caption} in lightbox`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090B]/90 via-[#08090B]/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 bg-[#08090B]/70 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 group-hover:border-[#C6FF36] group-hover:text-[#C6FF36]">
                  <Expand className="h-4 w-4" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C6FF36]">
                    {photo.category}
                  </span>
                  <p className="mt-1 font-display text-base sm:text-lg font-bold uppercase tracking-tight text-white">
                    {photo.caption}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox with Swipe & Keyboard Navigation */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#08090B]/95 p-4 sm:p-8 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label={photos[activeIndex].caption}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 bg-[#17191D] text-white transition-colors hover:border-[#C6FF36] hover:text-[#C6FF36]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Previous Button */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 bg-[#17191D]/90 text-white transition-colors hover:border-[#C6FF36] hover:text-[#C6FF36]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 bg-[#17191D]/90 text-white transition-colors hover:border-[#C6FF36] hover:text-[#C6FF36]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Active Photo */}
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
                className="max-h-[75vh] w-auto rounded-sm border border-white/10 object-contain"
              />
              <div className="mt-4 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6FF36]">
                  {photos[activeIndex].category} · {activeIndex + 1} / {photos.length}
                </p>
                <p className="mt-1 font-display text-lg font-bold uppercase text-white">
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
