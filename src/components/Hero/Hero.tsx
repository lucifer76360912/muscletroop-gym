import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ChevronDown } from 'lucide-react';
import { clubConfig } from '../../data/clubConfig';
import { useIsMobile } from '../../hooks/useIsMobile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { MagneticButton } from '../ui/MagneticButton';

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
          initial={{ opacity: 0, y: 44 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: baseDelay + idx * 0.028,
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
  const [parallaxY, setParallaxY] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const isMobile = useIsMobile(768);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const onScroll = () => {
      if (!sectionRef.current) return;
      const scrolled = Math.max(0, window.scrollY);
      setParallaxY(Math.min(90, scrolled * 0.14));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reducedMotion]);

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#090A0C] flex flex-col justify-between pt-28 pb-12 sm:pt-32"
    >
      {/* Full-Viewport Cinematic Video Background with Poster Fallback */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          transform: reducedMotion
            ? undefined
            : `translate3d(0, ${parallaxY}px, 0) scale(${1.04 + parallaxY * 0.0005})`,
        }}
        aria-hidden="true"
      >
        {/* Crisp Poster Image underneath & fallback on error */}
        <img
          src={clubConfig.media.heroPoster}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center brightness-90"
        />

        {/* Autoplay Muted Loop Playsinline Video */}
        {!videoFailed && !reducedMotion && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload={isMobile ? 'metadata' : 'auto'}
            poster={clubConfig.media.heroPoster}
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <source src={clubConfig.media.heroVideo} type="video/mp4" />
          </video>
        )}

        {/* Editorial Contrast Scrim + Luminous White Transition Band at Bottom */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#090A0C]/85 via-[#090A0C]/55 to-[#090A0C]/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090A0C]/60 via-transparent to-[#090A0C]/85" />
      </div>

      {/* Main Campaign Typography */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-4xl">
          {/* Top Branch Pill */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-3 rounded-sm border border-white/25 bg-white/10 px-4 py-2 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#C6FF38]" />
            <span className="font-accent text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#F7F8FA]">
              {clubConfig.hero.kicker}
            </span>
          </motion.div>

          {/* Animated Electric-Lime Architectural Line */}
          <motion.div
            initial={reducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 h-[2px] w-24 origin-left bg-[#C6FF38]"
          />

          {/* Main Display Headline */}
          <h1 className="font-display uppercase tracking-[-0.02em] leading-[0.86] text-[#F7F8FA] text-[clamp(3.75rem,12.5vw,9.2rem)]">
            <span className="block">
              <AnimatedLetters
                text={clubConfig.hero.headlineLine1}
                baseDelay={0.22}
                reducedMotion={reducedMotion}
              />
            </span>
            <span className="block text-[#C6FF38]">
              <AnimatedLetters
                text={clubConfig.hero.headlineLine2}
                baseDelay={0.44}
                reducedMotion={reducedMotion}
              />
            </span>
          </h1>

          {/* Supporting Copy */}
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#F7F8FA]/85"
          >
            {clubConfig.hero.supportingText}
          </motion.p>

          {/* Sequential CTAs */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.94, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4"
          >
            <MagneticButton
              variant="lime"
              onClick={() => scrollTo('#membership')}
              className="w-full sm:w-auto"
            >
              {clubConfig.hero.primaryCta}
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              variant="outlineDark"
              onClick={() => scrollTo('#experience')}
              className="w-full sm:w-auto"
            >
              {clubConfig.hero.secondaryCta}
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Bottom Campaign Strip + Vertical Scroll Indicator */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.15, duration: 0.7 }}
        className="relative z-10 mx-auto mt-10 flex w-full max-w-[1440px] items-end justify-between px-4 sm:px-6 lg:px-10"
      >
        <div className="flex items-center gap-4">
          <span className="h-px w-8 bg-[#C6FF38]" />
          <p className="font-accent text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.28em] text-[#F7F8FA]/80">
            {clubConfig.hero.bottomLabel}
          </p>
        </div>

        <button
          type="button"
          onClick={() => scrollTo('#the-club')}
          className="group inline-flex flex-col items-center gap-2 font-accent text-[10px] font-semibold uppercase tracking-[0.24em] text-[#F7F8FA]/75 hover:text-[#C6FF38] transition-colors focus-visible:outline-none"
          aria-label="Scroll to The Club introduction"
        >
          <span className="hidden sm:inline">SCROLL</span>
          <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/30 p-1 group-hover:border-[#C6FF38]">
            <ChevronDown className="h-3 w-3 text-[#C6FF38] animate-bounce" />
          </span>
        </button>
      </motion.div>
    </section>
  );
};
