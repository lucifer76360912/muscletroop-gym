import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { clubConfig } from '../../data/clubConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { MagneticButton } from '../ui/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export const BrandIntro: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { clipPath: 'inset(0 0 100% 0)' },
          {
            clipPath: 'inset(0 0 0% 0)',
            duration: 1.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
              once: true,
            },
          }
        );
      }

      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { yPercent: -6, scale: 1.08 },
          {
            yPercent: 6,
            scale: 1,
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

      if (textColRef.current) {
        const items = textColRef.current.querySelectorAll('.intro-stagger');
        gsap.fromTo(
          items,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: textColRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="the-club"
      ref={sectionRef}
      className="relative bg-white py-24 sm:py-32 lg:py-40 border-b border-[#E2E5E9]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-center">
          {/* LEFT: Luxury Club Interior Visual */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-sm border border-[#E2E5E9] bg-[#F7F8FA] shadow-[0_24px_60px_rgba(9,10,12,0.08)]">
              <div
                ref={imageWrapRef}
                className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] overflow-hidden"
              >
                <img
                  ref={imageRef}
                  src={clubConfig.media.clubInterior}
                  alt="Minimalist white luxury fitness interior with natural architectural light"
                  loading="lazy"
                  className="h-full w-full object-cover object-center contrast-[1.03] brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C]/60 via-transparent to-[#090A0C]/15" />

                {/* Floating Label */}
                <div className="absolute top-5 left-5 inline-flex items-center gap-2.5 rounded-sm border border-white/25 bg-[#090A0C]/80 px-3.5 py-2 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF38]" />
                  <span className="font-accent text-[10px] font-semibold uppercase tracking-[0.24em] text-[#F7F8FA]">
                    {clubConfig.brandIntro.floatingLabel}
                  </span>
                </div>

                {/* Bottom Architectural Caption */}
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-[#F7F8FA]">
                  <span className="font-accent text-[11px] font-medium uppercase tracking-[0.2em] text-white/85">
                    {clubConfig.brand.branch}
                  </span>
                  <span className="font-accent text-[10px] font-bold uppercase tracking-[0.22em] text-[#C6FF38]">
                    {clubConfig.brand.coreMessage}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Editorial Narrative & Brand Principles */}
          <div ref={textColRef} className="lg:col-span-6 space-y-8">
            <div className="intro-stagger inline-flex items-center gap-2.5 rounded-sm bg-[#090A0C] px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF38]" />
              <span className="font-accent text-[10px] font-bold uppercase tracking-[0.24em] text-[#C6FF38]">
                {clubConfig.brandIntro.eyebrow}
              </span>
            </div>

            <h2 className="intro-stagger font-display text-[clamp(3rem,6.5vw,5.75rem)] uppercase leading-[0.9] tracking-[-0.02em] text-[#090A0C]">
              THIS IS MORE
              <br />
              THAN <span className="inline-block bg-[#C6FF38] px-2.5 py-0.5 text-[#090A0C]">FITNESS.</span>
            </h2>

            <p className="intro-stagger max-w-xl text-base sm:text-lg leading-relaxed text-[#24282D] font-normal">
              {clubConfig.brandIntro.copy}
            </p>

            {/* Three Brand Principles */}
            <div className="intro-stagger grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-[#E2E5E9] py-6">
              {clubConfig.brandIntro.principles.map((item) => (
                <div
                  key={item.code}
                  className="flex flex-col gap-1.5 border-l-2 border-[#C6FF38] pl-3.5"
                >
                  <span className="font-accent text-[11px] font-bold tracking-[0.2em] text-[#5A626D]">
                    {item.code} —
                  </span>
                  <span className="font-display text-2xl tracking-[0.04em] text-[#090A0C]">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="intro-stagger pt-1">
              <MagneticButton
                variant="obsidian"
                onClick={() => scrollTo('#experience')}
              >
                {clubConfig.brandIntro.cta}
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
