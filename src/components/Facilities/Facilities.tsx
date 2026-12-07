import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { gymConfig } from '../../data/gymConfig';

export const Facilities: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const amount = Math.min(container.clientWidth * 0.85, 520);
    container.scrollBy({
      left: direction === 'right' ? amount : -amount,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="facilities"
      className="relative overflow-hidden border-t border-white/10 bg-[#08090B] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-10 sm:mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#C6FF36]">
              03 · GYM FACILITIES &amp; EQUIPMENT
            </p>
            <h2 className="font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-white">
              THE SPACE.
              <br />
              THE EQUIPMENT.
              <br />
              <span className="text-[#A1A1AA]">THE EXPERIENCE.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-4">
            <div className="inline-flex items-center gap-2 rounded-sm border border-white/10 bg-[#111316] px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#C6FF36]" />
              Verified MUSCLETROOP GYM Photos (Kurali)
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollByCard('left')}
                aria-label="Scroll facilities left"
                className="flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-[#111316] text-white transition-colors hover:border-[#C6FF36] hover:text-[#C6FF36] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF36]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard('right')}
                aria-label="Scroll facilities right"
                className="flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-[#111316] text-white transition-colors hover:border-[#C6FF36] hover:text-[#C6FF36] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF36]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Editorial Gallery (touch-swipeable, zero page overflow) */}
        <div
          ref={scrollContainerRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        >
          {gymConfig.facilitiesShowcase.map((facility, idx) => (
            <article
              key={facility.id}
              className="group relative flex-none w-[84vw] sm:w-[440px] lg:w-[490px] h-[440px] sm:h-[500px] snap-start overflow-hidden rounded-sm border border-white/10 bg-[#17191D]"
            >
              <img
                src={facility.image}
                alt={facility.alt}
                loading="lazy"
                className="h-full w-full object-cover object-center brightness-90 transition-all duration-700 ease-out group-hover:scale-105 group-hover:brightness-105"
              />
              {/* Dark Overlay for legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/55 to-transparent" />

              {/* Top Tag */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                <span className="rounded-sm bg-[#08090B]/80 border border-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6FF36] backdrop-blur-md">
                  {facility.category}
                </span>
                <span className="font-display text-xs font-semibold tracking-[0.2em] text-white/60">
                  0{idx + 1}
                </span>
              </div>

              {/* Bottom Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7">
                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white">
                  {facility.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA] transition-colors duration-300 group-hover:text-white/90">
                  {facility.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile Swipe Hint */}
        <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA] sm:hidden">
          Swipe horizontally to explore equipment &amp; space →
        </p>
      </div>
    </section>
  );
};
