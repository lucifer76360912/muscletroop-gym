import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { clubConfig } from '../../data/clubConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const Experience: React.FC = () => {
  const reducedMotion = useReducedMotion();

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="experience"
      className="relative bg-[#F7F8FA] py-24 sm:py-32 lg:py-36 border-b border-[#E2E5E9]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-14 sm:mb-16 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-2.5 rounded-sm bg-[#090A0C] px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF38]" />
              <span className="font-accent text-[10px] font-bold uppercase tracking-[0.24em] text-[#C6FF38]">
                {clubConfig.experience.eyebrow}
              </span>
            </div>

            <h2 className="font-display text-[clamp(2.8rem,6vw,5.4rem)] uppercase leading-[0.9] tracking-[-0.02em] text-[#090A0C]">
              ONE CLUB. MULTIPLE
              <br />
              DIMENSIONS OF <span className="text-[#5A626D]">WELLNESS.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#5A626D]">
            Every discipline under one roof—engineered to connect high-output training with
            recovery, community, and an elevated daily rhythm.
          </p>
        </div>

        {/* 4 Visual Editorial Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {clubConfig.experience.cards.map((card, idx) => (
            <motion.article
              key={card.id}
              initial={reducedMotion ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => scrollTo(card.targetSection)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  scrollTo(card.targetSection);
                }
              }}
              aria-label={`${card.title} — ${card.description}`}
              className="group relative h-[420px] sm:h-[470px] cursor-pointer overflow-hidden rounded-sm border border-[#E2E5E9] bg-white p-2 shadow-[0_14px_40px_rgba(9,10,12,0.06)] transition-shadow duration-500 hover:shadow-[0_24px_60px_rgba(9,10,12,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF38]"
            >
              <div className="relative h-full w-full overflow-hidden rounded-sm bg-[#141619]">
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Crisp Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C]/95 via-[#090A0C]/55 to-[#090A0C]/20 transition-opacity duration-500" />

                {/* Top Meta Row */}
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-sm border border-white/20 bg-[#090A0C]/75 px-3 py-1 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF38]" />
                    <span className="font-accent text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F7F8FA]">
                      {card.tagline}
                    </span>
                  </span>

                  <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-white/10 text-[#F7F8FA] backdrop-blur-md transition-all duration-300 group-hover:border-[#C6FF38] group-hover:bg-[#C6FF38] group-hover:text-[#090A0C]">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {/* Bottom Card Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <div className="mb-2.5 flex items-center gap-3">
                    <span className="font-accent text-xs font-bold tracking-[0.22em] text-[#C6FF38]">
                      {card.index}
                    </span>
                    <span className="h-px w-8 bg-[#C6FF38]/70 transition-all duration-300 group-hover:w-14" />
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-[0.02em] text-[#F7F8FA]">
                    {card.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#B8BEC5] transition-colors duration-300 group-hover:text-[#F7F8FA]">
                    {card.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
