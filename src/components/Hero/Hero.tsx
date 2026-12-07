import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ChevronDown, MapPin } from 'lucide-react';
import { gymConfig } from '../../data/gymConfig';
import { useIsMobile } from '../../hooks/useIsMobile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { MagneticButton } from '../ui/MagneticButton';

const ParticleBody = lazy(() =>
  import('../ParticleBody/ParticleBody').then((mod) => ({ default: mod.ParticleBody }))
);

interface AnimatedLettersProps {
  text: string;
  baseDelay?: number;
  className?: string;
  reducedMotion: boolean;
}

const AnimatedLetters: React.FC<AnimatedLettersProps> = ({
  text,
  baseDelay = 0,
  className = '',
  reducedMotion,
}) => {
  if (reducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`inline-block ${className}`} aria-label={text}>
      {text.split('').map((char, idx) => (
        <motion.span
          key={`${char}-${idx}`}
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.65,
            delay: baseDelay + idx * 0.032,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
          aria-hidden="true"
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
};

export const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const isMobile = useIsMobile(768);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const total = sectionRef.current.offsetHeight || window.innerHeight;
      const scrolled = Math.max(0, -rect.top);
      setScrollProgress(Math.min(1, scrolled / (total * 0.85)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#08090B] pt-24 pb-12 sm:pt-28 lg:pt-20 flex flex-col justify-between"
    >
      {/* Subtle grid & radial vignette */}
      <div
        className="pointer-events-none absolute inset-0 noise-overlay opacity-40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(198,255,54,0.06),transparent_48%)]"
        aria-hidden="true"
      />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:gap-4 lg:px-10">
        {/* Left: Editorial Typography & CTAs */}
        <div className="lg:col-span-6 flex flex-col items-start text-left order-1">
          {/* Location Kicker */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-5 inline-flex items-center gap-2 rounded-sm border border-white/10 bg-[#111316]/90 px-3 py-1.5"
          >
            <MapPin className="h-3.5 w-3.5 text-[#C6FF36]" />
            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6FF36]">
              {gymConfig.location.heroKicker}
            </span>
          </motion.div>

          {/* Main Display Headline */}
          <h1 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.88] text-white text-[clamp(3.15rem,11vw,6.8rem)]">
            <span className="block">
              <AnimatedLetters
                text={gymConfig.hero.headlineLines[0]}
                baseDelay={0.18}
                reducedMotion={reducedMotion}
              />
            </span>
            <span className="block">
              <AnimatedLetters
                text={gymConfig.hero.headlineLines[1]}
                baseDelay={0.34}
                reducedMotion={reducedMotion}
              />
            </span>
            <span className="mt-2 block text-[clamp(2rem,6vw,3.9rem)] text-white/90">
              <AnimatedLetters
                text="BUILT "
                baseDelay={0.5}
                reducedMotion={reducedMotion}
              />
              <AnimatedLetters
                text="NOT BORN."
                baseDelay={0.64}
                className="text-[#C6FF36]"
                reducedMotion={reducedMotion}
              />
            </span>
          </h1>

          {/* Supporting Copy */}
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-md text-sm sm:text-base leading-relaxed text-[#A1A1AA]"
          >
            {gymConfig.hero.supportingText}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.92, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5 w-full sm:w-auto"
          >
            <MagneticButton
              variant="primary"
              onClick={() => scrollTo('#membership')}
              className="w-full sm:w-auto"
            >
              {gymConfig.hero.primaryCta}
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              variant="secondary"
              onClick={() => scrollTo('#facilities')}
              className="w-full sm:w-auto"
            >
              {gymConfig.hero.secondaryCta}
            </MagneticButton>
          </motion.div>

          {/* Micro verified details bar */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.05 }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-xs text-[#A1A1AA]"
          >
            <div>
              <span className="text-white font-semibold">Mon–Sat:</span> 5–11 AM &amp; 4–9 PM
            </div>
            <div className="h-3 w-px bg-white/15 hidden sm:block" />
            <div>
              <span className="text-[#C6FF36] font-semibold">4.8 ★</span> ({gymConfig.verifiedListing.totalReviews} Google Reviews)
            </div>
          </motion.div>
        </div>

        {/* Right (Desktop) / Below (Mobile): Interactive 3D Particle Muscular Centerpiece */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 order-2 relative h-[350px] sm:h-[430px] lg:h-[620px] xl:h-[680px] w-full"
        >
          <Suspense
            fallback={
              <div className="flex h-full w-full items-center justify-center">
                <div className="h-48 w-48 rounded-full border border-[#C6FF36]/20 bg-[#C6FF36]/5 animate-pulse" />
              </div>
            }
          >
            <ParticleBody
              isMobile={isMobile}
              reducedMotion={reducedMotion}
              scrollProgress={scrollProgress}
            />
          </Suspense>

          {/* Subtle interactive hint */}
          <div className="pointer-events-none absolute bottom-2 right-2 sm:bottom-4 sm:right-4 rounded-sm border border-white/10 bg-[#08090B]/70 px-2.5 py-1 backdrop-blur-md">
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#A1A1AA]">
              {isMobile ? '3D Particle Anatomy' : 'Move cursor to interact'}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Prompt */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="relative z-10 mx-auto mt-4 flex w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#A1A1AA]"
      >
        <span>STRENGTH IS EARNED</span>
        <button
          type="button"
          onClick={() => scrollTo('#about')}
          className="inline-flex items-center gap-1.5 text-white/70 hover:text-[#C6FF36] transition-colors focus-visible:outline-none focus-visible:text-[#C6FF36]"
          aria-label="Scroll to About section"
        >
          SCROLL TO EXPLORE
          <ChevronDown className="h-3.5 w-3.5 animate-bounce text-[#C6FF36]" />
        </button>
      </motion.div>
    </section>
  );
};
