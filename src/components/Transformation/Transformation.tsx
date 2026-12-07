import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import { gymConfig } from '../../data/gymConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { MagneticButton } from '../ui/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export const Transformation: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.12, yPercent: -6 },
          {
            scale: 1.0,
            yPercent: 6,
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

      if (textRef.current) {
        const items = textRef.current.querySelectorAll('.motivate-reveal');
        gsap.fromTo(
          items,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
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
      className="relative overflow-hidden border-t border-white/10 bg-[#08090B] py-28 sm:py-36 lg:py-44"
    >
      {/* Dramatic Monochrome Background Photography */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          ref={imageRef}
          src={gymConfig.editorialPhotos.motivationBw}
          alt=""
          loading="lazy"
          className="h-[115%] w-full object-cover object-center grayscale contrast-125 opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08090B] via-[#08090B]/55 to-[#08090B]" />
      </div>

      <div
        ref={textRef}
        className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 text-center"
      >
        <p className="motivate-reveal mb-5 text-xs font-semibold uppercase tracking-[0.26em] text-[#C6FF36]">
          06 · DISCIPLINE OVER EXCUSES
        </p>

        <h2 className="motivate-reveal mx-auto max-w-5xl font-display text-[clamp(2.3rem,6.5vw,5.5rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-white">
          THE ONLY COMPETITION
          <span className="mt-2 block text-[#A1A1AA]">
            IS WHO YOU WERE <span className="text-[#C6FF36]">YESTERDAY.</span>
          </span>
        </h2>

        <p className="motivate-reveal mx-auto mt-7 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-[#A1A1AA]">
          No shortcuts. No borrowed effort. Real physique transformation happens in the quiet hours
          between heavy sets, clean meals, and daily discipline. Build the stronger version of
          you.
        </p>

        <div className="motivate-reveal mt-10 flex justify-center">
          <MagneticButton
            variant="primary"
            onClick={() => {
              const el = document.querySelector('#membership');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            START YOUR TRANSFORMATION
            <ArrowDownRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};
