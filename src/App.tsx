import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar/Navbar';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { Hero } from './components/Hero/Hero';
import { BrandIntro } from './components/BrandIntro/BrandIntro';
import { Experience } from './components/Experience/Experience';
import { FacilitiesShowcase } from './components/Facilities/FacilitiesShowcase';
import { Philosophy } from './components/Philosophy/Philosophy';
import { TrainingPrograms } from './components/TrainingPrograms/TrainingPrograms';
import { ClubGallery } from './components/Gallery/ClubGallery';
import { MembershipEnquiry } from './components/Membership/MembershipEnquiry';
import { LocationContact } from './components/Contact/LocationContact';
import { FinalCTA } from './components/FinalCTA/FinalCTA';
import { Footer } from './components/Footer/Footer';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const [selectedGoal, setSelectedGoal] = useState<string>('Muscle Building');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenis.on('scroll', ScrollTrigger.update);

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);
    }

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);

    return () => {
      window.clearTimeout(timer);
      if (rafId) window.cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#090A0C] selection:bg-[#C6FF38] selection:text-[#090A0C]">
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <BrandIntro />
          <Experience />
          <FacilitiesShowcase />
          <Philosophy />
          <TrainingPrograms onSelectGoalForEnquiry={setSelectedGoal} />
          <ClubGallery />
          <MembershipEnquiry preselectedGoal={selectedGoal} />
          <LocationContact />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
