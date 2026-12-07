import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gymConfig } from '../../data/gymConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const TrainingPhilosophy: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const cardImages = [
    gymConfig.editorialPhotos.philosophyStrength,
    gymConfig.editorialPhotos.philosophyMuscle,
    gymConfig.editorialPhotos.philosophyDiscipline,
  ];

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll('.philosophy-card');
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 48 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.16,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 74%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#111316] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <div className="mb-12 sm:mb-16 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#C6FF36]">
              02 · TRAINING PHILOSOPHY
            </p>
            <h2 className="font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-white">
              EVERY REP.
              <br />
              EVERY SET.
              <br />
              <span className="text-[#C6FF36]">EVERY DAY.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm sm:text-base text-[#A1A1AA] lg:text-right">
            YOUR GRIND. YOUR GLORY. Three pillars that define how progress is forged on the floor.
          </p>
        </div>

        {/* Three Large Cinematic Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {gymConfig.philosophy.map((item, idx) => (
            <article
              key={item.number}
              className="philosophy-card group relative flex min-h-[430px] sm:min-h-[500px] lg:min-h-[560px] flex-col justify-between overflow-hidden rounded-sm border border-white/10 bg-[#17191D] p-6 sm:p-8 transition-transform duration-500 hover:-translate-y-1.5"
            >
              {/* Background Image + Zoom */}
              <img
                src={cardImages[idx]}
                alt={item.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Dark Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/60 to-[#08090B]/30 transition-opacity duration-500 group-hover:opacity-90" />

              {/* Top: Oversized Number + Animated Lime Accent */}
              <div className="relative z-10 flex items-start justify-between">
                <span className="font-display text-5xl sm:text-6xl font-bold leading-none tracking-tight text-white/20 transition-colors duration-300 group-hover:text-[#C6FF36]">
                  {item.number}
                </span>
                <span className="h-[2px] w-8 bg-white/25 transition-all duration-500 group-hover:w-14 group-hover:bg-[#C6FF36]" />
              </div>

              {/* Bottom: Editorial Title + Copy */}
              <div className="relative z-10 mt-auto pt-16">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6FF36]">
                  {item.subtitle}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] group-hover:text-white/85 transition-colors duration-300">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
