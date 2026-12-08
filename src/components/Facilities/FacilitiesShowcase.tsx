import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { clubConfig } from '../../data/clubConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const FacilitiesShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tiles = sectionRef.current?.querySelectorAll('.facility-tile');
      if (tiles && tiles.length > 0) {
        gsap.fromTo(
          tiles,
          { clipPath: 'inset(0 0 18% 0)', opacity: 0, y: 28 },
          {
            clipPath: 'inset(0 0 0% 0)',
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              once: true,
            },
          }
        );
      }

      const parallaxImgs = sectionRef.current?.querySelectorAll('.facility-parallax');
      parallaxImgs?.forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('.facility-tile'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="facilities"
      ref={sectionRef}
      className="relative bg-white py-24 sm:py-32 lg:py-36 border-b border-[#E2E5E9]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-12 sm:mb-16 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-2.5 rounded-sm bg-[#090A0C] px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF38]" />
              <span className="font-accent text-[10px] font-bold uppercase tracking-[0.24em] text-[#C6FF38]">
                {clubConfig.facilities.eyebrow}
              </span>
            </div>

            <h2 className="font-display text-[clamp(2.8rem,6vw,5.4rem)] uppercase leading-[0.9] tracking-[-0.02em] text-[#090A0C]">
              EVERY DETAIL.
              <br />
              DESIGNED TO <span className="inline-block bg-[#C6FF38] px-2.5 text-[#090A0C]">PERFORM.</span>
            </h2>
          </div>

          <p className="max-w-md text-xs sm:text-sm uppercase tracking-[0.12em] leading-relaxed text-[#5A626D]">
            {clubConfig.facilities.note}
          </p>
        </div>

        {/* Asymmetrical Editorial Showcase Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 auto-rows-[280px] sm:auto-rows-[320px]">
          {clubConfig.facilities.items.map((item, idx) => {
            const gridClasses =
              idx === 0
                ? 'md:col-span-2 lg:col-span-7 lg:row-span-2'
                : idx === 1
                ? 'lg:col-span-5 lg:row-span-1'
                : idx === 2
                ? 'lg:col-span-5 lg:row-span-1'
                : idx === 3
                ? 'lg:col-span-7 lg:row-span-1'
                : 'md:col-span-2 lg:col-span-5 lg:row-span-1';

            return (
              <article
                key={item.id}
                className={`facility-tile group relative overflow-hidden rounded-sm border border-[#E2E5E9] bg-[#F7F8FA] p-1.5 shadow-[0_12px_36px_rgba(9,10,12,0.05)] ${gridClasses}`}
              >
                <div className="relative h-full w-full overflow-hidden rounded-sm bg-[#141619]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="facility-parallax h-[112%] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C]/95 via-[#090A0C]/45 to-transparent" />

                  {/* Category Indicator */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-sm bg-[#090A0C]/80 border border-white/15 px-3 py-1 backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF38]" />
                      <span className="font-accent text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C6FF38]">
                        {item.category}
                      </span>
                    </span>
                    <span className="font-accent text-[11px] font-semibold tracking-[0.2em] text-white/75">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Title + Copy */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
                    <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-[0.02em] text-[#F7F8FA]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 max-w-lg text-xs sm:text-sm leading-relaxed text-[#B8BEC5]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
