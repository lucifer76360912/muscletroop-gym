import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { gymConfig } from '../../data/gymConfig';

interface TrainingProgramsProps {
  onSelectGoalForEnquiry: (goal: string) => void;
}

export const TrainingPrograms: React.FC<TrainingProgramsProps> = ({ onSelectGoalForEnquiry }) => {
  const [activeProgramId, setActiveProgramId] = useState<string>(
    gymConfig.trainingPrograms[0].id
  );

  const activeProgram =
    gymConfig.trainingPrograms.find((p) => p.id === activeProgramId) ??
    gymConfig.trainingPrograms[0];

  const programImages: Record<string, string> = {
    'muscle-building': gymConfig.editorialPhotos.philosophyMuscle,
    'strength-training': gymConfig.editorialPhotos.philosophyStrength,
    'fat-loss': gymConfig.editorialPhotos.philosophyDiscipline,
    'personal-training': gymConfig.verifiedGymPhotos.legPress,
    'competition-prep': gymConfig.verifiedGymPhotos.interiorPosing,
  };

  const handleExplore = (title: string) => {
    const mappedGoal = title.includes('Muscle')
      ? 'Muscle Building'
      : title.includes('Strength')
      ? 'Strength Training'
      : title.includes('Fat')
      ? 'Weight Management'
      : 'Other';
    onSelectGoalForEnquiry(mappedGoal);
    const el = document.querySelector('#membership');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="training"
      className="relative border-t border-white/10 bg-[#08090B] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <div className="mb-12 sm:mb-16 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#C6FF36]">
              05 · VERIFIED TRAINING SERVICES
            </p>
            <h2 className="font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-white">
              FIND YOUR
              <span className="mt-1 block text-[#A1A1AA]">
                TRAINING <span className="text-white">FOCUS.</span>
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#A1A1AA]">
            Programs directly offered at MUSCLETROOP GYM Kurali — from foundational strength and
            muscle gain to personal training and competition preparation.
          </p>
        </div>

        {/* Interactive Split Showcase */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Interactive Program List */}
          <div className="lg:col-span-6 flex flex-col gap-3">
            {gymConfig.trainingPrograms.map((program) => {
              const isActive = program.id === activeProgram.id;
              return (
                <button
                  key={program.id}
                  type="button"
                  onClick={() => setActiveProgramId(program.id)}
                  className={`group w-full text-left rounded-sm border p-5 sm:p-6 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF36] ${
                    isActive
                      ? 'border-[#C6FF36]/60 bg-[#17191D]'
                      : 'border-white/10 bg-[#111316] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-display text-sm font-bold tracking-[0.16em] ${
                          isActive ? 'text-[#C6FF36]' : 'text-[#A1A1AA]'
                        }`}
                      >
                        {program.code}
                      </span>
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-tight text-white">
                          {program.title}
                        </h3>
                        <p className="text-xs uppercase tracking-[0.18em] text-[#A1A1AA]">
                          {program.subtitle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                        isActive
                          ? 'text-[#C6FF36] translate-x-0.5 -translate-y-0.5'
                          : 'text-white/40 group-hover:text-white'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Active Program Spotlight Card */}
          <div className="lg:col-span-6">
            <motion.div
              key={activeProgram.id}
              initial={{ opacity: 0.4, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-full min-h-[430px] sm:min-h-[480px] flex-col justify-between overflow-hidden rounded-sm border border-white/10 bg-[#17191D]"
            >
              <img
                src={programImages[activeProgram.id]}
                alt={activeProgram.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center opacity-55 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/70 to-[#08090B]/30" />

              <div className="relative z-10 flex items-center justify-between p-6 sm:p-8">
                <span className="rounded-sm bg-[#08090B]/80 border border-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C6FF36]">
                  FOCUS {activeProgram.code}
                </span>
                <span className="text-xs uppercase tracking-[0.18em] text-white/70">
                  {activeProgram.subtitle}
                </span>
              </div>

              <div className="relative z-10 p-6 sm:p-8 mt-auto">
                <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
                  {activeProgram.title}
                </h3>
                <p className="mt-3 max-w-lg text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
                  {activeProgram.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {activeProgram.focusPoints.map((pt) => (
                    <li
                      key={pt}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-[#08090B]/80 px-3 py-1.5 text-xs font-medium text-white"
                    >
                      <Check className="h-3.5 w-3.5 text-[#C6FF36]" />
                      {pt}
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => handleExplore(activeProgram.title)}
                    className="inline-flex items-center gap-2 rounded-sm bg-[#C6FF36] px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-[#08090B] transition-all duration-300 hover:bg-[#D7FF73] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF36]"
                  >
                    ENQUIRE FOR {activeProgram.title}
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
