import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gymConfig } from '../../data/gymConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);
  const revealItemsRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (bgImgRef.current) {
        gsap.fromTo(
          bgImgRef.current,
          { yPercent: -8, scale: 1.08 },
          {
            yPercent: 8,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (revealItemsRef.current) {
        const children = revealItemsRef.current.querySelectorAll('.about-reveal');
        gsap.fromTo(
          children,
          { opacity: 0, y: 38 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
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
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/10 bg-[#08090B] py-24 sm:py-32 lg:py-40"
    >
      {/* Full-bleed atmospheric campaign backdrop with dark gradient overlays */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          ref={bgImgRef}
          src={gymConfig.editorialPhotos.aboutArena}
          alt=""
          loading="lazy"
          className="h-[118%] w-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08090B] via-[#08090B]/70 to-[#08090B]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08090B] via-[#08090B]/75 to-transparent" />
      </div>

      <div
        ref={revealItemsRef}
        className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10 items-end">
          {/* Left Editorial Headline */}
          <div className="lg:col-span-7">
            <p className="about-reveal mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#C6FF36]">
              01 · ABOUT MUSCLETROOP GYM
            </p>
            <h2 className="about-reveal font-display text-[clamp(2.4rem,6vw,5.25rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-white">
              MORE THAN A GYM.
              <span className="mt-2 block text-[#A1A1AA]">
                A PLACE TO <span className="text-white">EVOLVE.</span>
              </span>
            </h2>
          </div>

          {/* Right Narrative Copy */}
          <div className="lg:col-span-5 space-y-6">
            <p className="about-reveal text-base sm:text-lg leading-relaxed text-white/90 font-medium">
              Every journey starts with a decision. The decision to become stronger, push beyond
              limits and stay committed to progress.
            </p>
            <p className="about-reveal text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
              At MUSCLETROOP GYM in Kurali, fitness is about more than lifting weights. It is about
              building discipline, confidence and a stronger version of yourself — one rep, one set,
              and one session at a time.
            </p>

            {/* Verified Community Snapshot */}
            <div className="about-reveal grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {gymConfig.verifiedListing.googleRating}
                  <span className="text-[#C6FF36]"> ★</span>
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Rated across {gymConfig.verifiedListing.totalReviews} Google Reviews
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-white">
                  MON–SAT
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
                  5–11 AM &amp; 4–9 PM · Kurali
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
