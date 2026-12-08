import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { clubConfig } from '../../data/clubConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { MagneticButton } from '../ui/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export const FinalCTA: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (mediaRef.current) {
        gsap.fromTo(
          mediaRef.current,
          { scale: 1.1 },
          {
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

      if (contentRef.current) {
        const els = contentRef.current.querySelectorAll('.final-reveal');
        gsap.fromTo(
          els,
          { opacity: 0, y: 34 },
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

  const scrollToMembership = () => {
    const el = document.querySelector('#membership');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[78vh] w-full items-center justify-center overflow-hidden bg-[#090A0C] py-28 sm:py-36"
    >
      {/* Full-Screen Video / Photographic Backdrop */}
      <div
        ref={mediaRef}
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <img
          src={clubConfig.media.strengthTraining}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center brightness-75"
        />
        {!videoFailed && !reducedMotion && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={clubConfig.media.strengthTraining}
            onError={() => setVideoFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
          >
            <source src={clubConfig.media.trainingVideo} type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C]/90 via-[#090A0C]/65 to-[#090A0C]/80" />
      </div>

      {/* Centered Editorial Typography & Lime CTA */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 text-center"
      >
        <p className="final-reveal mb-5 font-accent text-[11px] font-bold uppercase tracking-[0.28em] text-[#C6FF38]">
          OCTANE WELLNESS CLUB · SECTOR 17, CHANDIGARH
        </p>

        <h2 className="final-reveal font-display uppercase tracking-[-0.02em] leading-[0.88] text-[#F7F8FA] text-[clamp(3.6rem,11vw,8.5rem)]">
          THE HUSTLE
          <br />
          NEVER <span className="text-[#C6FF38]">STOPS.</span>
        </h2>

        <p className="final-reveal mx-auto mt-6 max-w-lg text-base sm:text-lg leading-relaxed text-[#B8BEC5]">
          {clubConfig.finalCta.supportingText}
        </p>

        <div className="final-reveal mt-10 flex justify-center">
          <MagneticButton variant="lime" onClick={scrollToMembership}>
            {clubConfig.finalCta.cta}
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};
