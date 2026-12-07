import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar/Navbar';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { Hero } from './components/Hero/Hero';
import { About } from './components/About/About';
import { TrainingPhilosophy } from './components/TrainingPhilosophy/TrainingPhilosophy';
import { Facilities } from './components/Facilities/Facilities';
import { MuscleExplorer } from './components/MuscleExplorer/MuscleExplorer';
import { TrainingPrograms } from './components/TrainingPrograms/TrainingPrograms';
import { Transformation } from './components/Transformation/Transformation';
import { Gallery } from './components/Gallery/Gallery';
import { Membership } from './components/Membership/Membership';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const [selectedGoal, setSelectedGoal] = useState<string>('Muscle Building');

  useEffect(() => {
    // Refresh ScrollTrigger measurements once layout and lazy assets settle
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#08090B] text-white selection:bg-[#C6FF36] selection:text-[#08090B]">
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <About />
          <TrainingPhilosophy />
          <Facilities />
          <MuscleExplorer />
          <TrainingPrograms onSelectGoalForEnquiry={setSelectedGoal} />
          <Transformation />
          <Gallery />
          <Membership preselectedGoal={selectedGoal} />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
