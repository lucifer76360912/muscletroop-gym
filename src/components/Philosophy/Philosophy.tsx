import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { clubConfig } from '../../data/clubConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const Philosophy: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const items = sectionRef.current?.querySelectorAll('.philosophy-row');
      if (items && items.length > 0) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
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

      if (marqueeRef.current) {
        gsap.fromTo(
          marqueeRef.current,
          { xPercent: 0 },
          {
            xPercent: -14,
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
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F7F8FA] py-24 sm:py-32 lg:py-40 border-b border-[#E2E5E9]"
    >
      {/* Subtle Photographic Background Watermark + Architectural Grid */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={clubConfig.media.weights}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-[0.06] grayscale contrast-125"
        />
        <div className="absolute inset-0 luxury-grid-overlay" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Top Row: Headline & Supporting Copy */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end pb-16 border-b border-[#E2E5E9]">
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2.5 rounded-sm bg-[#090A0C] px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF38]" />
              <span className="font-accent text-[10px] font-bold uppercase tracking-[0.24em] text-[#C6FF38]">
                {clubConfig.philosophy.eyebrow}
              </span>
            </div>

            <h2 className="font-display text-[clamp(3.2rem,8vw,7rem)] uppercase leading-[0.86] tracking-[-0.02em] text-[#090A0C]">
              DON&apos;T STOP.
              <br />
              DON&apos;T <span className="inline-block bg-[#C6FF38] px-3 text-[#090A0C]">SETTLE.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base sm:text-lg leading-relaxed text-[#24282D] font-medium">
              {clubConfig.philosophy.supportingCopy}
            </p>
          </div>
        </div>

        {/* Three Animated Principles */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {clubConfig.philosophy.principles.map((item) => (
            <div
              key={item.number}
              className="philosophy-row group relative rounded-sm border border-[#E2E5E9] bg-white p-8 sm:p-10 shadow-[0_12px_32px_rgba(9,10,12,0.04)] transition-all duration-500 hover:border-[#090A0C] hover:shadow-[0_22px_50px_rgba(9,10,12,0.08)]"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="inline-flex items-center justify-center rounded-sm bg-[#C6FF38] px-3 py-1 font-accent text-xs font-bold tracking-[0.2em] text-[#090A0C]">
                  {item.number}
                </span>
                <span className="h-px flex-1 ml-4 bg-[#E2E5E9] transition-colors group-hover:bg-[#090A0C]" />
              </div>

              <h3 className="font-display text-4xl sm:text-5xl uppercase tracking-[0.01em] text-[#090A0C]">
                {item.title}
              </h3>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5A626D]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Horizontal Kinetic Campaign Strip */}
      <div
        className="pointer-events-none mt-16 overflow-hidden border-y border-[#E2E5E9] bg-white py-4"
        aria-hidden="true"
      >
        <div
          ref={marqueeRef}
          className="flex w-max items-center gap-10 whitespace-nowrap font-display text-3xl sm:text-4xl uppercase tracking-[0.12em] text-[#090A0C]"
        >
          <span>DON&apos;T STOP HUSTLING</span>
          <span className="h-2.5 w-2.5 rounded-full bg-[#C6FF38]" />
          <span className="text-[#5A626D]">YOUR LIFESTYLE, UPGRADED</span>
          <span className="h-2.5 w-2.5 rounded-full bg-[#C6FF38]" />
          <span>OCTANE WELLNESS CLUB · SECTOR 17</span>
          <span className="h-2.5 w-2.5 rounded-full bg-[#C6FF38]" />
          <span>PERFORMANCE · PRECISION · COMMUNITY</span>
          <span className="h-2.5 w-2.5 rounded-full bg-[#C6FF38]" />
          <span>DON&apos;T STOP HUSTLING</span>
          <span className="h-2.5 w-2.5 rounded-full bg-[#C6FF38]" />
          <span className="text-[#5A626D]">YOUR LIFESTYLE, UPGRADED</span>
        </div>
      </div>
    </section>
  );
};
